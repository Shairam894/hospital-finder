import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userType: '',
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    
    if (!formData.userType) {
      alert('Please select user type');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (formData.name && formData.email && formData.phone && formData.password) {
      alert('Registration Successful! Please login.');
      
      if (formData.userType === 'user') {
        navigate('/user-login');
      } else if (formData.userType === 'admin') {
        navigate('/admin-login');
      } else if (formData.userType === 'hospital') {
        navigate('/hospital-login');
      }
    } else {
      alert('Please fill all fields');
    }
  };

  return (
    <div>
      <div className="header">
        <h1>Registration</h1>
      </div>

      <div className="container">
        <div className="card">
          <h2>Create New Account</h2>
          
          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label>Register As:</label>
              <select
                name="userType"
                value={formData.userType}
                onChange={handleChange}
              >
                <option value="">-- Select Type --</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
                <option value="hospital">Hospital</option>
              </select>
            </div>

            <div className="form-group">
              <label>Full Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label>Phone Number:</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
              />
            </div>

            <div className="form-group">
              <label>Password:</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
              />
            </div>

            <div className="form-group">
              <label>Confirm Password:</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
              />
            </div>

            <div className="nav-buttons">
              <button type="submit" className="btn btn-primary">
                Register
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

export default Register;
