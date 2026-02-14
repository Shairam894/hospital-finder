import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { diseases } from '../data';

function DiseaseSelection() {
  const navigate = useNavigate();
  const [selectedDisease, setSelectedDisease] = useState('');

  const handleContinue = () => {
    if (selectedDisease) {
      navigate('/hospital-list', { state: { disease: selectedDisease } });
    } else {
      alert('Please select a disease');
    }
  };

  return (
    <div>
      <div className="header">
        <h1>Select Your Health Condition</h1>
      </div>

      <div className="container">
        <div className="card">
          <h2>What are you experiencing?</h2>
          
          <div className="form-group">
            <label>Select Disease:</label>
            <select 
              value={selectedDisease} 
              onChange={(e) => setSelectedDisease(e.target.value)}
            >
              <option value="">-- Choose a disease --</option>
              {diseases.map((disease, index) => (
                <option key={index} value={disease}>
                  {disease}
                </option>
              ))}
            </select>
          </div>

          <div className="nav-buttons">
            <button className="btn btn-primary" onClick={handleContinue}>
              Continue to Hospital List
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/home')}>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DiseaseSelection;
