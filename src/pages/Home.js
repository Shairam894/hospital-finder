import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home({ bookingDetails }) {
  const navigate = useNavigate();

  return (
    <div>
      <div className="header">
        <h1>Disease-Based Multi-Hospital Appointment Finder</h1>
        <p>Find and book appointments with the best hospitals near you</p>
      </div>

      <div className="container">
        <div className="card">
          <h2>Welcome to Hospital Finder</h2>
          <p>Our system helps you find the right hospital and book appointments based on your health condition.</p>
          <p>Click "Find Hospital" to get started!</p>
        </div>

        <div className="nav-buttons">
          <button className="btn btn-primary" onClick={() => navigate('/disease-selection')}>
            Find Hospital
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            Logout
          </button>
        </div>

        {bookingDetails && (
          <div className="booking-details">
            <h3>Your Appointment Details</h3>
            <p><strong>Hospital:</strong> {bookingDetails.hospital}</p>
            <p><strong>Doctor:</strong> {bookingDetails.doctor}</p>
            <p><strong>Specialization:</strong> {bookingDetails.specialization}</p>
            <p><strong>Time:</strong> {bookingDetails.time}</p>
            <p><strong>Disease:</strong> {bookingDetails.disease}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
