const crypto = require('crypto');
const Booking = require('../models/Booking');
const Package = require('../models/Package');
const Trip = require('../models/Trip');
const Review = require('../models/Review');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { escapeRegex, getPagination, pageInfo, parseDate, addDays, today, cleanTravellers, isOwner } = require('../utils/helpers');
const { seatsLeft } = require('../utils/availability');
const { BOOKING_STATUS, PAYMENT_METHODS } = require('../utils/constants');

const transitions = {
  pending: ['confirmed', 'rejected', 'cancelled'],
  confirmed: ['completed', 'cancelled'],
  rejected: [],
  cancelled: [],
  completed: [],
};

const makeRef = (prefix) => `${prefix}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

async function findBooking(id) {
  const booking = await Booking.findById(id);
  if (!booking) throw new ApiError(404, 'Booking not found');
  return booking;
}

async function findOwnBooking(req) {
  const booking = await findBooking(req.params.id);
  if (!isOwner(booking.userId, req.user)) throw new ApiError(403, 'You can only access your own bookings');
  return booking;
}

function refundIfPaid(booking) {
  if (booking.paymentStatus === 'paid') booking.paymentStatus = 'refunded';
}

exports.create = asyncHandler(async (req, res) => {
  const { packageId, tripId, requestNote } = req.body;
  const pack = await Package.findById(String(packageId || ''));
  if (!pack || pack.status !== 'active') throw new ApiError(404, 'This package is not available for booking');

  const startDate = parseDate(req.body.startDate, 'travel date');
  const endDate = addDays(startDate, pack.durationDays - 1);
  const travellers = cleanTravellers(req.body.travellers);

  if (startDate <= today()) throw new ApiError(400, 'Travel date must be in the future');
  if (startDate < pack.availableFrom || endDate > pack.availableTo) {
    throw new ApiError(400, 'The package is not available on the selected dates');
  }

  if (tripId) {
    const trip = await Trip.findById(String(tripId));
    if (!trip || !isOwner(trip.userId, req.user)) throw new ApiError(400, 'Select one of your own trips');
  }

  const duplicate = await Booking.findOne({
    userId: req.user._id,
    packageId: pack._id,
    startDate,
    status: { $in: ['pending', 'confirmed'] },
  });
  if (duplicate) throw new ApiError(409, `You already have an active booking for this date (${duplicate.bookingRef})`);

  const seats = await seatsLeft(pack, startDate, endDate);
  if (travellers.length > seats) {
    throw new ApiError(409, seats ? `Only ${seats} seats are left for these dates` : 'No seats are left for these dates');
  }

  const booking = await Booking.create({
    userId: req.user._id,
    packageId: pack._id,
    providerId: pack.providerId,
    tripId: tripId || null,
    startDate,
    endDate,
    travellers,
    total: pack.price * travellers.length,
    bookingRef: makeRef('TRV'),
    requestNote,
  });

  res.status(201).json({ booking });
});

exports.list = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.user.role === 'traveller') filter.userId = req.user._id;
  if (req.user.role === 'partner') filter.providerId = req.user._id;
  if (BOOKING_STATUS.includes(req.query.status)) filter.status = req.query.status;
  if (req.query.search) filter.bookingRef = new RegExp(escapeRegex(req.query.search), 'i');

  const { page, limit, skip } = getPagination(req.query, 8);
  const [bookings, total] = await Promise.all([
    Booking.find(filter)
      .populate('packageId', 'title type images')
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Booking.countDocuments(filter),
  ]);

  res.json({ bookings, ...pageInfo(total, page, limit) });
});

exports.getOne = asyncHandler(async (req, res) => {
  const booking = await findBooking(req.params.id);
  const { user } = req;
  const allowed = user.role === 'admin' || isOwner(booking.userId, user) || isOwner(booking.providerId, user);
  if (!allowed) throw new ApiError(403, 'You cannot view this booking');

  const review = await Review.findOne({ userId: booking.userId, packageId: booking.packageId });
  await booking.populate([
    { path: 'packageId', select: 'title type images inclusions durationDays' },
    { path: 'userId', select: 'name email phone' },
    { path: 'providerId', select: 'name email' },
    { path: 'tripId', select: 'title' },
  ]);

  res.json({ booking, review });
});

exports.pay = asyncHandler(async (req, res) => {
  const booking = await findOwnBooking(req);
  const { method, outcome } = req.body;
  if (!PAYMENT_METHODS.includes(method)) throw new ApiError(400, 'Select a test payment method');
  if (!['success', 'failure'].includes(outcome)) throw new ApiError(400, 'Select a test payment result');
  if (!['pending', 'confirmed'].includes(booking.status)) throw new ApiError(409, `A ${booking.status} booking cannot be paid`);
  if (booking.paymentStatus === 'paid') throw new ApiError(409, 'This booking is already paid');

  booking.paymentMethod = method;
  booking.paymentStatus = outcome === 'success' ? 'paid' : 'failed';
  booking.paymentRef = outcome === 'success' ? makeRef('TEST') : '';
  await booking.save();

  res.json({ booking });
});

exports.cancel = asyncHandler(async (req, res) => {
  const booking = await findOwnBooking(req);
  if (!['pending', 'confirmed'].includes(booking.status)) throw new ApiError(409, `A ${booking.status} booking cannot be cancelled`);
  if (booking.startDate <= today()) throw new ApiError(409, 'Bookings cannot be cancelled on or after the travel date');

  booking.status = 'cancelled';
  refundIfPaid(booking);
  await booking.save();

  res.json({ booking });
});

exports.updateStatus = asyncHandler(async (req, res) => {
  const booking = await findBooking(req.params.id);
  const isAdmin = req.user.role === 'admin';
  if (!isAdmin && !isOwner(booking.providerId, req.user)) {
    throw new ApiError(403, 'You can only manage bookings for your own packages');
  }

  const { status, note } = req.body;
  const options = isAdmin ? transitions[booking.status] : transitions[booking.status].filter((item) => item !== 'cancelled');
  if (!options.includes(status)) throw new ApiError(409, `Cannot change a ${booking.status} booking to ${status}`);
  if (['confirmed', 'completed'].includes(status) && booking.paymentStatus !== 'paid') {
    throw new ApiError(409, 'The test payment must be completed first');
  }
  if (status === 'completed' && !isAdmin && booking.endDate > today()) {
    throw new ApiError(409, 'The trip can be marked completed only after it ends');
  }

  booking.status = status;
  if (note !== undefined) booking.responseNote = note;
  if (['rejected', 'cancelled'].includes(status)) refundIfPaid(booking);
  await booking.save();

  res.json({ booking });
});
