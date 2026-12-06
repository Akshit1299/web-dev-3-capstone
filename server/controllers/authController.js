const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

function createToken(user) {
  return jwt.sign({ id: user._id, version: user.tokenVersion }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
}

function checkPasswordStrength(password) {
  if (typeof password !== 'string' || password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    throw new ApiError(400, 'Password must be at least 8 characters and include a letter and a number');
  }
}

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) throw new ApiError(400, 'Name, email and password are required');
  checkPasswordStrength(password);
  if (role && !['traveller', 'partner'].includes(role)) throw new ApiError(400, 'Invalid role selected');

  const normalized = String(email).toLowerCase().trim();
  if (await User.findOne({ email: normalized })) throw new ApiError(409, 'An account with this email already exists');

  const user = new User({ name, email: normalized, role: role || 'traveller' });
  await user.setPassword(password);
  await user.save();

  res.status(201).json({ token: createToken(user), user });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) throw new ApiError(400, 'Email and password are required');

  const user = await User.findOne({ email: String(email).toLowerCase().trim() });
  if (!user || !(await user.checkPassword(String(password)))) {
    throw new ApiError(401, 'Incorrect email or password');
  }
  if (!user.active) throw new ApiError(403, 'Your account has been deactivated');

  res.json({ token: createToken(user), user });
});

exports.logout = asyncHandler(async (req, res) => {
  req.user.tokenVersion += 1;
  await req.user.save();
  res.json({ message: 'Logged out' });
});

exports.me = (req, res) => res.json({ user: req.user });

exports.forgotPassword = asyncHandler(async (req, res) => {
  const email = String(req.body.email || '').toLowerCase().trim();
  if (!email) throw new ApiError(400, 'Email is required');

  const response = { message: 'If the account exists, a password reset link has been created' };
  const user = await User.findOne({ email });
  if (user) {
    const token = crypto.randomBytes(24).toString('hex');
    user.resetToken = hashToken(token);
    user.resetExpires = new Date(Date.now() + 15 * 60 * 1000);
    await user.save();
    if (process.env.SHOW_RESET_LINK === 'true') response.resetPath = `/reset-password/${token}`;
  }

  res.json(response);
});

exports.resetPassword = asyncHandler(async (req, res) => {
  checkPasswordStrength(req.body.password);
  const user = await User.findOne({
    resetToken: hashToken(String(req.params.token)),
    resetExpires: { $gt: new Date() },
  });
  if (!user) throw new ApiError(400, 'This reset link is invalid or has expired');

  await user.setPassword(req.body.password);
  user.resetToken = undefined;
  user.resetExpires = undefined;
  user.tokenVersion += 1;
  await user.save();

  res.json({ message: 'Password updated. You can log in now' });
});

exports.changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!(await req.user.checkPassword(String(currentPassword || '')))) {
    throw new ApiError(400, 'Current password is incorrect');
  }
  checkPasswordStrength(newPassword);
  await req.user.setPassword(newPassword);
  req.user.tokenVersion += 1;
  await req.user.save();
  res.json({ message: 'Password changed', token: createToken(req.user) });
});
