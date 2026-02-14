import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();
  
  const [hospitalName, setHospitalName] = useState('');
  const [hospitalLocation, setHospitalLocation] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [slotTime, setSlotTime] = useState('');

  return (
    <div>
      <div className="header">
        <h1>Admin Dashboard</h1>
        <p>Manage Hospitals, Doctors, and Appointments</p>
      </div>

      <div className="container">
        <button className="btn btn-secondary" onClick={() => navigate('/')}>
          Logout
        </button>

        <div className="dashboard-grid">
          <div className="dashboard-section">
            <h3>Add Hospital</h3>
            <div className="form-group">
              <label>Hospital Name:</label>
              <input
                type="text"
                value={hospitalName}
                onChange={(e) => setHospitalName(e.target.value)}
                placeholder="Enter hospital name"
              />
            </div>
            <div className="form-group">
              <label>Location:</label>
              <input
                type="text"
                value={hospitalLocation}
                onChange={(e) => setHospitalLocation(e.target.value)}
                placeholder="Enter location"
              />
            </div>
            <button className="btn btn-success">Add Hospital</button>
          </div>

          <div className="dashboard-section">
            <h3>Add Doctor</h3>
            <div className="form-group">
              <label>Doctor Name:</label>
              <input
                type="text"
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                placeholder="Enter doctor name"
              />
            </div>
            <div className="form-group">
              <label>Specialization:</label>
              <input
                type="text"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                placeholder="Enter specialization"
              />
            </div>
            <button className="btn btn-success">Add Doctor</button>
          </div>

          <div className="dashboard-section">
            <h3>Add Time Slots</h3>
            <div className="form-group">
              <label>Select Doctor:</label>
              <select>
                <option value="">-- Choose Doctor --</option>
                <option value="1">Dr. John Smith</option>
                <option value="2">Dr. Sarah Johnson</option>
              </select>
            </div>
            <div className="form-group">
              <label>Time Slot:</label>
              <input
                type="text"
                value={slotTime}
                onChange={(e) => setSlotTime(e.target.value)}
                placeholder="e.g., 09:00 AM"
              />
            </div>
            <button className="btn btn-success">Add Slot</button>
          </div>

          <div className="dashboard-section">
            <h3>View Bookings</h3>
            <p>Total Appointments: 0</p>
            <p>Today's Appointments: 0</p>
            <button className="btn btn-primary">View All Bookings</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
