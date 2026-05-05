import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getHospitals, getHospitalsByDisease } from '../api';

function HospitalList() {
  const navigate = useNavigate();
  const location = useLocation();
  const diseaseFilter = location.state?.disease || null;
  const [hospitals, setHospitals] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const data = diseaseFilter
          ? await getHospitalsByDisease(diseaseFilter)
          : await getHospitals();
        // getHospitalsByDisease returns flat rows, add diseases array
        if (diseaseFilter) {
          setHospitals(data.map(h => ({ ...h, diseases: [diseaseFilter] })));
        } else {
          setHospitals(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [diseaseFilter]);

  const filtered = hospitals.filter(h =>
    h.name.toLowerCase().includes(search.toLowerCase()) ||
    h.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-page">
      <aside className="dash-sidebar">
        <div className="dash-logo"><span>🏨</span><span>MediFind</span></div>
        <nav className="dash-nav">
          <button className="dash-nav-item" onClick={() => navigate('/home')}><span>🏠</span> Dashboard</button>
          <button className="dash-nav-item active"><span>🔍</span> Find Hospital</button>
          <button className="dash-nav-item" onClick={() => navigate('/my-appointments')}><span>📅</span> Appointments</button>
          <button className="dash-nav-item" onClick={() => navigate('/disease-selection')}><span>💊</span> Diseases</button>
          <button className="dash-nav-item active"><span>🏥</span> Hospitals</button>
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
            <h1 className="dash-welcome">{diseaseFilter ? `Hospitals for ${diseaseFilter}` : 'All Hospitals'}</h1>
            <p className="dash-date">{filtered.length} hospital{filtered.length !== 1 ? 's' : ''} available in Coimbatore</p>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            {diseaseFilter && (
              <button className="hl-clear-filter" onClick={() => navigate('/hospital-list')}>✕ Clear Filter</button>
            )}
            <button className="dash-logout-btn" onClick={() => navigate('/')}>Logout →</button>
          </div>
        </header>

        <div className="hl-search-bar">
          <span>🔍</span>
          <input type="text" placeholder="Search by hospital name or location..." value={search} onChange={e => setSearch(e.target.value)} />
          {search && <span className="hl-clear" onClick={() => setSearch('')}>✕</span>}
        </div>

        {loading ? (
          <div className="dash-empty"><div className="dash-empty-icon">⏳</div><h3>Loading hospitals...</h3></div>
        ) : filtered.length > 0 ? (
          <div className="hl-grid">
            {filtered.map(hospital => (
              <div key={hospital.id} className="hl-card">
                <div className="hl-card-header">
                  <div className="hl-icon">🏥</div>
                  <div className="hl-card-meta">
                    <h3>{hospital.name}</h3>
                    <p>📍 {hospital.location}</p>
                  </div>
                </div>
                <div className="hl-tags">
                  {(hospital.diseases || []).map(d => <span key={d} className="hl-tag">{d}</span>)}
                </div>
                <div className="hl-card-stats">
                  <div className="hl-card-stat"><span>💊</span><span>{(hospital.diseases || []).length} Specialties</span></div>
                </div>
                <button className="hl-book-btn"
                  onClick={() => navigate('/appointment-booking', { state: { hospital, disease: (hospital.diseases || [])[0] } })}>
                  Book Appointment →
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="dash-empty">
            <div className="dash-empty-icon">🏥</div>
            <h3>No hospitals found</h3>
            <p>Try a different search term</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default HospitalList;
