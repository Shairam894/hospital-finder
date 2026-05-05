import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      navigate('/admin-dashboard');
    } else {
      alert('Please enter username and password');
    }
  };

  return (
    <div className="auth-page" style={{ '--accent': '#8e44ad' }}>
      <div className="auth-hero">
        <div className="auth-hero-icon">🛡️</div>
        <h1>MediFind</h1>
        <p>Disease-Based Multi-Hospital Appointment Finder</p>
      </div>

      <div className="auth-wrapper">
        <div className="auth-badge" style={{ background: 'rgba(142,68,173,0.1)', color: '#8e44ad' }}>
          Admin Portal
        </div>
        <h2 className="auth-title">Admin Access</h2>
        <p className="auth-subtitle">Sign in to manage the system</p>

        <form onSubmit={handleLogin} className="auth-form">
          <div className="auth-field">
            <span className="auth-field-icon">👤</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Admin Username"
            />
          </div>

          <div className="auth-field">
            <span className="auth-field-icon">🔒</span>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
            />
            <span className="auth-toggle" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? '🙈' : '👁️'}
            </span>
          </div>

          <button type="submit" className="auth-submit">Sign In</button>
        </form>

        <button className="auth-back" onClick={() => navigate('/')}>← Back to Portal Selection</button>
      </div>
    </div>
  );
}

export default AdminLogin;
