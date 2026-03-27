const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a destination name'],
    trim: true,
  },
  country: {
    type: String,
    required: [true, 'Please add a country'],
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
  },
  duration: {
    type: String,
    required: [true, 'Please add duration'],
  },
  image: {
    type: String,
    required: [true, 'Please add an image URL'],
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 4.5,
  },
  availableSpots: {
    type: Number,
    required: true,
    default: 20,
  },
  includes: [String],
  excludes: [String],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Destination', destinationSchema);