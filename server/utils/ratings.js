const Review = require('../models/Review');
const Package = require('../models/Package');

async function updatePackageRating(packageId) {
  const reviews = await Review.find({ packageId });
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  const average = reviews.length ? Math.round((total / reviews.length) * 10) / 10 : 0;
  await Package.findByIdAndUpdate(packageId, { ratingAverage: average, ratingCount: reviews.length });
}

module.exports = { updatePackageRating };
