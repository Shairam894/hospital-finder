import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { hospitals } from '../data';

function HospitalList() {
  const navigate = useNavigate();
  const location = useLocation();
  const disease = location.state?.disease || 'Not specified';

  const filteredHospitals = hospitals.filter(hospital => 
    hospital.diseases.includes(disease)
  );

  const handleViewSlots = (hospital) => {
    navigate('/appointment-booking', { 
      state: { 
        hospital: hospital,
        disease: disease 
      } 
    });
  };

  return (
    <div>
      <div className="header">
        <h1>Available Hospitals</h1>
        <p>Selected Condition: {disease}</p>
      </div>

      <div className="container">
        <h2>Choose a Hospital</h2>
        
        {filteredHospitals.length > 0 ? (
          filteredHospitals.map((hospital) => (
            <div key={hospital.id} className="hospital-item">
              <div className="hospital-info">
                <h3>{hospital.name}</h3>
                <p>{hospital.location}</p>
              </div>
              <button 
                className="btn btn-primary" 
                onClick={() => handleViewSlots(hospital)}
              >
                View Slots
              </button>
            </div>
          ))
        ) : (
          <div className="card">
            <p>No hospitals available for {disease}</p>
          </div>
        )}

        <div className="nav-buttons">
          <button className="btn btn-secondary" onClick={() => navigate('/disease-selection')}>
            Back to Disease Selection
          </button>
        </div>
      </div>
    </div>
  );
}

export default HospitalList;
