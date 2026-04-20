import React, { useState, useEffect } from 'react';

const PassengerForm = ({ onSubmit, initialData, isEditing, onCancel }) => {
  const [formData, setFormData] = useState({
    passengerName: '',
    from: '',
    to: '',
    bookingDate: '',
    departureDateTime: '',
    arrivalDateTime: '',
    phoneNumber: '',
    email: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        passengerName: initialData.passengerName || '',
        from: initialData.from || '',
        to: initialData.to || '',
        bookingDate: initialData.bookingDate ? initialData.bookingDate.split('T')[0] : '',
        departureDateTime: initialData.departureDateTime
          ? new Date(initialData.departureDateTime).toISOString().slice(0, 16)
          : '',
        arrivalDateTime: initialData.arrivalDateTime
          ? new Date(initialData.arrivalDateTime).toISOString().slice(0, 16)
          : '',
        phoneNumber: initialData.phoneNumber || '',
        email: initialData.email || ''
      });
    } else {
      // Set default booking date to today
      setFormData(prev => ({
        ...prev,
        bookingDate: new Date().toISOString().split('T')[0]
      }));
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};

    if (!formData.passengerName.trim()) {
      newErrors.passengerName = 'Passenger name is required';
    }

    if (!formData.from.trim()) {
      newErrors.from = 'From location is required';
    }

    if (!formData.to.trim()) {
      newErrors.to = 'To location is required';
    }

    if (!formData.bookingDate) {
      newErrors.bookingDate = 'Booking date is required';
    }

    if (!formData.departureDateTime) {
      newErrors.departureDateTime = 'Departure date and time is required';
    }

    if (!formData.arrivalDateTime) {
      newErrors.arrivalDateTime = 'Arrival date and time is required';
    }

    if (formData.departureDateTime && formData.arrivalDateTime) {
      if (new Date(formData.arrivalDateTime) <= new Date(formData.departureDateTime)) {
        newErrors.arrivalDateTime = 'Arrival must be after departure';
      }
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{10,15}$/.test(formData.phoneNumber.trim())) {
      newErrors.phoneNumber = 'Please enter a valid phone number (10-15 digits)';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    // Prepare data with proper date formatting
    const submitData = {
      passengerName: formData.passengerName.trim(),
      from: formData.from.trim(),
      to: formData.to.trim(),
      phoneNumber: formData.phoneNumber.trim(),
      email: formData.email.trim(),
      bookingDate: formData.bookingDate,
      departureDateTime: formData.departureDateTime,
      arrivalDateTime: formData.arrivalDateTime
    };

    let success;
    if (isEditing) {
      success = await onSubmit(initialData._id, submitData);
    } else {
      success = await onSubmit(submitData);
    }

    if (success && !isEditing) {
      // Reset form after successful creation
      setFormData({
        passengerName: '',
        from: '',
        to: '',
        bookingDate: new Date().toISOString().split('T')[0],
        departureDateTime: '',
        arrivalDateTime: '',
        phoneNumber: '',
        email: ''
      });
      setErrors({});
    }
  };

  return (
    <div className="form-container">
      <h2 style={{ marginBottom: '20px', color: '#333' }}>
        {isEditing ? 'Update Passenger Details' : 'Create New Booking'}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="passengerName">Passenger Name *</label>
            <input
              type="text"
              id="passengerName"
              name="passengerName"
              value={formData.passengerName}
              onChange={handleChange}
              className={errors.passengerName ? 'error' : ''}
              placeholder="Enter full name"
            />
            {errors.passengerName && <span className="error-text">{errors.passengerName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phoneNumber">Phone Number * {isEditing && '(Cannot be changed)'}</label>
            <input
              type="text"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className={errors.phoneNumber ? 'error' : ''}
              placeholder="+1 234 567 8900"
              readOnly={isEditing}
              style={isEditing ? { backgroundColor: '#e9ecef', cursor: 'not-allowed' } : {}}
            />
            {errors.phoneNumber && <span className="error-text">{errors.phoneNumber}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email ID *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
              placeholder="email@example.com"
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="from">From (Origin) *</label>
            <input
              type="text"
              id="from"
              name="from"
              value={formData.from}
              onChange={handleChange}
              className={errors.from ? 'error' : ''}
              placeholder="Departure city"
            />
            {errors.from && <span className="error-text">{errors.from}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="to">To (Destination) *</label>
            <input
              type="text"
              id="to"
              name="to"
              value={formData.to}
              onChange={handleChange}
              className={errors.to ? 'error' : ''}
              placeholder="Arrival city"
            />
            {errors.to && <span className="error-text">{errors.to}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="bookingDate">Booking Date *</label>
            <input
              type="date"
              id="bookingDate"
              name="bookingDate"
              value={formData.bookingDate}
              onChange={handleChange}
              className={errors.bookingDate ? 'error' : ''}
            />
            {errors.bookingDate && <span className="error-text">{errors.bookingDate}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="departureDateTime">Departure Date &amp; Time *</label>
            <input
              type="datetime-local"
              id="departureDateTime"
              name="departureDateTime"
              value={formData.departureDateTime}
              onChange={handleChange}
              className={errors.departureDateTime ? 'error' : ''}
            />
            {errors.departureDateTime && <span className="error-text">{errors.departureDateTime}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="arrivalDateTime">Arrival Date &amp; Time *</label>
            <input
              type="datetime-local"
              id="arrivalDateTime"
              name="arrivalDateTime"
              value={formData.arrivalDateTime}
              onChange={handleChange}
              className={errors.arrivalDateTime ? 'error' : ''}
            />
            {errors.arrivalDateTime && <span className="error-text">{errors.arrivalDateTime}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEditing ? 'Update Booking' : 'Create Booking'}
          </button>
          {isEditing && (
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default PassengerForm;
