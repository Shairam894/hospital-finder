import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../api';

const roleConfig = {
  user:     { icon: '👤', color: '#3498db', path: '/user-login' },
  admin:    { icon: '🛡️', color: '#8e44ad', path: '/admin-login' },
  hospital: { icon: '🏥', color: '#27ae60', path: '/hospital-login' },
};

function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    userType: '', name: '', email: '', phone: '', password: '', confirmPassword: '',
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (!formData.userType) return setError('Please select a role');
    if (formData.password !== formData.confirmPassword) return setError('Passwords do not match');
    if (!formData.name || !formData.email || !formData.phone || !formData.password)
      return setError('Please fill all fields');

    setLoading(true);
    try {
      await registerUser({ name: formData.name, email: formData.email, phone: formData.phone, password: formData.password });
      alert('Registration Successful! Please login.');
      navigate(roleConfig[formData.userType].path);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const accent = formData.userType ? roleConfig[formData.userType].color : '#3498db';

  return (
    <div className="auth-page" style={{ '--accent': accent }}>
      <div className="auth-hero">
        <div className="auth-hero-icon">📋</div>
        <h1>MediFind</h1>
        <p>Disease-Based Multi-Hospital Appointment Finder</p>
      </div>

      <div className="auth-wrapper auth-wrapper--wide">
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Fill in your details to get started</p>

        <div className="register-roles">
          {Object.entries(roleConfig).map(([key, { icon, color }]) => (
            <button key={key} type="button"
              className={`register-role-btn ${formData.userType === key ? 'active' : ''}`}
              style={{ '--role-color': color }}
              onClick={() => setFormData({ ...formData, userType: key })}
            >
              <span>{icon}</span>
              <span>{key.charAt(0).toUpperCase() + key.slice(1)}</span>
            </button>
          ))}
        </div>

        {error && <p style={{ color: '#e74c3c', fontSize: '13px', marginBottom: '10px', textAlign: 'center' }}>{error}</p>}

        <form onSubmit={handleRegister} className="auth-form">
          <div className="auth-field">
            <span className="auth-field-icon">👤</span>
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" />
          </div>
          <div className="auth-field">
            <span className="auth-field-icon">✉️</span>
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" />
          </div>
          <div className="auth-field">
            <span className="auth-field-icon">📞</span>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" />
          </div>
          <div className="auth-field">
            <span className="auth-field-icon">🔒</span>
            <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} placeholder="Password" />
            <span className="auth-toggle" onClick={() => setShowPassword(!showPassword)}>{showPassword ? '🙈' : '👁️'}</span>
          </div>
          <div className="auth-field">
            <span className="auth-field-icon">🔒</span>
            <input type={showPassword ? 'text' : 'password'} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm Password" />
          </div>
          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>

        <p className="login-register" style={{ marginTop: '16px' }}>
          Already have an account? <span onClick={() => navigate('/')}>Sign in here</span>
        </p>
      </div>
    </div>
  );
}

export default Register;
