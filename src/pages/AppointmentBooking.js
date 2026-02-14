import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { doctors, timeSlots } from '../data';

function AppointmentBooking({ setBookingDetails }) {
  const navigate = useNavigate();
  const location = useLocation();
  const hospital = location.state?.hospital;
  const disease = location.state?.disease;

  const [showAlert, setShowAlert] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const hospitalDoctors = doctors.filter(doc => doc.hospitalId === hospital?.id);

  const handleSlotClick = (doctor, slot) => {
    const booking = {
      hospital: hospital.name,
      doctor: doctor.name,
      specialization: doctor.specialization,
      time: slot.time,
      disease: disease
    };

    setSelectedBooking(booking);
    setShowAlert(true);
  };

  const handleAlertClose = () => {
    setBookingDetails(selectedBooking);
    setShowAlert(false);
    navigate('/home');
  };

  return (
    <div>
      <div className="header">
        <h1>Book Your Appointment</h1>
        <p>{hospital?.name} - {hospital?.location}</p>
      </div>

      <div className="container">
        <h2>Available Doctors and Time Slots</h2>

        {hospitalDoctors.map((doctor) => {
          const doctorSlots = timeSlots.filter(slot => slot.doctorId === doctor.id);

          return (
            <div key={doctor.id} className="doctor-card">
              <h3>{doctor.name}</h3>
              <p>{doctor.specialization}</p>
              
              <div className="time-slots">
                {doctorSlots.map((slot) => (
                  <button
                    key={slot.id}
                    className={`time-slot ${!slot.available ? 'booked' : ''}`}
                    onClick={() => handleSlotClick(doctor, slot)}
                    disabled={!slot.available}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            </div>
          );
        })}

        <div className="nav-buttons">
          <button className="btn btn-secondary" onClick={() => navigate('/hospital-list', { state: { disease } })}>
            Back to Hospital List
          </button>
        </div>
      </div>

      {showAlert && (
        <>
          <div className="overlay" onClick={handleAlertClose}></div>
          <div className="alert">
            <h2>Appointment Booked Successfully!</h2>
            <p>Your appointment has been confirmed.</p>
            <button className="btn btn-success" onClick={handleAlertClose}>
              OK
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default AppointmentBooking;
