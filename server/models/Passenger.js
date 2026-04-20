const mongoose = require('mongoose');

const passengerSchema = new mongoose.Schema({
  passengerName: {
    type: String,
    required: [true, 'Passenger name is required'],
    trim: true
  },
  from: {
    type: String,
    required: [true, 'From location is required'],
    trim: true
  },
  to: {
    type: String,
    required: [true, 'To location is required'],
    trim: true
  },
  bookingDate: {
    type: Date,
    required: [true, 'Booking date is required']
  },
  departureDateTime: {
    type: Date,
    required: [true, 'Departure date and time is required']
  },
  arrivalDateTime: {
    type: Date,
    required: [true, 'Arrival date and time is required']
  },
  phoneNumber: {
    type: String,
    required: [true, 'Phone number is required'],
    unique: true,
    trim: true,
    match: [/^\+?[\d\s-]{10,15}$/, 'Please enter a valid phone number']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email address']
  }
}, {
  timestamps: true
});

// Validate that arrival is after departure
passengerSchema.pre('save', function(next) {
  if (this.arrivalDateTime <= this.departureDateTime) {
    next(new Error('Arrival date/time must be after departure date/time'));
  } else {
    next();
  }
});

module.exports = mongoose.model('Passenger', passengerSchema);
