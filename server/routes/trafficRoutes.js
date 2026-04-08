const express = require('express');
const router = express.Router();
const { getUserFines, payFine, createFine } = require('../controllers/trafficController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getUserFines)
  .post(protect, admin, createFine);

router.route('/:id/pay')
  .put(protect, payFine);

module.exports = router;
