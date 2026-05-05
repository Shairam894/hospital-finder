import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminProfile() {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Admin',
    email: 'admin@medifind.com',
    phone: '+91 98000 00001',
    dob: '1990-01-10',
    gender: 'Male',
    role: 'Super Admin',
    address: 'MediFind HQ, Coimbatore - 641001',
  });
  const [form, setForm] = useState({ ...profile });

  const handleSave = () => { setProfile({ ...form }); setEditing(false); };

  const fields = [
    { icon: '✉️', label: 'Email',       key: 'email',   type: 'email' },
    { icon: '📞', label: 'Phone',       key: 'phone',   type: 'tel' },
    { icon: '🎂', label: 'Date of Birth', key: 'dob',   type: 'date' },
    { icon: '⚧️', label: 'Gender',      key: 'gender',  type: 'text' },
    { icon: '🛡️', label: 'Role',        key: 'role',    type: 'text' },
    { icon: '📍', label: 'Address',     key: 'address', type: 'text' },
  ];

  const tabs = [
    { key: 'overview',  icon: '🏠', label: 'Overview' },
    { key: 'hospitals', icon: '🏥', label: 'Hospitals' },
    { key: 'doctors',   icon: '👨⚕️', label: 'Doctors' },
    { key: 'users',     icon: '👥', label: 'Users' },
  ];

  return (
    <div className="dashboard-page">

      {/* Sidebar */}
      <aside className="dash-sidebar">
        <div className="dash-logo">
          <span>🛡️</span>
          <span>MediFind</span>
        </div>

        <nav className="dash-nav">
          {tabs.map(t => (
            <button key={t.key} className="dash-nav-item" onClick={() => navigate('/admin-dashboard')}>
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
        </nav>

        <div className="dash-sidebar-footer">
          <button className="dash-profile-btn active" onClick={() => navigate('/admin-profile')}>
            <div className="dash-avatar" style={{ background: 'linear-gradient(135deg,#8e44ad,#9b59b6)' }}>AD</div>
            <div className="dash-profile-info">
              <span className="dash-profile-name">Admin</span>
              <span className="dash-profile-role">Super Admin</span>
            </div>
            <span className="dash-profile-arrow">⚙️</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="dash-main">
        <header className="dash-topbar">
          <div>
            <h1 className="dash-welcome">Admin Profile</h1>
            <p className="dash-date">Manage your account information</p>
          </div>
          <button className="dash-logout-btn" onClick={() => navigate('/')}>Logout →</button>
        </header>

        <div className="profile-layout">

          {/* Left — Avatar card */}
          <div className="profile-avatar-card">
            <div className="profile-avatar-circle" style={{ background: 'linear-gradient(135deg,#8e44ad,#9b59b6)' }}>AD</div>
            <h2 className="profile-name">{profile.name}</h2>
            <span className="profile-role-badge" style={{ background: 'rgba(142,68,173,0.1)', color: '#8e44ad' }}>
              {profile.role}
            </span>

            <div className="profile-meta">
              <div className="profile-meta-item"><span>✉️</span> {profile.email}</div>
              <div className="profile-meta-item"><span>📞</span> {profile.phone}</div>
              <div className="profile-meta-item"><span>📍</span> {profile.address}</div>
            </div>

            <button
              className="profile-edit-btn"
              style={{ background: 'linear-gradient(135deg,#8e44ad,#9b59b6)' }}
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

          {/* Right — Details */}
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
                          onChange={e => setForm({ ...form, [key]: e.target.value })}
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
              <h3 className="profile-section-title">System Access</h3>
              <div className="hd-slots-grid">
                {['Manage Hospitals', 'Manage Doctors', 'View Users', 'View Reports', 'System Settings'].map(p => (
                  <div key={p} className="hd-slot-chip" style={{ background: 'rgba(142,68,173,0.08)', color: '#8e44ad' }}>
                    ✅ {p}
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

export default AdminProfile;
