const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { ROLES } = require('../utils/constants');

const savedTravellerSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 0, max: 120 },
  relation: { type: String, trim: true, default: '' },
});

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true, minlength: 2, maxlength: 60 },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email'],
    },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ROLES, default: 'traveller' },
    phone: { type: String, trim: true, default: '', match: [/^$|^[0-9+\-\s]{7,15}$/, 'Enter a valid phone number'] },
    city: { type: String, trim: true, default: '' },
    bio: { type: String, trim: true, default: '', maxlength: 400 },
    photo: { type: String, trim: true, default: '' },
    preferences: {
      budget: { type: String, enum: ['', 'budget', 'standard', 'luxury'], default: '' },
      interests: [{ type: String }],
      food: { type: String, trim: true, default: '' },
    },
    savedTravellers: [savedTravellerSchema],
    savedDestinations: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Destination' }],
    active: { type: Boolean, default: true },
    tokenVersion: { type: Number, default: 0 },
    resetToken: String,
    resetExpires: Date,
  },
  { timestamps: true }
);

userSchema.methods.setPassword = async function (password) {
  this.passwordHash = await bcrypt.hash(password, 10);
};

userSchema.methods.checkPassword = function (password) {
  return bcrypt.compare(password, this.passwordHash);
};

userSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.passwordHash;
    delete ret.resetToken;
    delete ret.resetExpires;
    delete ret.tokenVersion;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('User', userSchema);
