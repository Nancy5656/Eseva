const express = require('express');
const router = express.Router();
const { createSOS, getSOSAlerts } = require('../controllers/sosController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createSOS)
  .get(protect, admin, getSOSAlerts);

module.exports = router;
