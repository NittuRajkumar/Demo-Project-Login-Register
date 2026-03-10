import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Welcome, {user?.fullName}!</h1>
          <p>You are successfully logged in</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt"></i> Logout
        </button>
      </div>

      <div className="dashboard-content">
        <div className="user-card">
          <div className="user-avatar">
            <i className="fas fa-user-circle"></i>
          </div>
          <div className="user-details">
            <h2>{user?.fullName}</h2>
            <p>{user?.email}</p>
            <p className="account-since">
              Member since {new Date(user?.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="info-cards">
          <div className="info-card">
            <i className="fas fa-shield-alt"></i>
            <h3>Secure</h3>
            <p>Your account is protected with secure authentication</p>
          </div>
          <div className="info-card">
            <i className="fas fa-lock"></i>
            <h3>Private</h3>
            <p>Your data is kept private and secure</p>
          </div>
          <div className="info-card">
            <i className="fas fa-tachometer-alt"></i>
            <h3>Fast</h3>
            <p>Quick and reliable access to your account</p>
          </div>
        </div>

        <div className="actions">
          <button className="action-btn">
            <i className="fas fa-cog"></i> Settings
          </button>
          <button className="action-btn">
            <i className="fas fa-user-edit"></i> Edit Profile
          </button>
          <button className="action-btn">
            <i className="fas fa-key"></i> Change Password
          </button>
        </div>
      </div>

      <div className="dashboard-footer">
        <p>&copy; 2024 Auth App. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Dashboard;
