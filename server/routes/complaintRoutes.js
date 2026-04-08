const express = require('express');
const router = express.Router();
const { createComplaint, getUserComplaints, getAllComplaints, updateComplaintStatus } = require('../controllers/complaintController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createComplaint)
  .get(protect, (req, res, next) => {
    if (req.user.role === 'admin') {
      return getAllComplaints(req, res, next);
    }
    return getUserComplaints(req, res, next);
  });

router.route('/:id')
  .put(protect, admin, updateComplaintStatus);

module.exports = router;
