const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

async function readUser(req) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return null;
  const payload = jwt.verify(header.slice(7), process.env.JWT_SECRET);
  const user = await User.findById(payload.id);
  if (!user || payload.version !== user.tokenVersion) return null;
  return user;
}

const protect = asyncHandler(async (req, res, next) => {
  const user = await readUser(req).catch(() => null);
  if (!user) throw new ApiError(401, 'Please log in to continue');
  if (!user.active) throw new ApiError(403, 'Your account has been deactivated');
  req.user = user;
  next();
});

const optionalAuth = asyncHandler(async (req, res, next) => {
  const user = await readUser(req).catch(() => null);
  if (user && user.active) req.user = user;
  next();
});

const allow = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return next(new ApiError(403, 'You do not have permission to do this'));
  }
  next();
};

module.exports = { protect, optionalAuth, allow };
