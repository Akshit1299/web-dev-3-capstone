const Booking = require('../models/Booking');
const Package = require('../models/Package');
const Trip = require('../models/Trip');
const Review = require('../models/Review');
const User = require('../models/User');
const Destination = require('../models/Destination');
const asyncHandler = require('../utils/asyncHandler');
const { today } = require('../utils/helpers');
const { BOOKING_STATUS, ROLES } = require('../utils/constants');

function countByStatus(bookings) {
  const counts = {};
  BOOKING_STATUS.forEach((status) => {
    counts[status] = bookings.filter((booking) => booking.status === status).length;
  });
  return counts;
}

function paidTotal(bookings) {
  return bookings.filter((booking) => booking.paymentStatus === 'paid').reduce((sum, booking) => sum + booking.total, 0);
}

function recentBookings(filter) {
  return Booking.find(filter).populate('packageId', 'title').populate('userId', 'name').sort({ createdAt: -1 }).limit(5);
}

exports.traveller = asyncHandler(async (req, res) => {
  const filter = { userId: req.user._id };
  const [bookings, recent, tripCount, upcomingTrips, reviewCount] = await Promise.all([
    Booking.find(filter),
    recentBookings(filter),
    Trip.countDocuments(filter),
    Trip.find({ ...filter, endDate: { $gte: today() } }).populate('destinationId', 'name').sort({ startDate: 1 }).limit(3),
    Review.countDocuments(filter),
  ]);
  res.json({
    stats: {
      trips: tripCount,
      bookings: bookings.length,
      saved: req.user.savedDestinations.length,
      reviews: reviewCount,
    },
    statusCounts: countByStatus(bookings),
    upcomingTrips,
    recent,
  });
});

exports.partner = asyncHandler(async (req, res) => {
  const filter = { providerId: req.user._id };
  const [bookings, recent, packages] = await Promise.all([
    Booking.find(filter),
    recentBookings(filter),
    Package.find(filter),
  ]);
  const reviewCount = await Review.countDocuments({ packageId: { $in: packages.map((pack) => pack._id) } });
  res.json({
    stats: {
      packages: packages.length,
      bookings: bookings.length,
      reviews: reviewCount,
      earnings: paidTotal(bookings),
    },
    statusCounts: countByStatus(bookings),
    recent,
  });
});

exports.admin = asyncHandler(async (req, res) => {
  const [users, bookings, packages, destinations, recent] = await Promise.all([
    User.find(),
    Booking.find(),
    Package.find(),
    Destination.countDocuments(),
    recentBookings({}),
  ]);

  const roleCounts = {};
  ROLES.forEach((role) => {
    roleCounts[role] = users.filter((user) => user.role === role).length;
  });

  const topPackages = packages
    .map((pack) => {
      const own = bookings.filter((booking) => String(booking.packageId) === String(pack._id));
      return { id: pack._id, title: pack.title, bookings: own.length, revenue: paidTotal(own) };
    })
    .sort((a, b) => b.bookings - a.bookings || b.revenue - a.revenue)
    .slice(0, 5);

  res.json({
    stats: {
      users: users.length,
      destinations,
      packages: packages.length,
      bookings: bookings.length,
      revenue: paidTotal(bookings),
    },
    roleCounts,
    statusCounts: countByStatus(bookings),
    topPackages,
    recent,
  });
});
