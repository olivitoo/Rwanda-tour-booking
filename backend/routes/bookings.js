const express = require('express');
const {
  createBooking,
  getMyBookings,
  cancelBooking,
} = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // All booking routes require authentication

router.route('/')
  .post(createBooking);

router.route('/my-bookings')
  .get(getMyBookings);

router.route('/:id/cancel')
  .put(cancelBooking);

module.exports = router;