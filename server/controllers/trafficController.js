const TrafficFine = require('../models/TrafficFine');

const getUserFines = async (req, res) => {
  try {
    const fines = await TrafficFine.find({ userId: req.user.id });
    res.json(fines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const payFine = async (req, res) => {
  try {
    const fine = await TrafficFine.findById(req.params.id);

    if (fine && fine.userId.toString() === req.user.id) {
      fine.status = 'Paid';
      const updatedFine = await fine.save();
      res.json(updatedFine);
    } else {
      res.status(404).json({ message: 'Fine not found or unauthorized' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createFine = async (req, res) => {
  // Admin only route
  try {
    const { userId, violation, amount } = req.body;
    const fine = new TrafficFine({
      userId,
      violation,
      amount
    });
    const createdFine = await fine.save();
    res.status(201).json(createdFine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getUserFines, payFine, createFine };
