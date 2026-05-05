import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getDoctorsByHospital, getSlotsByDoctor, bookAppointment } from '../api';

function AppointmentBooking({ setBookingDetails }) {
  const navigate = useNavigate();
  const location = useLocation();
  const hospital = location.state?.hospital;
  const disease = location.state?.disease;

  const [doctors, setDoctors] = useState([]);
  const [slots, setSlots] = useState({});
  const [showAlert, setShowAlert] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user || !user.id) {
      navigate('/user-login');
      return;
    }
    if (!hospital) {
      navigate('/hospital-list');
      return;
    }
    const fetchDoctors = async () => {
      try {
        const docs = await getDoctorsByHospital(hospital.id);
        setDoctors(docs);
        const slotMap = {};
        await Promise.all(docs.map(async (doc) => {
          const s = await getSlotsByDoctor(doc.id);
          slotMap[doc.id] = s;
        }));
        setSlots(slotMap);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, [hospital, navigate]);

  const handleSlotClick = async (doctor, slot) => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user || !user.id) {
      alert('Please log in to book an appointment');
      navigate('/user-login');
      return;
    }
    const booking = {
      hospital: hospital.name,
      doctor: doctor.name,
      specialization: doctor.specialization,
      time: slot.time,
      disease,
    };
    try {
      await bookAppointment({
        user_id: user.id,
        hospital_id: hospital.id,
        doctor_id: doctor.id,
        time_slot_id: slot.id,
        disease,
      });
      setSelectedBooking(booking);
      setShowAlert(true);
    } catch (err) {
      alert('Booking failed: ' + err.message);
    }
  };

  const handleAlertClose = () => {
    setBookingDetails(selectedBooking);
    setShowAlert(false);
    navigate('/home');
  };

  return (
    <div className="dashboard-page">
      <aside className="dash-sidebar">
        <div className="dash-logo"><span>🏨</span><span>MediFind</span></div>
        <nav className="dash-nav">
          <button className="dash-nav-item" onClick={() => navigate('/home')}><span>🏠</span> Dashboard</button>
          <button className="dash-nav-item active"><span>🔍</span> Find Hospital</button>
          <button className="dash-nav-item" onClick={() => navigate('/my-appointments')}><span>📅</span> Appointments</button>
          <button className="dash-nav-item" onClick={() => navigate('/disease-selection')}><span>💊</span> Diseases</button>
          <button className="dash-nav-item" onClick={() => navigate('/hospital-list')}><span>🏥</span> Hospitals</button>
        </nav>
        <div className="dash-sidebar-footer">
          <button className="dash-profile-btn" onClick={() => navigate('/user-profile')}>
            <div className="dash-avatar">JD</div>
            <div className="dash-profile-info">
              <span className="dash-profile-name">John Doe</span>
              <span className="dash-profile-role">Patient</span>
            </div>
            <span className="dash-profile-arrow">⚙️</span>
          </button>
        </div>
      </aside>

      <main className="dash-main">
        <header className="dash-topbar">
          <div>
            <h1 className="dash-welcome">Book Appointment</h1>
            <p className="dash-date">{hospital?.name} · {hospital?.location}</p>
          </div>
          <button className="dash-logout-btn" onClick={() => navigate('/')}>Logout →</button>
        </header>

        {loading ? (
          <div className="dash-empty"><div className="dash-empty-icon">⏳</div><h3>Loading doctors...</h3></div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {doctors.map(doctor => (
              <div key={doctor.id} className="hd-panel">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                  <div className="hd-doctor-avatar">{doctor.name.split(' ')[1]?.[0] || doctor.name[0]}</div>
                  <div>
                    <strong style={{ fontSize: '15px', color: '#1a2a4a' }}>{doctor.name}</strong>
                    <p style={{ fontSize: '12px', color: '#95a5a6' }}>{doctor.specialization}</p>
                  </div>
                </div>
                <div className="hd-slots-grid">
                  {(slots[doctor.id] || []).map(slot => (
                    <button
                      key={slot.id}
                      className="hd-slot-chip"
                      style={{
                        cursor: slot.available ? 'pointer' : 'not-allowed',
                        opacity: slot.available ? 1 : 0.4,
                        border: 'none',
                        background: slot.available ? 'rgba(52,152,219,0.1)' : '#eee',
                        color: slot.available ? '#3498db' : '#999',
                      }}
                      disabled={!slot.available}
                      onClick={() => slot.available && handleSlotClick(doctor, slot)}
                    >
                      🕐 {slot.time}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <button className="auth-back" style={{ marginTop: '20px' }} onClick={() => navigate('/hospital-list')}>
          ← Back to Hospital List
        </button>
      </main>

      {showAlert && (
        <>
          <div className="overlay" onClick={handleAlertClose}></div>
          <div className="alert">
            <h2>✅ Appointment Booked!</h2>
            <p>Your appointment has been confirmed.</p>
            <button className="btn btn-success" onClick={handleAlertClose}>OK</button>
          </div>
        </>
      )}
    </div>
  );
}

export default AppointmentBooking;
