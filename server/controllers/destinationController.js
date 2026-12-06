const Destination = require('../models/Destination');
const Package = require('../models/Package');
const Trip = require('../models/Trip');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { escapeRegex, pick, getPagination, pageInfo, cleanList, isOwner } = require('../utils/helpers');
const { CATEGORIES } = require('../utils/constants');

const fields = ['name', 'country', 'description', 'category', 'bestSeason'];

async function findManageable(req) {
  const destination = await Destination.findById(req.params.id);
  if (!destination) throw new ApiError(404, 'Destination not found');
  if (req.user.role !== 'admin' && !isOwner(destination.createdBy, req.user)) {
    throw new ApiError(403, 'You can only manage destinations you added');
  }
  return destination;
}

exports.list = asyncHandler(async (req, res) => {
  const { search, category, mine } = req.query;
  const filter = {};
  if (search) {
    const pattern = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ name: pattern }, { country: pattern }, { description: pattern }];
  }
  if (CATEGORIES.includes(category)) filter.category = category;
  if (mine === 'true' && req.user && req.user.role === 'partner') filter.createdBy = req.user._id;

  const { page, limit, skip } = getPagination(req.query);
  const [destinations, total] = await Promise.all([
    Destination.find(filter).sort({ name: 1 }).skip(skip).limit(limit),
    Destination.countDocuments(filter),
  ]);

  res.json({ destinations, ...pageInfo(total, page, limit) });
});

exports.getOne = asyncHandler(async (req, res) => {
  const destination = await Destination.findById(req.params.id);
  if (!destination) throw new ApiError(404, 'Destination not found');
  const packages = await Package.find({ destinationId: destination._id, status: 'active' }).sort({ price: 1 });
  res.json({ destination, packages });
});

exports.create = asyncHandler(async (req, res) => {
  const data = pick(req.body, fields);
  data.name = String(data.name || '').trim();
  const duplicate = await Destination.findOne({ name: new RegExp(`^${escapeRegex(data.name)}$`, 'i') });
  if (data.name && duplicate) throw new ApiError(409, 'A destination with this name already exists');

  const destination = await Destination.create({ ...data, images: cleanList(req.body.images), createdBy: req.user._id });
  res.status(201).json({ destination });
});

exports.update = asyncHandler(async (req, res) => {
  const destination = await findManageable(req);
  Object.assign(destination, pick(req.body, fields));
  if (req.body.images !== undefined) destination.images = cleanList(req.body.images);
  await destination.save();
  res.json({ destination });
});

exports.remove = asyncHandler(async (req, res) => {
  const destination = await findManageable(req);
  const [packages, trips] = await Promise.all([
    Package.countDocuments({ destinationId: destination._id }),
    Trip.countDocuments({ destinationId: destination._id }),
  ]);
  if (packages || trips) {
    throw new ApiError(409, 'This destination is used by packages or trips and cannot be deleted');
  }
  await destination.deleteOne();
  await User.updateMany({}, { $pull: { savedDestinations: destination._id } });
  res.json({ message: 'Destination deleted' });
});
