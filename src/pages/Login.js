import React from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="header">
        <h1>Disease-Based Multi-Hospital Appointment Finder</h1>
        <p>Please select your login type</p>
      </div>

      <div className="container">
        <div className="card login-card">
          <h2>Login As</h2>
          
          <div className="login-buttons">
            <button className="btn btn-primary" onClick={() => navigate('/user-login')}>
              User Login
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/admin-login')}>
              Admin Login
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/hospital-login')}>
              Hospital Login
            </button>
          </div>

          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <p>Don't have an account? <span style={{ color: '#3498db', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => navigate('/register')}>Register here</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
