import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import DiseaseSelection from './pages/DiseaseSelection';
import HospitalList from './pages/HospitalList';
import AppointmentBooking from './pages/AppointmentBooking';
import UserLogin from './pages/UserLogin';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import HospitalLogin from './pages/HospitalLogin';
import HospitalDashboard from './pages/HospitalDashboard';

function App() {
  const [bookingDetails, setBookingDetails] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home bookingDetails={bookingDetails} />} />
        <Route path="/disease-selection" element={<DiseaseSelection />} />
        <Route path="/hospital-list" element={<HospitalList />} />
        <Route path="/appointment-booking" element={<AppointmentBooking setBookingDetails={setBookingDetails} />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/hospital-login" element={<HospitalLogin />} />
        <Route path="/hospital-dashboard" element={<HospitalDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
