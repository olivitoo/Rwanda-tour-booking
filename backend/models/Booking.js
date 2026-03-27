const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  destination: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Destination',
    required: true,
  },
  travelDate: {
    type: Date,
    required: [true, 'Please select a travel date'],
  },
  numberOfTravelers: {
    type: Number,
    required: [true, 'Please specify number of travelers'],
    min: 1,
    max: 20,
  },
  totalPrice: {
    type: Number,
    required: true,
  },
  specialRequests: {
    type: String,
    maxLength: 500,
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending',
  },
  bookingDate: {
    type: Date,
    default: Date.now,
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending',
  },
});

module.exports = mongoose.model('Booking', bookingSchema);