const Booking = require('../models/Booking');

async function seatsLeft(pack, startDate, endDate) {
  const bookings = await Booking.find({
    packageId: pack._id,
    status: { $in: ['pending', 'confirmed'] },
    startDate: { $lte: endDate },
    endDate: { $gte: startDate },
  });
  const booked = bookings.reduce((sum, booking) => sum + booking.travellers.length, 0);
  return Math.max(pack.capacity - booked, 0);
}

module.exports = { seatsLeft };
