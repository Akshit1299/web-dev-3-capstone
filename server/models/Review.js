const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    packageId: { type: mongoose.Schema.Types.ObjectId, ref: 'Package', required: true },
    rating: { type: Number, required: [true, 'Rating is required'], min: 1, max: 5 },
    comment: { type: String, required: [true, 'Comment is required'], trim: true, minlength: [5, 'Comment is too short'], maxlength: 600 },
  },
  { timestamps: true }
);

reviewSchema.index({ userId: 1, packageId: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);
