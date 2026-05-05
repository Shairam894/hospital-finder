import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function HospitalProfile() {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'City General Hospital',
    email: 'citygeneral@medifind.com',
    phone: '+91 422 000 0001',
    established: '2005-03-15',
    type: 'Multi-Specialty',
    beds: '200',
    address: 'Cross Cut Road, Coimbatore - 641001',
  });
  const [form, setForm] = useState({ ...profile });

  const handleSave = () => { setProfile({ ...form }); setEditing(false); };

  const fields = [
    { icon: '✉️', label: 'Email',         key: 'email',       type: 'email' },
    { icon: '📞', label: 'Phone',         key: 'phone',       type: 'tel' },
    { icon: '📅', label: 'Established',   key: 'established', type: 'date' },
    { icon: '🏥', label: 'Hospital Type', key: 'type',        type: 'text' },
    { icon: '🛏️', label: 'Total Beds',    key: 'beds',        type: 'number' },
    { icon: '📍', label: 'Address',       key: 'address',     type: 'text' },
  ];

  const tabs = [
    { key: 'overview', icon: '🏠', label: 'Overview' },
    { key: 'doctors',  icon: '👨⚕️', label: 'Doctors' },
    { key: 'bookings', icon: '📋', label: 'Bookings' },
    { key: 'slots',    icon: '⏰', label: 'Time Slots' },
  ];

  const mockDoctors = [
    { id: 1, name: 'Dr. John Smith',    spec: 'General Physician', status: 'Available' },
    { id: 2, name: 'Dr. Sarah Johnson', spec: 'ENT Specialist',    status: 'Busy' },
    { id: 3, name: 'Dr. Emily Davis',   spec: 'Ophthalmologist',   status: 'Available' },
  ];

  const STATUS_COLOR = {
    Available: { bg: 'rgba(39,174,96,0.1)',  color: '#27ae60' },
    Busy:      { bg: 'rgba(231,76,60,0.1)', color: '#e74c3c' },
  };

  return (
    <div className="dashboard-page">

      {/* Sidebar */}
      <aside className="dash-sidebar">
        <div className="dash-logo">
          <span>🏥</span>
          <span>MediFind</span>
        </div>

        <nav className="dash-nav">
          {tabs.map(t => (
            <button key={t.key} className="dash-nav-item" onClick={() => navigate('/hospital-dashboard')}>
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
        </nav>

        <div className="dash-sidebar-footer">
          <button className="dash-profile-btn active" onClick={() => navigate('/hospital-profile')}>
            <div className="dash-avatar" style={{ background: 'linear-gradient(135deg,#27ae60,#2ecc71)' }}>CG</div>
            <div className="dash-profile-info">
              <span className="dash-profile-name">City General</span>
              <span className="dash-profile-role">Hospital Admin</span>
            </div>
            <span className="dash-profile-arrow">⚙️</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="dash-main">
        <header className="dash-topbar">
          <div>
            <h1 className="dash-welcome">Hospital Profile</h1>
            <p className="dash-date">Manage your hospital information</p>
          </div>
          <button className="dash-logout-btn" onClick={() => navigate('/')}>Logout →</button>
        </header>

        <div className="profile-layout">

          {/* Left — Avatar card */}
          <div className="profile-avatar-card">
            <div className="profile-avatar-circle" style={{ background: 'linear-gradient(135deg,#27ae60,#2ecc71)', fontSize: '22px' }}>CG</div>
            <h2 className="profile-name">{profile.name}</h2>
            <span className="profile-role-badge" style={{ background: 'rgba(39,174,96,0.1)', color: '#27ae60' }}>
              {profile.type}
            </span>

            <div className="profile-meta">
              <div className="profile-meta-item"><span>🛏️</span> {profile.beds} Beds</div>
              <div className="profile-meta-item"><span>📞</span> {profile.phone}</div>
              <div className="profile-meta-item"><span>📍</span> {profile.address}</div>
            </div>

            <button
              className="profile-edit-btn"
              style={{ background: 'linear-gradient(135deg,#27ae60,#2ecc71)' }}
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

          {/* Right */}
          <div className="profile-right">

            <div className="profile-details-card">
              <h3 className="profile-section-title">Hospital Information</h3>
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
                          onChange={e => setForm({ ...form, [key]: e.target.value })}
                        />
                      ) : (
                        <p>{key === 'established' ? new Date(profile[key]).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : profile[key]}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="profile-details-card">
              <h3 className="profile-section-title">Our Doctors</h3>
              <div className="hd-doctor-list">
                {mockDoctors.map(d => (
                  <div key={d.id} className="hd-doctor-row">
                    <div className="hd-doctor-avatar">{d.name.split(' ')[1][0]}</div>
                    <div className="hd-doctor-info">
                      <strong>{d.name}</strong>
                      <span>{d.spec}</span>
                    </div>
                    <span className="hd-badge" style={STATUS_COLOR[d.status]}>{d.status}</span>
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

export default HospitalProfile;
