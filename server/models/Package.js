const mongoose = require('mongoose');
const { PACKAGE_TYPES } = require('../utils/constants');

const packageSchema = new mongoose.Schema(
  {
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    destinationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination', required: [true, 'Destination is required'] },
    title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: 100 },
    type: { type: String, enum: PACKAGE_TYPES, required: [true, 'Type is required'] },
    description: { type: String, required: [true, 'Description is required'], trim: true },
    inclusions: [{ type: String, trim: true }],
    images: [{ type: String, trim: true }],
    price: { type: Number, required: [true, 'Price is required'], min: [1, 'Price must be greater than zero'] },
    durationDays: { type: Number, required: [true, 'Duration is required'], min: 1, max: 60 },
    capacity: { type: Number, required: [true, 'Capacity is required'], min: 1, max: 500 },
    availableFrom: { type: Date, required: true },
    availableTo: { type: Date, required: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    ratingAverage: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Package', packageSchema);
