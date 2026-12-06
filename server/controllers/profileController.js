const Destination = require('../models/Destination');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { pick, cleanList } = require('../utils/helpers');

exports.updateProfile = asyncHandler(async (req, res) => {
  Object.assign(req.user, pick(req.body, ['name', 'phone', 'city', 'bio', 'photo']));
  if (req.body.preferences) {
    const { budget, interests, food } = req.body.preferences;
    req.user.preferences = { budget: budget || '', interests: cleanList(interests), food: food || '' };
  }
  await req.user.save();
  res.json({ user: req.user });
});

exports.addTraveller = asyncHandler(async (req, res) => {
  const name = String(req.body.name || '').trim();
  const age = Number(req.body.age);
  if (name.length < 2 || req.body.age === '' || !Number.isInteger(age) || age < 0 || age > 120) {
    throw new ApiError(400, 'Enter a valid name and age');
  }
  if (req.user.savedTravellers.some((item) => item.name.toLowerCase() === name.toLowerCase())) {
    throw new ApiError(409, 'This traveller is already saved');
  }
  req.user.savedTravellers.push({ name, age, relation: req.body.relation || '' });
  await req.user.save();
  res.status(201).json({ user: req.user });
});

exports.removeTraveller = asyncHandler(async (req, res) => {
  const traveller = req.user.savedTravellers.id(req.params.travellerId);
  if (!traveller) throw new ApiError(404, 'Traveller not found');
  traveller.deleteOne();
  await req.user.save();
  res.json({ user: req.user });
});

exports.getSaved = asyncHandler(async (req, res) => {
  const destinations = await Destination.find({ _id: { $in: req.user.savedDestinations } }).sort({ name: 1 });
  res.json({ destinations });
});

exports.saveDestination = asyncHandler(async (req, res) => {
  const destination = await Destination.findById(req.params.destinationId);
  if (!destination) throw new ApiError(404, 'Destination not found');
  if (req.user.savedDestinations.some((id) => String(id) === String(destination._id))) {
    throw new ApiError(409, 'Destination is already saved');
  }
  req.user.savedDestinations.push(destination._id);
  await req.user.save();
  res.status(201).json({ user: req.user });
});

exports.unsaveDestination = asyncHandler(async (req, res) => {
  req.user.savedDestinations = req.user.savedDestinations.filter((id) => String(id) !== req.params.destinationId);
  await req.user.save();
  res.json({ user: req.user });
});
