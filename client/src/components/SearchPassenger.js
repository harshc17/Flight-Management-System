import React, { useState } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const SearchPassenger = ({ onEdit, onDelete, onSwitchTab }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [passenger, setPassenger] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!phoneNumber.trim()) {
      setError('Please enter a phone number');
      return;
    }

    setLoading(true);
    setError(null);
    setPassenger(null);

    try {
      const response = await axios.get(`${API_URL}/passengers/search/${encodeURIComponent(phoneNumber.trim())}`);
      setPassenger(response.data.data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError('No passenger found with this phone number');
      } else {
        setError('An error occurred while searching');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    if (passenger) {
      onEdit(passenger);
    }
  };

  const confirmDelete = () => {
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    if (passenger) {
      const success = await onDelete(passenger._id);
      if (success) {
        setPassenger(null);
        setPhoneNumber('');
      }
      setShowDeleteModal(false);
    }
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: '#333' }}>Search Passenger</h2>

      <form onSubmit={handleSearch} className="search-container">
        <input
          type="text"
          placeholder="Enter phone number to search"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {error && <div className="alert alert-error">{error}</div>}

      {passenger && (
        <div className="form-container" style={{ marginTop: '30px' }}>
          <h3 style={{ marginBottom: '20px', color: '#333' }}>Passenger Details</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Passenger Name</label>
              <input type="text" value={passenger.passengerName} readOnly className="readonly-field" />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" value={passenger.phoneNumber} readOnly className="readonly-field" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="text" value={passenger.email} readOnly className="readonly-field" />
            </div>
            <div className="form-group">
              <label>From</label>
              <input type="text" value={passenger.from} readOnly className="readonly-field" />
            </div>
            <div className="form-group">
              <label>To</label>
              <input type="text" value={passenger.to} readOnly className="readonly-field" />
            </div>
            <div className="form-group">
              <label>Booking Date</label>
              <input type="text" value={formatDate(passenger.bookingDate)} readOnly className="readonly-field" />
            </div>
            <div className="form-group">
              <label>Departure Date &amp; Time</label>
              <input type="text" value={formatDateTime(passenger.departureDateTime)} readOnly className="readonly-field" />
            </div>
            <div className="form-group">
              <label>Arrival Date &amp; Time</label>
              <input type="text" value={formatDateTime(passenger.arrivalDateTime)} readOnly className="readonly-field" />
            </div>
          </div>

          <div className="form-actions" style={{ marginTop: '25px' }}>
            <button className="btn btn-success" onClick={handleEdit}>
              Edit Passenger
            </button>
            <button className="btn btn-danger" onClick={confirmDelete}>
              Delete Passenger
            </button>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Confirm Deletion</h3>
            <p>
              Are you sure you want to delete the booking for{' '}
              <strong>{passenger?.passengerName}</strong>?
              <br />
              This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={cancelDelete}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={handleDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchPassenger;
