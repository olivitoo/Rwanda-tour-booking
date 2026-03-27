const Booking = require('../models/Booking');
const Destination = require('../models/Destination');

// @desc    Create new booking
// @route   POST /api/bookings
exports.createBooking = async (req, res) => {
  try {
    const { destinationId, travelDate, numberOfTravelers, specialRequests } = req.body;

    // Check if destination exists and has available spots
    const destination = await Destination.findById(destinationId);
    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found',
      });
    }

    if (destination.availableSpots < numberOfTravelers) {
      return res.status(400).json({
        success: false,
        message: 'Not enough available spots',
      });
    }

    // Calculate total price
    const totalPrice = destination.price * numberOfTravelers;

    // Create booking
    const booking = await Booking.create({
      user: req.user.id,
      destination: destinationId,
      travelDate,
      numberOfTravelers,
      totalPrice,
      specialRequests,
    });

    // Update available spots
    destination.availableSpots -= numberOfTravelers;
    await destination.save();

    res.status(201).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating booking',
      error: error.message,
    });
  }
};

// @desc    Get user bookings
// @route   GET /api/bookings/my-bookings
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('destination', 'name image price duration')
      .sort('-bookingDate');
    
    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching bookings',
      error: error.message,
    });
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    // Check if user owns the booking
    if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to cancel this booking',
      });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Booking already cancelled',
      });
    }

    // Return available spots to destination
    const destination = await Destination.findById(booking.destination);
    destination.availableSpots += booking.numberOfTravelers;
    await destination.save();

    booking.status = 'cancelled';
    await booking.save();

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error cancelling booking',
      error: error.message,
    });
  }
};