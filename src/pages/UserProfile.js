import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function UserProfile() {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'johndoe@email.com',
    phone: '+91 98765 43210',
    dob: '1995-06-15',
    gender: 'Male',
    blood: 'O+',
    address: '12, Anna Nagar, Coimbatore - 641001',
  });
  const [form, setForm] = useState({ ...profile });

  const handleSave = () => {
    setProfile({ ...form });
    setEditing(false);
  };

  const fields = [
    { icon: '✉️', label: 'Email', key: 'email', type: 'email' },
    { icon: '📞', label: 'Phone', key: 'phone', type: 'tel' },
    { icon: '🎂', label: 'Date of Birth', key: 'dob', type: 'date' },
    { icon: '⚧️', label: 'Gender', key: 'gender', type: 'text' },
    { icon: '🩸', label: 'Blood Group', key: 'blood', type: 'text' },
    { icon: '📍', label: 'Address', key: 'address', type: 'text' },
  ];

  const recentAppointments = [
    { hospital: 'City General Hospital', doctor: 'Dr. John Smith', date: 'Dec 10, 2024', status: 'Completed' },
    { hospital: 'Vision Care Center', doctor: 'Dr. Mark Taylor', date: 'Nov 28, 2024', status: 'Completed' },
    { hospital: 'Sunrise Healthcare', doctor: 'Dr. Robert Wilson', date: 'Jan 5, 2025', status: 'Upcoming' },
  ];

  return (
    <div className="dashboard-page">

      {/* Sidebar */}
      <aside className="dash-sidebar">
        <div className="dash-logo">
          <span>🏨</span>
          <span>MediFind</span>
        </div>

        <nav className="dash-nav">
          <button className="dash-nav-item" onClick={() => navigate('/home')}>
            <span>🏠</span> Dashboard
          </button>
          <button className="dash-nav-item" onClick={() => navigate('/disease-selection')}>
            <span>🔍</span> Find Hospital
          </button>
          <button className="dash-nav-item">
            <span>📅</span> Appointments
          </button>
          <button className="dash-nav-item" onClick={() => navigate('/disease-selection')}>
            <span>💊</span> Diseases
          </button>
          <button className="dash-nav-item" onClick={() => navigate('/hospital-list')}>
            <span>🏥</span> Hospitals
          </button>
        </nav>

        <div className="dash-sidebar-footer">
          <button className="dash-profile-btn active" onClick={() => navigate('/user-profile')}>
            <div className="dash-avatar">JD</div>
            <div className="dash-profile-info">
              <span className="dash-profile-name">John Doe</span>
              <span className="dash-profile-role">Patient</span>
            </div>
            <span className="dash-profile-arrow">⚙️</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="dash-main">
        <header className="dash-topbar">
          <div>
            <h1 className="dash-welcome">My Profile</h1>
            <p className="dash-date">Manage your personal information</p>
          </div>
          <button className="dash-logout-btn" onClick={() => navigate('/')}>Logout →</button>
        </header>

        <div className="profile-layout">

          {/* Left — Avatar card */}
          <div className="profile-avatar-card">
            <div className="profile-avatar-circle">JD</div>
            <h2 className="profile-name">{profile.name}</h2>
            <span className="profile-role-badge">Patient</span>

            <div className="profile-meta">
              <div className="profile-meta-item"><span>🩸</span> {profile.blood}</div>
              <div className="profile-meta-item"><span>⚧️</span> {profile.gender}</div>
              <div className="profile-meta-item"><span>🎂</span> {new Date(profile.dob).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
            </div>

            <button
              className="profile-edit-btn"
              onClick={() => editing ? handleSave() : setEditing(true)}
            >
              {editing ? '💾 Save Changes' : '✏️ Edit Profile'}
            </button>
            {editing && (
              <button className="auth-back" onClick={() => { setForm({ ...profile }); setEditing(false); }}>
                Cancel
              </button>
            )}
          </div>

          {/* Right — Details + appointments */}
          <div className="profile-right">

            <div className="profile-details-card">
              <h3 className="profile-section-title">Personal Information</h3>
              <div className="profile-fields">
                {fields.map(({ icon, label, key, type }) => (
                  <div className="profile-field" key={key}>
                    <span className="profile-field-icon">{icon}</span>
                    <div className="profile-field-body">
                      <label>{label}</label>
                      {editing ? (
                        <input
                          type={type}
                          value={form[key]}
                          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                        />
                      ) : (
                        <p>{key === 'dob' ? new Date(profile[key]).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : profile[key]}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="profile-details-card">
              <h3 className="profile-section-title">Recent Appointments</h3>
              <div className="profile-appointments">
                {recentAppointments.map((appt, i) => (
                  <div className="profile-appt-row" key={i}>
                    <div className="profile-appt-icon">🏥</div>
                    <div className="profile-appt-info">
                      <strong>{appt.hospital}</strong>
                      <span>{appt.doctor} · {appt.date}</span>
                    </div>
                    <span className={`profile-appt-status ${appt.status === 'Upcoming' ? 'upcoming' : 'done'}`}>
                      {appt.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

export default UserProfile;
