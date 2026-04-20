import React, { useState } from 'react';

const PassengerList = ({ passengers, loading, onEdit, onDelete, onRefresh }) => {
  const [deletingId, setDeletingId] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [passengerToDelete, setPassengerToDelete] = useState(null);

  const formatDateTime = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  const confirmDelete = (passenger) => {
    setPassengerToDelete(passenger);
    setShowConfirmModal(true);
  };

  const handleConfirmDelete = async () => {
    if (passengerToDelete) {
      setDeletingId(passengerToDelete._id);
      await onDelete(passengerToDelete._id);
      setDeletingId(null);
      setShowConfirmModal(false);
      setPassengerToDelete(null);
    }
  };

  const cancelDelete = () => {
    setShowConfirmModal(false);
    setPassengerToDelete(null);
  };

  if (loading) {
    return <div className="loading">Loading passengers...</div>;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ color: '#333' }}>All Bookings</h2>
        <button className="btn btn-primary" onClick={onRefresh}>
          Refresh
        </button>
      </div>

      {passengers.length === 0 ? (
        <div className="no-data">
          <p>No bookings found. Create a new booking to get started.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>From</th>
                <th>To</th>
                <th>Booking Date</th>
                <th>Departure</th>
                <th>Arrival</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {passengers.map((passenger) => (
                <tr key={passenger._id}>
                  <td>{passenger.passengerName}</td>
                  <td>{passenger.phoneNumber}</td>
                  <td>{passenger.email}</td>
                  <td>{passenger.from}</td>
                  <td>{passenger.to}</td>
                  <td>{formatDate(passenger.bookingDate)}</td>
                  <td>{formatDateTime(passenger.departureDateTime)}</td>
                  <td>{formatDateTime(passenger.arrivalDateTime)}</td>
                  <td>
                    <div className="action-btns">
                      <button
                        className="btn btn-success"
                        onClick={() => onEdit(passenger)}
                        disabled={deletingId === passenger._id}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => confirmDelete(passenger)}
                        disabled={deletingId === passenger._id}
                      >
                        {deletingId === passenger._id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showConfirmModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Confirm Deletion</h3>
            <p>
              Are you sure you want to delete the booking for{' '}
              <strong>{passengerToDelete?.passengerName}</strong>?
              <br />
              Phone: {passengerToDelete?.phoneNumber}
            </p>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={cancelDelete}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={handleConfirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PassengerList;
