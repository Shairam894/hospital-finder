import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function HospitalLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (username && password) {
      navigate('/hospital-dashboard');
    } else {
      alert('Please enter username and password');
    }
  };

  return (
    <div>
      <div className="header">
        <h1>Hospital Login</h1>
      </div>

      <div className="container">
        <div className="card">
          <h2>Login to Hospital Panel</h2>
          
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Username:</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
              />
            </div>

            <div className="form-group">
              <label>Password:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </div>

            <div className="nav-buttons">
              <button type="submit" className="btn btn-primary">
                Login
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
                Back
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default HospitalLogin;
