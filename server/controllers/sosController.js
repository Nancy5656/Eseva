const SOSAlert = require('../models/SOSAlert');

const createSOS = async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    const sos = new SOSAlert({
      userId: req.user.id,
      location: { latitude, longitude }
    });

    const createdSOS = await sos.save();
    res.status(201).json({ message: 'Emergency alert sent successfully', alert: createdSOS });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSOSAlerts = async (req, res) => {
  try {
    const alerts = await SOSAlert.find({}).populate('userId', 'name contact').sort('-createdAt');
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createSOS, getSOSAlerts };
