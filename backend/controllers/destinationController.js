const Destination = require('../models/Destination');

// @desc    Get all destinations
// @route   GET /api/destinations
exports.getDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.status(200).json({
      success: true,
      count: destinations.length,
      data: destinations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching destinations',
      error: error.message,
    });
  }
};

// @desc    Get single destination
// @route   GET /api/destinations/:id
exports.getDestination = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found',
      });
    }
    res.status(200).json({
      success: true,
      data: destination,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching destination',
      error: error.message,
    });
  }
};

// @desc    Create new destination (Admin only)
// @route   POST /api/destinations
exports.createDestination = async (req, res) => {
  try {
    const destination = await Destination.create(req.body);
    res.status(201).json({
      success: true,
      data: destination,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating destination',
      error: error.message,
    });
  }
};