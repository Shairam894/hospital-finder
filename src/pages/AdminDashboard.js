import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHospitals, getDoctors, getUsers, getAppointments, addHospital } from '../api';

const STATUS_COLOR = {
  Active:   { bg: 'rgba(39,174,96,0.1)',  color: '#27ae60' },
  Inactive: { bg: 'rgba(231,76,60,0.1)', color: '#e74c3c' },
};

function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [hospitals, setHospitals] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [users, setUsers] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selectedHospital, setSelectedHospital] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [hospitalForm, setHospitalForm] = useState({ name: '', location: '', email: '', phone: '', type: '', beds: '' });

  const tabs = [
    { key: 'overview',  icon: '🏠', label: 'Overview' },
    { key: 'hospitals', icon: '🏥', label: 'Hospitals' },
    { key: 'doctors',   icon: '👨⚕️', label: 'Doctors' },
    { key: 'users',     icon: '👥', label: 'Users' },
  ];

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [h, d, u, a] = await Promise.all([
          getHospitals(), getDoctors(), getUsers(), getAppointments()
        ]);
        setHospitals(h);
        setDoctors(d);
        setUsers(u);
        setAppointments(a);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const handleAddHospital = async () => {
    if (!hospitalForm.name || !hospitalForm.location) return alert('Name and location are required');
    try {
      const newH = await addHospital(hospitalForm);
      setHospitals(prev => [...prev, { ...newH, diseases: [] }]);
      setHospitalForm({ name: '', location: '', email: '', phone: '', type: '', beds: '' });
      alert('Hospital added successfully!');
    } catch (err) {
      alert('Failed to add hospital: ' + err.message);
    }
  };

  const getDoctorCount = (id) => doctors.filter(d => d.hospital_id === id).length;

  const filteredHospitals = hospitals.filter(h =>
    h.name.toLowerCase().includes(search.toLowerCase()) ||
    h.location.toLowerCase().includes(search.toLowerCase())
  );

  const filteredDoctors = doctors.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.specialization.toLowerCase().includes(search.toLowerCase())
  );

  const stats = [
    { icon: '🏥', label: 'Total Hospitals',  value: hospitals.length,    color: '#3498db' },
    { icon: '👨⚕️', label: 'Total Doctors',  value: doctors.length,      color: '#27ae60' },
    { icon: '👥', label: 'Total Users',       value: users.length,        color: '#8e44ad' },
    { icon: '📅', label: 'Appointments',      value: appointments.length, color: '#e67e22' },
  ];

  if (loading) return (
    <div className="dashboard-page">
      <main className="dash-main" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="dash-empty"><div className="dash-empty-icon">⏳</div><h3>Loading dashboard...</h3></div>
      </main>
    </div>
  );

  return (
    <div className="dashboard-page">

      <aside className="dash-sidebar">
        <div className="dash-logo"><span>🛡️</span><span>MediFind</span></div>
        <nav className="dash-nav">
          {tabs.map(t => (
            <button key={t.key} className={`dash-nav-item ${activeTab === t.key ? 'active' : ''}`}
              onClick={() => { setActiveTab(t.key); setSearch(''); }}>
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
        </nav>
        <div className="dash-sidebar-footer">
          <button className="dash-profile-btn" onClick={() => navigate('/admin-profile')}>
            <div className="dash-avatar" style={{ background: 'linear-gradient(135deg,#8e44ad,#9b59b6)' }}>AD</div>
            <div className="dash-profile-info">
              <span className="dash-profile-name">Admin</span>
              <span className="dash-profile-role">Super Admin</span>
            </div>
            <span className="dash-profile-arrow">⚙️</span>
          </button>
        </div>
      </aside>

      <main className="dash-main">
        <header className="dash-topbar">
          <div>
            <h1 className="dash-welcome">{tabs.find(t => t.key === activeTab)?.icon} {tabs.find(t => t.key === activeTab)?.label}</h1>
            <p className="dash-date">Admin Control Panel · MediFind System</p>
          </div>
          <button className="dash-logout-btn" onClick={() => navigate('/')}>Logout →</button>
        </header>

        {/* ── Overview ── */}
        {activeTab === 'overview' && (
          <>
            <div className="dash-stats" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
              {stats.map(({ icon, label, value, color }) => (
                <div className="dash-stat-card" key={label} style={{ borderTop: `3px solid ${color}` }}>
                  <span className="dash-stat-icon">{icon}</span>
                  <div>
                    <div className="dash-stat-value" style={{ color }}>{value}</div>
                    <div className="dash-stat-label">{label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="hd-panel-grid">
              <div className="hd-panel">
                <h3 className="hd-panel-title">🏥 Hospitals</h3>
                <div className="hd-doctor-list">
                  {hospitals.map(h => (
                    <div key={h.id} className="hd-doctor-row">
                      <div className="hd-doctor-avatar" style={{ background: 'linear-gradient(135deg,#3498db,#2980b9)' }}>{h.name[0]}</div>
                      <div className="hd-doctor-info">
                        <strong>{h.name}</strong>
                        <span>📍 {h.location} · {getDoctorCount(h.id)} doctors</span>
                      </div>
                      <span className="hd-badge" style={STATUS_COLOR['Active']}>Active</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hd-panel">
                <h3 className="hd-panel-title">📅 Recent Appointments</h3>
                <div className="hd-doctor-list">
                  {appointments.slice(0, 5).map(a => (
                    <div key={a.id} className="hd-doctor-row">
                      <div className="hd-doctor-avatar" style={{ background: 'linear-gradient(135deg,#e67e22,#f39c12)' }}>
                        {a.patient?.[0] || 'P'}
                      </div>
                      <div className="hd-doctor-info">
                        <strong>{a.patient}</strong>
                        <span>{a.hospital} · {a.time}</span>
                      </div>
                      <span className="hd-badge" style={STATUS_COLOR['Active']}>{a.status}</span>
                    </div>
                  ))}
                  {appointments.length === 0 && <p style={{ color: '#95a5a6', fontSize: '13px' }}>No appointments yet</p>}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ── Hospitals ── */}
        {activeTab === 'hospitals' && (
          <>
            <div className="hd-panel-grid">
              <div className="hd-panel">
                <h3 className="hd-panel-title">Add New Hospital</h3>
                <div className="auth-form">
                  {[
                    { icon: '🏥', key: 'name',     placeholder: 'Hospital Name' },
                    { icon: '📍', key: 'location',  placeholder: 'Location' },
                    { icon: '✉️', key: 'email',     placeholder: 'Email' },
                    { icon: '📞', key: 'phone',     placeholder: 'Phone' },
                    { icon: '🏷️', key: 'type',      placeholder: 'Type (e.g. General)' },
                    { icon: '🛏️', key: 'beds',      placeholder: 'Total Beds' },
                  ].map(f => (
                    <div key={f.key} className="auth-field">
                      <span className="auth-field-icon">{f.icon}</span>
                      <input type="text" value={hospitalForm[f.key]}
                        onChange={e => setHospitalForm({ ...hospitalForm, [f.key]: e.target.value })}
                        placeholder={f.placeholder} />
                    </div>
                  ))}
                  <button className="auth-submit" style={{ '--accent': '#3498db' }} onClick={handleAddHospital}>
                    + Add Hospital
                  </button>
                </div>
              </div>

              <div className="hd-panel">
                <h3 className="hd-panel-title">Doctors by Hospital</h3>
                <div className="auth-field" style={{ marginBottom: '14px' }}>
                  <span className="auth-field-icon">🏥</span>
                  <select value={selectedHospital} onChange={e => setSelectedHospital(e.target.value)}
                    style={{ flex: 1, border: 'none', background: 'transparent', fontSize: '14px', outline: 'none', padding: '13px 0' }}>
                    <option value="">Select Hospital</option>
                    {hospitals.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
                  </select>
                </div>
                {selectedHospital && (
                  <div className="hd-doctor-list">
                    {doctors.filter(d => d.hospital_id === parseInt(selectedHospital)).map(d => (
                      <div key={d.id} className="hd-doctor-row">
                        <div className="hd-doctor-avatar">{d.name.split(' ')[1]?.[0] || d.name[0]}</div>
                        <div className="hd-doctor-info">
                          <strong>{d.name}</strong>
                          <span>{d.specialization}</span>
                        </div>
                      </div>
                    ))}
                    {doctors.filter(d => d.hospital_id === parseInt(selectedHospital)).length === 0 &&
                      <p style={{ color: '#95a5a6', fontSize: '13px' }}>No doctors found</p>}
                  </div>
                )}
              </div>
            </div>

            <h2 className="dash-section-title">All Hospitals</h2>
            <div className="hl-search-bar" style={{ marginBottom: '16px' }}>
              <span>🔍</span>
              <input type="text" placeholder="Search hospitals..." value={search} onChange={e => setSearch(e.target.value)} />
              {search && <span className="hl-clear" onClick={() => setSearch('')}>✕</span>}
            </div>
            <div className="hd-table-card">
              <table className="hd-table">
                <thead>
                  <tr><th>#</th><th>Hospital</th><th>Location</th><th>Type</th><th>Beds</th><th>Doctors</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {filteredHospitals.map((h, i) => (
                    <tr key={h.id}>
                      <td style={{ color: '#95a5a6' }}>{i + 1}</td>
                      <td><strong>{h.name}</strong></td>
                      <td>📍 {h.location}</td>
                      <td>{h.type || '—'}</td>
                      <td>{h.beds || '—'}</td>
                      <td>👨⚕️ {getDoctorCount(h.id)}</td>
                      <td><span className="hd-badge" style={STATUS_COLOR['Active']}>Active</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ── Doctors ── */}
        {activeTab === 'doctors' && (
          <>
            <div className="hl-search-bar" style={{ marginBottom: '16px' }}>
              <span>🔍</span>
              <input type="text" placeholder="Search doctors..." value={search} onChange={e => setSearch(e.target.value)} />
              {search && <span className="hl-clear" onClick={() => setSearch('')}>✕</span>}
            </div>
            <div className="hd-table-card">
              <table className="hd-table">
                <thead>
                  <tr><th>#</th><th>Doctor</th><th>Specialization</th><th>Hospital</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {filteredDoctors.map((d, i) => (
                    <tr key={d.id}>
                      <td style={{ color: '#95a5a6' }}>{i + 1}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div className="hd-doctor-avatar" style={{ width: 32, height: 32, fontSize: 13 }}>
                            {d.name.split(' ')[1]?.[0] || d.name[0]}
                          </div>
                          <strong>{d.name}</strong>
                        </div>
                      </td>
                      <td>{d.specialization}</td>
                      <td>{d.hospital_name}</td>
                      <td><span className="hd-badge" style={STATUS_COLOR['Active']}>Active</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ── Users ── */}
        {activeTab === 'users' && (
          <>
            <div className="hd-table-card">
              <table className="hd-table">
                <thead>
                  <tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <tr key={u.id}>
                      <td style={{ color: '#95a5a6' }}>{i + 1}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div className="hd-doctor-avatar" style={{ width: 32, height: 32, fontSize: 13, background: 'linear-gradient(135deg,#3498db,#8e44ad)' }}>
                            {u.name[0]}
                          </div>
                          <strong>{u.name}</strong>
                        </div>
                      </td>
                      <td>{u.email}</td>
                      <td>{u.phone || '—'}</td>
                      <td>{new Date(u.created_at).toLocaleDateString()}</td>
                      <td><span className="hd-badge" style={STATUS_COLOR['Active']}>Active</span></td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr><td colSpan="6" style={{ textAlign: 'center', color: '#95a5a6', padding: '20px' }}>No users found</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

      </main>
    </div>
  );
}

export default AdminDashboard;
