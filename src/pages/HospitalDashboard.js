import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDoctorsByHospital, getSlotsByDoctor, getAppointments, addDoctor, addSlot } from '../api';

const STATUS_COLOR = {
  Available: { bg: 'rgba(39,174,96,0.1)',  color: '#27ae60' },
  Busy:      { bg: 'rgba(231,76,60,0.1)',  color: '#e74c3c' },
  Confirmed: { bg: 'rgba(39,174,96,0.1)',  color: '#27ae60' },
  Upcoming:  { bg: 'rgba(52,152,219,0.1)', color: '#3498db' },
  Pending:   { bg: 'rgba(230,126,34,0.1)', color: '#e67e22' },
  Cancelled: { bg: 'rgba(231,76,60,0.1)',  color: '#e74c3c' },
};

// Get hospital from localStorage
const getHospital = () => JSON.parse(localStorage.getItem('hospital') || '{"id":1,"name":"City General Hospital"}');

function HospitalDashboard() {
  const navigate = useNavigate();
  const hospital = getHospital();
  const HOSPITAL_ID = hospital.id;
  const [activeTab, setActiveTab] = useState('overview');
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [doctorName, setDoctorName] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [slotDoctor, setSlotDoctor] = useState('');
  const [slotTime, setSlotTime] = useState('');

  const tabs = [
    { key: 'overview', icon: '🏠', label: 'Overview' },
    { key: 'doctors',  icon: '👨⚕️', label: 'Doctors' },
    { key: 'bookings', icon: '📋', label: 'Bookings' },
    { key: 'slots',    icon: '⏰', label: 'Time Slots' },
  ];

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [docs, appts] = await Promise.all([
          getDoctorsByHospital(HOSPITAL_ID),
          getAppointments(),
        ]);
        setDoctors(docs);
        // Filter appointments for this hospital
        setAppointments(appts.filter(a => a.hospital_id === HOSPITAL_ID));

        // Load all slots for all doctors
        const allSlots = [];
        await Promise.all(docs.map(async (doc) => {
          const s = await getSlotsByDoctor(doc.id);
          s.forEach(slot => allSlots.push({ ...slot, doctorName: doc.name }));
        }));
        setSlots(allSlots);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAddDoctor = async () => {
    if (!doctorName || !specialization) return alert('Please fill all fields');
    try {
      const newDoc = await addDoctor({ hospital_id: HOSPITAL_ID, name: doctorName, specialization });
      setDoctors(prev => [...prev, newDoc]);
      setDoctorName('');
      setSpecialization('');
      alert('Doctor added successfully!');
    } catch (err) {
      alert('Failed: ' + err.message);
    }
  };

  const handleAddSlot = async () => {
    if (!slotDoctor || !slotTime) return alert('Please select doctor and enter time');
    try {
      const newSlot = await addSlot(slotDoctor, { time: slotTime });
      const doc = doctors.find(d => d.id === parseInt(slotDoctor));
      setSlots(prev => [...prev, { ...newSlot, doctorName: doc?.name }]);
      setSlotDoctor('');
      setSlotTime('');
      alert('Slot added successfully!');
    } catch (err) {
      alert('Failed: ' + err.message);
    }
  };

  const stats = [
    { icon: '👨⚕️', label: 'Total Doctors',   value: doctors.length,                                        color: '#3498db' },
    { icon: '📅',   label: 'Total Bookings',   value: appointments.length,                                   color: '#27ae60' },
    { icon: '⏳',   label: 'Upcoming',          value: appointments.filter(a => a.status === 'Upcoming').length, color: '#8e44ad' },
    { icon: '🕐',   label: 'Total Slots',       value: slots.length,                                          color: '#e67e22' },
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
        <div className="dash-logo"><span>🏥</span><span>MediFind</span></div>
        <nav className="dash-nav">
          {tabs.map(t => (
            <button key={t.key} className={`dash-nav-item ${activeTab === t.key ? 'active' : ''}`}
              onClick={() => setActiveTab(t.key)}>
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
        </nav>
        <div className="dash-sidebar-footer">
          <button className="dash-profile-btn" onClick={() => navigate('/hospital-profile')}>
            <div className="dash-avatar" style={{ background: 'linear-gradient(135deg,#27ae60,#2ecc71)' }}>{hospital.name?.[0] || 'H'}</div>
            <div className="dash-profile-info">
              <span className="dash-profile-name">{hospital.name?.split(' ')[0] || 'Hospital'}</span>
              <span className="dash-profile-role">Hospital Admin</span>
            </div>
            <span className="dash-profile-arrow">⚙️</span>
          </button>
        </div>
      </aside>

      <main className="dash-main">
        <header className="dash-topbar">
          <div>
            <h1 className="dash-welcome">{tabs.find(t => t.key === activeTab)?.icon} {tabs.find(t => t.key === activeTab)?.label}</h1>
            <p className="dash-date">{hospital.name} · Coimbatore</p>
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

            <h2 className="dash-section-title">Recent Bookings</h2>
            <div className="hd-table-card">
              <table className="hd-table">
                <thead>
                  <tr><th>Patient</th><th>Doctor</th><th>Disease</th><th>Time</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {appointments.slice(0, 5).map(b => (
                    <tr key={b.id}>
                      <td><strong>{b.patient || '—'}</strong></td>
                      <td>{b.doctor || '—'}</td>
                      <td>{b.disease}</td>
                      <td>🕐 {b.time}</td>
                      <td><span className="hd-badge" style={STATUS_COLOR[b.status] || STATUS_COLOR['Upcoming']}>{b.status}</span></td>
                    </tr>
                  ))}
                  {appointments.length === 0 && (
                    <tr><td colSpan="5" style={{ textAlign: 'center', color: '#95a5a6', padding: '20px' }}>No bookings yet</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ── Doctors ── */}
        {activeTab === 'doctors' && (
          <div className="hd-panel-grid">
            <div className="hd-panel">
              <h3 className="hd-panel-title">Doctor List</h3>
              <div className="hd-doctor-list">
                {doctors.map(d => (
                  <div key={d.id} className="hd-doctor-row">
                    <div className="hd-doctor-avatar">{d.name.split(' ')[1]?.[0] || d.name[0]}</div>
                    <div className="hd-doctor-info">
                      <strong>{d.name}</strong>
                      <span>{d.specialization} · {slots.filter(s => s.doctor_id === d.id).length} slots</span>
                    </div>
                    <span className="hd-badge" style={STATUS_COLOR[d.status] || STATUS_COLOR['Available']}>{d.status}</span>
                  </div>
                ))}
                {doctors.length === 0 && <p style={{ color: '#95a5a6', fontSize: '13px' }}>No doctors found</p>}
              </div>
            </div>

            <div className="hd-panel">
              <h3 className="hd-panel-title">Add New Doctor</h3>
              <div className="auth-form">
                <div className="auth-field">
                  <span className="auth-field-icon">👨⚕️</span>
                  <input type="text" value={doctorName} onChange={e => setDoctorName(e.target.value)} placeholder="Doctor Name" />
                </div>
                <div className="auth-field">
                  <span className="auth-field-icon">🩺</span>
                  <input type="text" value={specialization} onChange={e => setSpecialization(e.target.value)} placeholder="Specialization" />
                </div>
                <button className="auth-submit" style={{ '--accent': '#27ae60' }} onClick={handleAddDoctor}>
                  + Add Doctor
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Bookings ── */}
        {activeTab === 'bookings' && (
          <div className="hd-table-card">
            <table className="hd-table">
              <thead>
                <tr><th>#</th><th>Patient</th><th>Doctor</th><th>Disease</th><th>Time</th><th>Status</th></tr>
              </thead>
              <tbody>
                {appointments.map((b, i) => (
                  <tr key={b.id}>
                    <td style={{ color: '#95a5a6' }}>{i + 1}</td>
                    <td><strong>{b.patient}</strong></td>
                    <td>{b.doctor}</td>
                    <td>{b.disease}</td>
                    <td>🕐 {b.time}</td>
                    <td><span className="hd-badge" style={STATUS_COLOR[b.status] || STATUS_COLOR['Upcoming']}>{b.status}</span></td>
                  </tr>
                ))}
                {appointments.length === 0 && (
                  <tr><td colSpan="6" style={{ textAlign: 'center', color: '#95a5a6', padding: '20px' }}>No bookings yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* ── Time Slots ── */}
        {activeTab === 'slots' && (
          <div className="hd-panel-grid">
            <div className="hd-panel">
              <h3 className="hd-panel-title">Add Time Slot</h3>
              <div className="auth-form">
                <div className="auth-field">
                  <span className="auth-field-icon">👨⚕️</span>
                  <select value={slotDoctor} onChange={e => setSlotDoctor(e.target.value)}
                    style={{ flex: 1, border: 'none', background: 'transparent', fontSize: '14px', outline: 'none', padding: '13px 0' }}>
                    <option value="">Select Doctor</option>
                    {doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
                <div className="auth-field">
                  <span className="auth-field-icon">🕐</span>
                  <input type="text" value={slotTime} onChange={e => setSlotTime(e.target.value)} placeholder="e.g. 09:00 AM" />
                </div>
                <button className="auth-submit" style={{ '--accent': '#8e44ad' }} onClick={handleAddSlot}>
                  + Add Slot
                </button>
              </div>
            </div>

            <div className="hd-panel">
              <h3 className="hd-panel-title">Current Slots</h3>
              <div className="hd-slots-grid">
                {slots.map(s => (
                  <div key={s.id} className="hd-slot-chip"
                    style={{ background: s.available ? 'rgba(52,152,219,0.08)' : 'rgba(231,76,60,0.08)', color: s.available ? '#3498db' : '#e74c3c' }}>
                    🕐 {s.time}
                    <span style={{ fontSize: '10px', marginLeft: '4px' }}>({s.doctorName?.split(' ')[1]})</span>
                  </div>
                ))}
                {slots.length === 0 && <p style={{ color: '#95a5a6', fontSize: '13px' }}>No slots found</p>}
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default HospitalDashboard;
