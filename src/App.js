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
import AdminProfile from './pages/AdminProfile';
import HospitalLogin from './pages/HospitalLogin';
import HospitalDashboard from './pages/HospitalDashboard';
import HospitalProfile from './pages/HospitalProfile';
import UserProfile from './pages/UserProfile';
import MyAppointments from './pages/MyAppointments';

function App() {
  const [bookingDetails, setBookingDetails] = useState(null);
  const [allBookings, setAllBookings] = useState([]);

  const addBooking = (booking) => {
    setBookingDetails(booking);
    setAllBookings(prev => [{ ...booking, id: Date.now(), status: 'Upcoming' }, ...prev]);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home bookingDetails={bookingDetails} allBookings={allBookings} />} />
        <Route path="/disease-selection" element={<DiseaseSelection />} />
        <Route path="/hospital-list" element={<HospitalList />} />
        <Route path="/appointment-booking" element={<AppointmentBooking setBookingDetails={addBooking} />} />
        <Route path="/my-appointments" element={<MyAppointments />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-profile" element={<AdminProfile />} />
        <Route path="/hospital-login" element={<HospitalLogin />} />
        <Route path="/hospital-dashboard" element={<HospitalDashboard />} />
        <Route path="/hospital-profile" element={<HospitalProfile />} />
        <Route path="/user-profile" element={<UserProfile />} />
      </Routes>
    </Router>
  );
}

export default App;
