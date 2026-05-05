import React from 'react';
import { useNavigate } from 'react-router-dom';

const loginOptions = [
  {
    role: 'User',
    path: '/user-login',
    icon: '👤',
    desc: 'Book & manage your appointments',
    color: '#3498db',
  },
  {
    role: 'Admin',
    path: '/admin-login',
    icon: '🛡️',
    desc: 'Manage hospitals & system settings',
    color: '#8e44ad',
  },
  {
    role: 'Hospital',
    path: '/hospital-login',
    icon: '🏥',
    desc: 'Manage doctors & schedules',
    color: '#27ae60',
  },
];

function Login() {
  const navigate = useNavigate();

  return (
    <div className="login-page">
      <div className="login-hero">
        <div className="login-hero-icon">🏨</div>
        <h1>MediFind</h1>
        <p>Disease-Based Multi-Hospital Appointment Finder</p>
      </div>

      <div className="login-wrapper">
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Select your portal to continue</p>

        <div className="login-role-grid">
          {loginOptions.map(({ role, path, icon, desc, color }) => (
            <button
              key={role}
              className="login-role-card"
              style={{ '--role-color': color }}
              onClick={() => navigate(path)}
            >
              <span className="role-icon">{icon}</span>
              <span className="role-name">{role} Login</span>
              <span className="role-desc">{desc}</span>
              <span className="role-arrow">→</span>
            </button>
          ))}
        </div>

        <p className="login-register">
          New here?{' '}
          <span onClick={() => navigate('/register')}>Create an account</span>
        </p>
      </div>
    </div>
  );
}

export default Login;
