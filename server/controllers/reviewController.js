const Review = require('../models/Review');
const Booking = require('../models/Booking');
const Package = require('../models/Package');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { pick, isOwner } = require('../utils/helpers');
const { updatePackageRating } = require('../utils/ratings');

async function findReview(id) {
  const review = await Review.findById(id);
  if (!review) throw new ApiError(404, 'Review not found');
  return review;
}

exports.list = asyncHandler(async (req, res) => {
  let filter = {};
  if (req.user.role === 'traveller') filter = { userId: req.user._id };
  if (req.user.role === 'partner') {
    const packages = await Package.find({ providerId: req.user._id });
    filter = { packageId: { $in: packages.map((pack) => pack._id) } };
  }
  const reviews = await Review.find(filter)
    .populate('packageId', 'title')
    .populate('userId', 'name')
    .sort({ createdAt: -1 });
  res.json({ reviews });
});

exports.create = asyncHandler(async (req, res) => {
  const packageId = String(req.body.packageId || '');
  const completed = await Booking.findOne({ userId: req.user._id, packageId, status: 'completed' });
  if (!completed) throw new ApiError(403, 'You can review a package only after completing a trip with it');
  if (await Review.findOne({ userId: req.user._id, packageId })) {
    throw new ApiError(409, 'You have already reviewed this package');
  }
  const review = await Review.create({ ...pick(req.body, ['rating', 'comment']), packageId, userId: req.user._id });
  await updatePackageRating(review.packageId);
  res.status(201).json({ review });
});

exports.update = asyncHandler(async (req, res) => {
  const review = await findReview(req.params.id);
  if (!isOwner(review.userId, req.user)) throw new ApiError(403, 'You can only edit your own review');
  Object.assign(review, pick(req.body, ['rating', 'comment']));
  await review.save();
  await updatePackageRating(review.packageId);
  res.json({ review });
});

exports.remove = asyncHandler(async (req, res) => {
  const review = await findReview(req.params.id);
  if (req.user.role !== 'admin' && !isOwner(review.userId, req.user)) {
    throw new ApiError(403, 'You can only delete your own review');
  }
  await review.deleteOne();
  await updatePackageRating(review.packageId);
  res.json({ message: 'Review deleted' });
});
