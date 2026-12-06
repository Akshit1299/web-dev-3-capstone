const mongoose = require('mongoose');
const { BOOKING_STATUS, PAYMENT_STATUS } = require('../utils/constants');

const bookingSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    packageId: { type: mongoose.Schema.Types.ObjectId, ref: 'Package', required: true },
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    tripId: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', default: null },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    travellers: [
      {
        _id: false,
        name: { type: String, required: true },
        age: { type: Number, required: true },
      },
    ],
    total: { type: Number, required: true },
    status: { type: String, enum: BOOKING_STATUS, default: 'pending' },
    paymentStatus: { type: String, enum: PAYMENT_STATUS, default: 'unpaid' },
    paymentMethod: { type: String, default: '' },
    paymentRef: { type: String, default: '' },
    bookingRef: { type: String, required: true, unique: true },
    requestNote: { type: String, trim: true, default: '', maxlength: 500 },
    responseNote: { type: String, trim: true, default: '', maxlength: 500 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
