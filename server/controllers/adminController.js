const User = require('../models/User');
const Package = require('../models/Package');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { escapeRegex, getPagination, pageInfo, isOwner } = require('../utils/helpers');
const { ROLES } = require('../utils/constants');

exports.listUsers = asyncHandler(async (req, res) => {
  const filter = {};
  if (ROLES.includes(req.query.role)) filter.role = req.query.role;
  if (req.query.search) {
    const pattern = new RegExp(escapeRegex(req.query.search), 'i');
    filter.$or = [{ name: pattern }, { email: pattern }];
  }
  const { page, limit, skip } = getPagination(req.query, 10);
  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(filter),
  ]);
  res.json({ users, ...pageInfo(total, page, limit) });
});

exports.updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new ApiError(404, 'User not found');
  if (isOwner(user._id, req.user)) throw new ApiError(400, 'You cannot change your own role or status');

  const { role, active } = req.body;
  if (role !== undefined) {
    if (!ROLES.includes(role)) throw new ApiError(400, 'Invalid role');
    user.role = role;
  }
  if (active !== undefined) user.active = Boolean(active);
  await user.save();

  if (!user.active || user.role === 'traveller') {
    await Package.updateMany({ providerId: user._id }, { status: 'inactive' });
  }

  res.json({ user });
});
