import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserAppointments } from '../api';

const STATUS_COLORS = {
  Upcoming:  { bg: 'rgba(52,152,219,0.1)',  color: '#3498db' },
  Completed: { bg: 'rgba(39,174,96,0.1)',   color: '#27ae60' },
  Cancelled: { bg: 'rgba(231,76,60,0.1)',   color: '#e74c3c' },
};

function MyAppointments() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [allBookings, setAllBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const filters = ['All', 'Upcoming', 'Completed', 'Cancelled'];

  useEffect(() => {
    const fetchAppointments = async () => {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (!user.id) { setLoading(false); return; }
      try {
        const data = await getUserAppointments(user.id);
        setAllBookings(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  const displayed = filter === 'All'
    ? allBookings
    : allBookings.filter(b => b.status === filter);

  return (
    <div className="dashboard-page">

      <aside className="dash-sidebar">
        <div className="dash-logo"><span>🏨</span><span>MediFind</span></div>
        <nav className="dash-nav">
          <button className="dash-nav-item" onClick={() => navigate('/home')}><span>🏠</span> Dashboard</button>
          <button className="dash-nav-item" onClick={() => navigate('/hospital-list')}><span>🔍</span> Find Hospital</button>
          <button className="dash-nav-item active"><span>📅</span> Appointments</button>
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
            <h1 className="dash-welcome">My Appointments</h1>
            <p className="dash-date">{allBookings.length} total booking{allBookings.length !== 1 ? 's' : ''}</p>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            {allBookings.length > 0 && (
              <button
                className="auth-submit"
                style={{ '--accent': '#3498db', width: 'auto', padding: '10px 22px', fontSize: '13px' }}
                onClick={() => navigate('/disease-selection')}
              >
                + Book Appointment
              </button>
            )}
            <button className="dash-logout-btn" onClick={() => navigate('/')}>Logout →</button>
          </div>
        </header>

        {/* Filter tabs */}
        <div className="appt-filters">
          {filters.map(f => (
            <button
              key={f}
              className={`appt-filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
              <span className="appt-filter-count">
                {f === 'All' ? allBookings.length : allBookings.filter(b => b.status === f).length}
              </span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="dash-empty"><div className="dash-empty-icon">⏳</div><h3>Loading appointments...</h3></div>
        ) : displayed.length > 0 ? (
          <div className="appt-list">
            {displayed.map((appt) => {
              const sc = STATUS_COLORS[appt.status] || STATUS_COLORS['Upcoming'];
              return (
                <div key={appt.id} className="appt-card">
                  <div className="appt-card-left">
                    <div className="appt-hospital-icon">🏥</div>
                    <div className="appt-info">
                      <h3>{appt.hospital}</h3>
                      <p>👨⚕️ {appt.doctor} · {appt.specialization}</p>
                      <p>💊 {appt.disease}</p>
                    </div>
                  </div>
                  <div className="appt-card-right">
                    <span className="appt-status-badge" style={{ background: sc.bg, color: sc.color }}>
                      {appt.status}
                    </span>
                    <div className="appt-time">🕐 {appt.time}</div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="dash-empty">
            <div className="dash-empty-icon">📭</div>
            <h3>{filter === 'All' ? 'No appointments yet' : `No ${filter} appointments`}</h3>
            <p>Book a hospital visit to see your appointments here</p>
            <button
              className="auth-submit"
              style={{ '--accent': '#3498db', marginTop: '16px', width: 'auto', padding: '12px 28px' }}
              onClick={() => navigate('/disease-selection')}
            >
              Book Appointment
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default MyAppointments;
