import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../api';

function UserLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) return setError('Please enter email and password');
    setLoading(true);
    setError('');
    try {
      const data = await loginUser({ email, password });
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/home');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page" style={{ '--accent': '#3498db' }}>
      <div className="auth-hero">
        <div className="auth-hero-icon">👤</div>
        <h1>MediFind</h1>
        <p>Disease-Based Multi-Hospital Appointment Finder</p>
      </div>

      <div className="auth-wrapper">
        <div className="auth-badge" style={{ background: 'rgba(52,152,219,0.1)', color: '#3498db' }}>
          User Portal
        </div>
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">Sign in to manage your appointments</p>

        {error && <p style={{ color: '#e74c3c', fontSize: '13px', marginBottom: '10px', textAlign: 'center' }}>{error}</p>}

        <form onSubmit={handleLogin} className="auth-form">
          <div className="auth-field">
            <span className="auth-field-icon">✉️</span>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email Address" />
          </div>

          <div className="auth-field">
            <span className="auth-field-icon">🔒</span>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Password"
            />
            <span className="auth-toggle" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? '🙈' : '👁️'}
            </span>
          </div>

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <button className="auth-back" onClick={() => navigate('/')}>← Back to Portal Selection</button>
      </div>
    </div>
  );
}

export default UserLogin;
