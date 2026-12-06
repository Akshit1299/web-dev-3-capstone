require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Destination = require('./models/Destination');
const Package = require('./models/Package');
const Trip = require('./models/Trip');
const ItineraryItem = require('./models/ItineraryItem');
const Booking = require('./models/Booking');
const Review = require('./models/Review');
const { today, addDays } = require('./utils/helpers');
const { updatePackageRating } = require('./utils/ratings');

const photo = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=1200`;

const photos = {
  goa: ['India - Goa - 010 - Touristy Baga Beach.jpg'],
  manali: ['Mountains, Manali, Himachal Pradesh.jpg', 'Beas river and mountains as seen from Van Vihar, Manali.jpg'],
  jaipur: ['Hawa Mahal 2011.jpg', 'Hawa Mahal, Jaipur, Rajasthan.JPG'],
  ranthambore: ['Ranthambore Tiger.jpg', 'Tiger from Ranthanbore Sawai Madhopur Rajasthan India 12.10.2014.jpg'],
  rishikesh: ['Lakshman Jhula Bridge - Hrishikesh - Uttarakhand 001.jpg', 'Ganges river in Rishikesh.jpg'],
  varanasi: ['Boats at sunrise Ganges River Varanasi Uttar Pradesh Schwiki.jpg'],
  singapore: ['Skyline of Singapore from Marina Bay Sands.jpg', 'Singapore Skyline Marina Bay Sands.jpg'],
};

const imagesFor = (key) => photos[key].map(photo);

const users = [
  { name: 'Site Admin', email: 'admin@travel.test', role: 'admin', password: 'Admin@123' },
  { name: 'Himalayan Trails', email: 'partner@travel.test', role: 'partner', password: 'Partner@123', city: 'Manali' },
  { name: 'Coastal Holidays', email: 'coastal@travel.test', role: 'partner', password: 'Partner@123', city: 'Panaji' },
  { name: 'Demo Traveller', email: 'traveller@travel.test', role: 'traveller', password: 'Traveller@123', city: 'Pune' },
  { name: 'Sample Explorer', email: 'explorer@travel.test', role: 'traveller', password: 'Traveller@123', city: 'Delhi' },
];

const destinations = [
  ['Goa', 'India', 'Beach', 'November to February', 'Long sandy beaches, old Portuguese churches, spice farms and a relaxed coastal food scene make Goa an easy holiday for every kind of traveller.', 'goa'],
  ['Manali', 'India', 'Mountain', 'March to June', 'A hill town in the Kullu valley surrounded by pine forests and snow peaks, popular for trekking, river rafting and mountain drives.', 'manali'],
  ['Jaipur', 'India', 'Heritage', 'October to March', 'The pink city is known for its hill forts, royal palaces, busy bazaars and traditional Rajasthani food and crafts.', 'jaipur'],
  ['Ranthambore', 'India', 'Wildlife', 'October to April', 'A national park of dry forests, lakes and ancient ruins where morning and evening safaris offer a chance to spot tigers.', 'ranthambore'],
  ['Rishikesh', 'India', 'Adventure', 'September to April', 'A riverside town on the Ganga that combines white water rafting and camping with yoga schools and evening aarti.', 'rishikesh'],
  ['Varanasi', 'India', 'Spiritual', 'October to March', 'One of the oldest living cities, famous for its ghats, sunrise boat rides, temples and narrow lanes full of street food.', 'varanasi'],
  ['Singapore', 'Singapore', 'City', 'February to April', 'A clean and green city state with gardens, museums, hawker centres and family attractions connected by fast public transport.', 'singapore'],
];

async function run() {
  await connectDB();
  await Promise.all([User, Destination, Package, Trip, ItineraryItem, Booking, Review].map((model) => model.deleteMany({})));
  await Promise.all([User, Destination, Booking, Review].map((model) => model.syncIndexes()));

  const createdUsers = [];
  for (const { password, ...data } of users) {
    const user = new User(data);
    await user.setPassword(password);
    createdUsers.push(await user.save());
  }
  const [admin, mountain, coastal, traveller, explorer] = createdUsers;

  const places = {};
  for (const [name, country, category, bestSeason, description, image] of destinations) {
    places[name] = await Destination.create({
      name, country, category, bestSeason, description,
      images: imagesFor(image),
      createdBy: admin._id,
    });
  }

  const now = today();
  const packageRows = [
    [coastal, 'Goa', 'Goa Beach Escape', 'tour', 14500, 4, 20, ['3 nights stay', 'Daily breakfast', 'Airport transfers', 'North Goa sightseeing'], 'goa'],
    [coastal, 'Goa', 'Seaside Resort Stay', 'hotel', 9800, 3, 12, ['Deluxe room', 'Breakfast and dinner', 'Pool access'], 'goa'],
    [mountain, 'Manali', 'Manali Snow and Valley Tour', 'tour', 18900, 5, 15, ['4 nights stay', 'All meals', 'Solang valley visit', 'Local guide'], 'manali'],
    [mountain, 'Rishikesh', 'River Rafting and Camping', 'activity', 3500, 2, 30, ['16 km rafting', 'Riverside tent', 'Safety gear', 'Bonfire dinner'], 'rishikesh'],
    [mountain, 'Jaipur', 'Royal Jaipur Weekend', 'tour', 11200, 3, 18, ['2 nights heritage hotel', 'Amber Fort entry', 'City Palace visit', 'Breakfast'], 'jaipur'],
    [mountain, 'Ranthambore', 'Tiger Safari Getaway', 'activity', 7600, 2, 10, ['Two jeep safaris', '1 night stay', 'Park permits'], 'ranthambore'],
    [coastal, 'Varanasi', 'Ghats and Temples Walk', 'activity', 2200, 1, 25, ['Sunrise boat ride', 'Guided walk', 'Local breakfast'], 'varanasi'],
    [coastal, 'Singapore', 'Singapore City Explorer', 'tour', 62000, 5, 16, ['4 nights hotel', 'Breakfast', 'Sentosa day pass', 'Night safari'], 'singapore'],
  ];

  const packages = [];
  for (const [provider, place, title, type, price, durationDays, capacity, inclusions, image] of packageRows) {
    packages.push(await Package.create({
      providerId: provider._id,
      destinationId: places[place]._id,
      title, type, price, durationDays, capacity, inclusions,
      description: `${title} is a ${durationDays} day ${type} in ${place}, planned for comfortable travel with local support throughout.`,
      images: imagesFor(image).slice(0, 1),
      availableFrom: addDays(now, -90),
      availableTo: addDays(now, 365),
    }));
  }

  const travellers = [{ name: 'Demo Traveller', age: 27 }, { name: 'Travel Companion', age: 26 }];

  traveller.savedTravellers = travellers.map((person) => ({ ...person, relation: person.age === 27 ? 'Self' : 'Friend' }));
  traveller.savedDestinations = [places.Manali._id, places.Singapore._id];
  traveller.preferences = { budget: 'standard', interests: ['Mountain', 'Heritage'], food: 'Vegetarian' };
  await traveller.save();

  const trip = await Trip.create({
    userId: traveller._id,
    destinationId: places.Manali._id,
    title: 'Summer in the Mountains',
    startDate: addDays(now, 30),
    endDate: addDays(now, 34),
    travellers,
    notes: 'Carry warm jackets and keep one day free.',
  });

  await ItineraryItem.insertMany([
    { tripId: trip._id, dayNumber: 1, order: 1, time: '10:00', title: 'Arrive and check in', location: 'Old Manali' },
    { tripId: trip._id, dayNumber: 1, order: 2, time: '17:00', title: 'Evening market walk', location: 'Mall Road' },
    { tripId: trip._id, dayNumber: 2, order: 1, time: '08:30', title: 'Snow point visit', location: 'Solang Valley', notes: 'Start early to avoid traffic' },
    { tripId: trip._id, dayNumber: 3, order: 1, time: '09:00', title: 'Temple and forest trail', location: 'Hadimba Temple' },
  ]);

  const makeBooking = (user, pack, offset, people, status, paymentStatus, ref, extra = {}) =>
    Booking.create({
      userId: user._id,
      packageId: pack._id,
      providerId: pack.providerId,
      startDate: addDays(now, offset),
      endDate: addDays(now, offset + pack.durationDays - 1),
      travellers: people,
      total: pack.price * people.length,
      status,
      paymentStatus,
      paymentMethod: paymentStatus === 'paid' ? 'test-upi' : '',
      paymentRef: paymentStatus === 'paid' ? `TEST-${ref}` : '',
      bookingRef: `TRV-${ref}`,
      ...extra,
    });

  await makeBooking(traveller, packages[0], -40, travellers, 'completed', 'paid', 'SEED0001');
  await makeBooking(traveller, packages[4], -20, travellers, 'completed', 'paid', 'SEED0002');
  await makeBooking(traveller, packages[2], 30, travellers, 'confirmed', 'paid', 'SEED0003', { tripId: trip._id });
  await makeBooking(explorer, packages[3], 15, [{ name: 'Sample Explorer', age: 31 }], 'pending', 'paid', 'SEED0004');
  await makeBooking(explorer, packages[0], -50, [{ name: 'Sample Explorer', age: 31 }], 'completed', 'paid', 'SEED0005');

  await Review.create({ userId: explorer._id, packageId: packages[0]._id, rating: 4, comment: 'Smooth transfers and a nice hotel close to the beach.' });
  await updatePackageRating(packages[0]._id);

  console.log('Demo data added');
  users.forEach((user) => console.log(`${user.role.padEnd(10)} ${user.email.padEnd(26)} ${user.password}`));
}

run()
  .catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
