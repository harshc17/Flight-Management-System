const express = require('express');
const router = express.Router();
const Passenger = require('../models/Passenger');

// Create new passenger
router.post('/', async (req, res) => {
  try {
    const passenger = new Passenger(req.body);
    await passenger.save();
    res.status(201).json({ success: true, data: passenger });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, error: 'Phone number already exists' });
    }
    res.status(400).json({ success: false, error: error.message });
  }
});

// Get all passengers
router.get('/', async (req, res) => {
  try {
    const passengers = await Passenger.find().sort({ createdAt: -1 });
    res.json({ success: true, data: passengers });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Search passenger by phone number
router.get('/search/:phoneNumber', async (req, res) => {
  try {
    const passenger = await Passenger.findOne({ phoneNumber: req.params.phoneNumber });
    if (!passenger) {
      return res.status(404).json({ success: false, error: 'Passenger not found' });
    }
    res.json({ success: true, data: passenger });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get single passenger by ID
router.get('/:id', async (req, res) => {
  try {
    const passenger = await Passenger.findById(req.params.id);
    if (!passenger) {
      return res.status(404).json({ success: false, error: 'Passenger not found' });
    }
    res.json({ success: true, data: passenger });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update passenger (phone number cannot be changed)
router.put('/:id', async (req, res) => {
  try {
    // Remove phoneNumber from update if provided
    const updateData = { ...req.body };
    delete updateData.phoneNumber;

    const passenger = await Passenger.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!passenger) {
      return res.status(404).json({ success: false, error: 'Passenger not found' });
    }

    res.json({ success: true, data: passenger });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Delete passenger
router.delete('/:id', async (req, res) => {
  try {
    const passenger = await Passenger.findByIdAndDelete(req.params.id);
    if (!passenger) {
      return res.status(404).json({ success: false, error: 'Passenger not found' });
    }
    res.json({ success: true, message: 'Passenger deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
