const mongoose = require('mongoose');

const itineraryItemSchema = new mongoose.Schema(
  {
    tripId: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', required: true },
    dayNumber: { type: Number, required: true, min: 1 },
    title: { type: String, required: [true, 'Activity title is required'], trim: true, maxlength: 100 },
    location: { type: String, trim: true, default: '' },
    time: { type: String, default: '', match: [/^$|^([01]\d|2[0-3]):[0-5]\d$/, 'Time must be in HH:MM format'] },
    notes: { type: String, trim: true, default: '', maxlength: 500 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ItineraryItem', itineraryItemSchema);
