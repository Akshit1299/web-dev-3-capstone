const Package = require('../models/Package');
const Destination = require('../models/Destination');
const Booking = require('../models/Booking');
const Review = require('../models/Review');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { escapeRegex, pick, getPagination, pageInfo, parseDate, addDays, cleanList, isOwner } = require('../utils/helpers');
const { seatsLeft } = require('../utils/availability');
const { PACKAGE_TYPES } = require('../utils/constants');

const fields = ['destinationId', 'title', 'type', 'description', 'price', 'durationDays', 'capacity', 'status'];

const sortOptions = {
  newest: { createdAt: -1 },
  priceLow: { price: 1 },
  priceHigh: { price: -1 },
  rating: { ratingAverage: -1 },
};

async function findManageable(req) {
  const pack = await Package.findById(req.params.id);
  if (!pack) throw new ApiError(404, 'Package not found');
  if (req.user.role !== 'admin' && !isOwner(pack.providerId, req.user)) {
    throw new ApiError(403, 'You can only manage your own packages');
  }
  return pack;
}

async function applyBody(pack, body) {
  Object.assign(pack, pick(body, fields));
  if (body.inclusions !== undefined) pack.inclusions = cleanList(body.inclusions);
  if (body.images !== undefined) pack.images = cleanList(body.images);
  if (body.availableFrom !== undefined) pack.availableFrom = parseDate(body.availableFrom, 'start of availability');
  if (body.availableTo !== undefined) pack.availableTo = parseDate(body.availableTo, 'end of availability');
  if (!pack.availableFrom || !pack.availableTo) throw new ApiError(400, 'Availability dates are required');
  if (pack.availableTo < pack.availableFrom) throw new ApiError(400, 'Availability end date must be after the start date');
  if (!Number.isInteger(Number(pack.durationDays)) || !Number.isInteger(Number(pack.capacity))) {
    throw new ApiError(400, 'Duration and capacity must be whole numbers');
  }
  if (!(await Destination.findById(pack.destinationId))) throw new ApiError(400, 'Select a valid destination');
}

exports.list = asyncHandler(async (req, res) => {
  const { search, type, destination, minPrice, maxPrice, sort } = req.query;
  const filter = { status: 'active' };
  if (search) filter.title = new RegExp(escapeRegex(search), 'i');
  if (PACKAGE_TYPES.includes(type)) filter.type = type;
  if (destination) filter.destinationId = String(destination);
  if (Number(minPrice) > 0 || Number(maxPrice) > 0) {
    filter.price = {};
    if (Number(minPrice) > 0) filter.price.$gte = Number(minPrice);
    if (Number(maxPrice) > 0) filter.price.$lte = Number(maxPrice);
  }

  const { page, limit, skip } = getPagination(req.query);
  const [packages, total] = await Promise.all([
    Package.find(filter)
      .populate('destinationId', 'name country')
      .sort(sortOptions[sort] || sortOptions.newest)
      .skip(skip)
      .limit(limit),
    Package.countDocuments(filter),
  ]);

  res.json({ packages, ...pageInfo(total, page, limit) });
});

exports.listMine = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { providerId: req.user._id };
  if (req.query.search) filter.title = new RegExp(escapeRegex(req.query.search), 'i');
  const { page, limit, skip } = getPagination(req.query, 10);
  const [packages, total] = await Promise.all([
    Package.find(filter)
      .populate('destinationId', 'name')
      .populate('providerId', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Package.countDocuments(filter),
  ]);
  res.json({ packages, ...pageInfo(total, page, limit) });
});

exports.getOne = asyncHandler(async (req, res) => {
  const pack = await Package.findById(req.params.id)
    .populate('destinationId', 'name country bestSeason')
    .populate('providerId', 'name');
  if (!pack) throw new ApiError(404, 'Package not found');

  const canSeeInactive = req.user && (req.user.role === 'admin' || isOwner(pack.providerId, req.user));
  if (pack.status !== 'active' && !canSeeInactive) throw new ApiError(404, 'Package not found');

  const reviews = await Review.find({ packageId: pack._id }).populate('userId', 'name').sort({ createdAt: -1 });
  res.json({ package: pack, reviews });
});

exports.availability = asyncHandler(async (req, res) => {
  const pack = await Package.findById(req.params.id);
  if (!pack || pack.status !== 'active') throw new ApiError(404, 'Package not found');
  const startDate = parseDate(req.query.startDate, 'start date');
  const endDate = addDays(startDate, pack.durationDays - 1);
  const inWindow = startDate >= pack.availableFrom && endDate <= pack.availableTo;
  const seats = inWindow ? await seatsLeft(pack, startDate, endDate) : 0;
  res.json({ inWindow, seats, endDate });
});

exports.create = asyncHandler(async (req, res) => {
  const pack = new Package({ providerId: req.user._id });
  await applyBody(pack, req.body);
  await pack.save();
  res.status(201).json({ package: pack });
});

exports.update = asyncHandler(async (req, res) => {
  const pack = await findManageable(req);
  await applyBody(pack, req.body);
  await pack.save();
  res.json({ package: pack });
});

exports.remove = asyncHandler(async (req, res) => {
  const pack = await findManageable(req);
  if (await Booking.countDocuments({ packageId: pack._id })) {
    throw new ApiError(409, 'This package has bookings. Mark it inactive instead of deleting it');
  }
  await Review.deleteMany({ packageId: pack._id });
  await pack.deleteOne();
  res.json({ message: 'Package deleted' });
});
