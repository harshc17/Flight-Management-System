import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PassengerForm from './components/PassengerForm';
import PassengerList from './components/PassengerList';
import SearchPassenger from './components/SearchPassenger';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [activeTab, setActiveTab] = useState('create');
  const [passengers, setPassengers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [editingPassenger, setEditingPassenger] = useState(null);

  const fetchPassengers = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/passengers`);
      setPassengers(response.data.data);
    } catch (error) {
      showMessage('Failed to fetch passengers', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'display') {
      fetchPassengers();
    }
  }, [activeTab]);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 5000);
  };

  const handleCreate = async (data) => {
    try {
      await axios.post(`${API_URL}/passengers`, data);
      showMessage('Passenger created successfully!');
      setActiveTab('display');
      return true;
    } catch (error) {
      showMessage(error.response?.data?.error || 'Failed to create passenger', 'error');
      return false;
    }
  };

  const handleUpdate = async (id, data) => {
    try {
      await axios.put(`${API_URL}/passengers/${id}`, data);
      showMessage('Passenger updated successfully!');
      setEditingPassenger(null);
      setActiveTab('display');
      fetchPassengers();
      return true;
    } catch (error) {
      showMessage(error.response?.data?.error || 'Failed to update passenger', 'error');
      return false;
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/passengers/${id}`);
      showMessage('Passenger deleted successfully!');
      fetchPassengers();
      return true;
    } catch (error) {
      showMessage('Failed to delete passenger', 'error');
      return false;
    }
  };

  const handleEdit = (passenger) => {
    setEditingPassenger(passenger);
    setActiveTab('create');
  };

  const cancelEdit = () => {
    setEditingPassenger(null);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Flight Management System</h1>
        <p>Manage passenger bookings efficiently</p>
      </div>

      <div className="content">
        {message && (
          <div className={`alert alert-${message.type}`}>
            {message.text}
          </div>
        )}

        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'create' ? 'active' : ''}`}
            onClick={() => setActiveTab('create')}
          >
            {editingPassenger ? 'Update Passenger' : 'Create Booking'}
          </button>
          <button
            className={`tab-btn ${activeTab === 'display' ? 'active' : ''}`}
            onClick={() => setActiveTab('display')}
          >
            All Bookings
          </button>
          <button
            className={`tab-btn ${activeTab === 'search' ? 'active' : ''}`}
            onClick={() => setActiveTab('search')}
          >
            Search
          </button>
        </div>

        {activeTab === 'create' && (
          <PassengerForm
            onSubmit={editingPassenger ? handleUpdate : handleCreate}
            initialData={editingPassenger}
            isEditing={!!editingPassenger}
            onCancel={cancelEdit}
          />
        )}

        {activeTab === 'display' && (
          <PassengerList
            passengers={passengers}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onRefresh={fetchPassengers}
          />
        )}

        {activeTab === 'search' && (
          <SearchPassenger
            onEdit={handleEdit}
            onDelete={handleDelete}
            onSwitchTab={setActiveTab}
          />
        )}
      </div>
    </div>
  );
}

export default App;
