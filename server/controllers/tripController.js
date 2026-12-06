const Trip = require('../models/Trip');
const ItineraryItem = require('../models/ItineraryItem');
const Destination = require('../models/Destination');
const Booking = require('../models/Booking');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { pick, parseDate, today, daysBetween, cleanTravellers, isOwner, getPagination, pageInfo } = require('../utils/helpers');

const itemFields = ['dayNumber', 'title', 'location', 'time', 'notes'];

async function findOwnTrip(req) {
  const trip = await Trip.findById(req.params.id);
  if (!trip) throw new ApiError(404, 'Trip not found');
  if (!isOwner(trip.userId, req.user)) throw new ApiError(403, 'You can only access your own trips');
  return trip;
}

async function applyBody(trip, body, isNew) {
  Object.assign(trip, pick(body, ['destinationId', 'title', 'notes']));
  const startDate = parseDate(body.startDate, 'start date');
  const endDate = parseDate(body.endDate, 'end date');
  const startChanged = isNew || startDate.getTime() !== trip.startDate.getTime();
  if (startChanged && startDate < today()) throw new ApiError(400, 'Start date cannot be in the past');
  if (endDate < startDate) throw new ApiError(400, 'End date must be on or after the start date');
  if (daysBetween(startDate, endDate) > 60) throw new ApiError(400, 'A trip can be at most 60 days long');
  trip.startDate = startDate;
  trip.endDate = endDate;
  trip.travellers = cleanTravellers(body.travellers);
  if (!(await Destination.findById(trip.destinationId))) throw new ApiError(400, 'Select a valid destination');
}

function checkDay(dayNumber, trip) {
  const day = Number(dayNumber);
  const total = daysBetween(trip.startDate, trip.endDate);
  if (!Number.isInteger(day) || day < 1 || day > total) {
    throw new ApiError(400, `Day must be between 1 and ${total}`);
  }
  return day;
}

async function nextOrder(tripId, dayNumber) {
  const items = await ItineraryItem.find({ tripId, dayNumber });
  return items.reduce((max, item) => Math.max(max, item.order), 0) + 1;
}

const getItems = (tripId) => ItineraryItem.find({ tripId }).sort({ dayNumber: 1, order: 1 });

exports.list = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query, 6);
  const filter = { userId: req.user._id };
  const [trips, total] = await Promise.all([
    Trip.find(filter).populate('destinationId', 'name images').sort({ startDate: -1 }).skip(skip).limit(limit),
    Trip.countDocuments(filter),
  ]);
  res.json({ trips, ...pageInfo(total, page, limit) });
});

exports.getOne = asyncHandler(async (req, res) => {
  const trip = await findOwnTrip(req);
  await trip.populate('destinationId', 'name country images');
  const [items, bookings] = await Promise.all([
    getItems(trip._id),
    Booking.find({ tripId: trip._id }).populate('packageId', 'title'),
  ]);
  res.json({ trip, items, bookings });
});

exports.create = asyncHandler(async (req, res) => {
  const trip = new Trip({ userId: req.user._id });
  await applyBody(trip, req.body, true);
  await trip.save();
  res.status(201).json({ trip });
});

exports.update = asyncHandler(async (req, res) => {
  const trip = await findOwnTrip(req);
  await applyBody(trip, req.body, false);
  const days = daysBetween(trip.startDate, trip.endDate);
  if (await ItineraryItem.countDocuments({ tripId: trip._id, dayNumber: { $gt: days } })) {
    throw new ApiError(409, 'Move or delete the activities on the removed days before shortening this trip');
  }
  await trip.save();
  res.json({ trip });
});

exports.remove = asyncHandler(async (req, res) => {
  const trip = await findOwnTrip(req);
  await ItineraryItem.deleteMany({ tripId: trip._id });
  await Booking.updateMany({ tripId: trip._id }, { tripId: null });
  await trip.deleteOne();
  res.json({ message: 'Trip deleted' });
});

exports.addItem = asyncHandler(async (req, res) => {
  const trip = await findOwnTrip(req);
  const dayNumber = checkDay(req.body.dayNumber, trip);
  const item = await ItineraryItem.create({
    ...pick(req.body, itemFields),
    dayNumber,
    tripId: trip._id,
    order: await nextOrder(trip._id, dayNumber),
  });
  res.status(201).json({ item });
});

exports.updateItem = asyncHandler(async (req, res) => {
  const trip = await findOwnTrip(req);
  const item = await ItineraryItem.findOne({ _id: req.params.itemId, tripId: trip._id });
  if (!item) throw new ApiError(404, 'Activity not found');
  const oldDay = item.dayNumber;
  Object.assign(item, pick(req.body, itemFields));
  item.dayNumber = checkDay(item.dayNumber, trip);
  if (item.dayNumber !== oldDay) item.order = await nextOrder(trip._id, item.dayNumber);
  await item.save();
  res.json({ item });
});

exports.removeItem = asyncHandler(async (req, res) => {
  const trip = await findOwnTrip(req);
  const item = await ItineraryItem.findOne({ _id: req.params.itemId, tripId: trip._id });
  if (!item) throw new ApiError(404, 'Activity not found');
  await item.deleteOne();
  res.json({ message: 'Activity removed' });
});

exports.reorder = asyncHandler(async (req, res) => {
  const trip = await findOwnTrip(req);
  const dayNumber = checkDay(req.body.dayNumber, trip);
  const ids = Array.isArray(req.body.itemIds) ? req.body.itemIds.map(String) : [];
  const items = await ItineraryItem.find({ tripId: trip._id, dayNumber });
  const valid = ids.length === items.length && new Set(ids).size === ids.length && items.every((item) => ids.includes(String(item._id)));
  if (!valid) throw new ApiError(400, 'The new order must include every activity of that day');
  await Promise.all(items.map((item) => {
    item.order = ids.indexOf(String(item._id)) + 1;
    return item.save();
  }));
  res.json({ items: await getItems(trip._id) });
});
