import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserAppointments } from '../api';

const stats = [
  { icon: '📅', label: 'Appointments', value: '3' },
  { icon: '🏥', label: 'Hospitals Visited', value: '2' },
  { icon: '👨⚕️', label: 'Doctors Seen', value: '4' },
];

const quickActions = [
  { icon: '🔍', label: 'Find Hospital', desc: 'View all hospitals', path: '/hospital-list', color: '#3498db' },
  { icon: '📋', label: 'My Appointments', desc: 'View & manage', path: '/my-appointments', color: '#27ae60' },
  { icon: '💊', label: 'Diseases', desc: 'Browse conditions', path: '/disease-selection', color: '#e67e22' },
];

function Home({ bookingDetails, allBookings: propBookings = [] }) {
  const navigate = useNavigate();
  const [allBookings, setAllBookings] = useState(propBookings);

  useEffect(() => {
    const fetchAppointments = async () => {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (!user.id) return;
      try {
        const data = await getUserAppointments(user.id);
        setAllBookings(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchAppointments();
  }, [bookingDetails]);

  return (
    <div className="dashboard-page">

      {/* Sidebar */}
      <aside className="dash-sidebar">
        <div className="dash-logo">
          <span>🏨</span>
          <span>MediFind</span>
        </div>

        <nav className="dash-nav">
          <button className="dash-nav-item active">
            <span>🏠</span> Dashboard
          </button>
          <button className="dash-nav-item" onClick={() => navigate('/hospital-list')}>
            <span>🔍</span> Find Hospital
          </button>
          <button className="dash-nav-item" onClick={() => navigate('/my-appointments')}>
            <span>📅</span> Appointments
          </button>
          <button className="dash-nav-item" onClick={() => navigate('/disease-selection')}>
            <span>💊</span> Diseases
          </button>
          <button className="dash-nav-item" onClick={() => navigate('/hospital-list')}>
            <span>🏥</span> Hospitals
          </button>
        </nav>

        {/* Profile button — bottom-left */}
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

      {/* Main content */}
      <main className="dash-main">

        {/* Top bar */}
        <header className="dash-topbar">
          <div>
            <h1 className="dash-welcome">Good Morning, John 👋</h1>
            <p className="dash-date">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <button className="dash-logout-btn" onClick={() => navigate('/')}>
            Logout →
          </button>
        </header>

        {/* Stats */}
        <div className="dash-stats">
          {stats.map(({ icon, label, value }) => (
            <div className="dash-stat-card" key={label}>
              <span className="dash-stat-icon">{icon}</span>
              <div>
                <div className="dash-stat-value">{value}</div>
                <div className="dash-stat-label">{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <h2 className="dash-section-title">Quick Actions</h2>
        <div className="dash-actions">
          {quickActions.map(({ icon, label, desc, path, color }) => (
            <button
              key={label}
              className="dash-action-card"
              style={{ '--action-color': color }}
              onClick={() => navigate(path)}
            >
              <div className="dash-action-icon">{icon}</div>
              <div className="dash-action-label">{label}</div>
              <div className="dash-action-desc">{desc}</div>
            </button>
          ))}
        </div>

        {/* All Appointments */}
        {allBookings.length > 0 ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h2 className="dash-section-title" style={{ marginBottom: 0 }}>My Appointments</h2>
              <button
                className="auth-submit"
                style={{ '--accent': '#3498db', width: 'auto', padding: '9px 20px', fontSize: '13px' }}
                onClick={() => navigate('/disease-selection')}
              >
                + Book Appointment
              </button>
            </div>
            <div className="appt-list">
              {allBookings.map((appt) => {
                const sc = { Upcoming: { bg: 'rgba(52,152,219,0.1)', color: '#3498db' }, Completed: { bg: 'rgba(39,174,96,0.1)', color: '#27ae60' }, Cancelled: { bg: 'rgba(231,76,60,0.1)', color: '#e74c3c' } }[appt.status];
                return (
                  <div key={appt.id} className="appt-card">
                    <div className="appt-card-left">
                      <div className="appt-hospital-icon">🏥</div>
                      <div className="appt-info">
                        <h3>{appt.hospital}</h3>
                        <p>👨‍⚕️ {appt.doctor} · {appt.specialization}</p>
                        <p>💊 {appt.disease}</p>
                      </div>
                    </div>
                    <div className="appt-card-right">
                      <span className="appt-status-badge" style={{ background: sc.bg, color: sc.color }}>{appt.status}</span>
                      <div className="appt-time">🕐 {appt.time}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <div className="dash-empty">
            <div className="dash-empty-icon">📭</div>
            <h3>No appointments yet</h3>
            <p>Click "Book Appointment" to get started</p>
            <button className="auth-submit" style={{ '--accent': '#3498db', marginTop: '16px', width: 'auto', padding: '12px 28px' }} onClick={() => navigate('/disease-selection')}>
              Book Appointment
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default Home;
