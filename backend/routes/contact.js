const express = require('express');
const router = express.Router();
const {
  submitContactForm,
  getContactSubmissions,
  getContactSubmission,
  deleteContactSubmission
} = require('../controllers/contactController');

// @route   POST /api/contact
// @desc    Submit contact form
router.post('/', submitContactForm);

// @route   GET /api/contact
// @desc    Get all contact submissions (admin)
router.get('/', getContactSubmissions);

// @route   GET /api/contact/:id
// @desc    Get single contact submission (admin)
router.get('/:id', getContactSubmission);

// @route   DELETE /api/contact/:id
// @desc    Delete contact submission (admin)
router.delete('/:id', deleteContactSubmission);

module.exports = router;