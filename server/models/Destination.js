const mongoose = require('mongoose');
const { CATEGORIES } = require('../utils/constants');

const destinationSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], unique: true, trim: true, maxlength: 80 },
    country: { type: String, required: [true, 'Country is required'], trim: true },
    description: { type: String, required: [true, 'Description is required'], trim: true, minlength: [20, 'Description must be at least 20 characters'] },
    images: [{ type: String, trim: true }],
    category: { type: String, enum: CATEGORIES, required: [true, 'Category is required'] },
    bestSeason: { type: String, required: [true, 'Best season is required'], trim: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Destination', destinationSchema);
