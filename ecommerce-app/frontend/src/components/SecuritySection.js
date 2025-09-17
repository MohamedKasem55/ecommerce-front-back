import React, { useState } from 'react';
import { getValidationError, validateRequired } from '../utils';
import './SecuritySection.css';

const SecuritySection = () => {
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    if (successMessage) {
      setSuccessMessage('');
    }
  };

  const validatePasswordForm = () => {
    const newErrors = {};

    if (!validateRequired(passwordData.currentPassword)) {
      newErrors.currentPassword = 'Current password is required';
    }

    const passwordError = getValidationError('password', passwordData.newPassword);
    if (passwordError) newErrors.newPassword = passwordError;

    if (!validateRequired(passwordData.confirmPassword)) {
      newErrors.confirmPassword = 'Please confirm your new password';
    } else if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    
    if (!validatePasswordForm()) return;

    setIsLoading(true);
    try {
      // In a real app, make API call to change password
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSuccessMessage('Password changed successfully');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setIsChangingPassword(false);
    } catch (err) {
      setErrors({ general: 'Failed to change password. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setErrors({});
    setSuccessMessage('');
    setIsChangingPassword(false);
  };

  return (
    <div className="security-section">
      <div className="section-header">
        <h2>Security Settings</h2>
      </div>

      {/* Password Section */}
      <div className="security-card">
        <div className="card-header">
          <div className="card-title">
            <span className="title-icon">🔒</span>
            <h3>Password</h3>
          </div>
          {!isChangingPassword && (
            <button 
              className="change-password-btn"
              onClick={() => setIsChangingPassword(true)}
            >
              Change Password
            </button>
          )}
        </div>

        {!isChangingPassword ? (
          <div className="password-info">
            <p>Your password was last updated on January 15, 2024</p>
            <div className="password-strength">
              <span className="strength-label">Password Strength:</span>
              <div className="strength-indicator">
                <div className="strength-bar strong"></div>
                <span className="strength-text">Strong</span>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePasswordSubmit} className="password-form">
            {errors.general && (
              <div className="error-message">{errors.general}</div>
            )}
            
            {successMessage && (
              <div className="success-message">{successMessage}</div>
            )}

            <div className="form-group">
              <label htmlFor="currentPassword">Current Password</label>
              <input
                type="password"
                id="currentPassword"
                name="currentPassword"
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
                className={errors.currentPassword ? 'error' : ''}
                required
              />
              {errors.currentPassword && (
                <span className="field-error">{errors.currentPassword}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="newPassword">New Password</label>
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                className={errors.newPassword ? 'error' : ''}
                required
              />
              {errors.newPassword && (
                <span className="field-error">{errors.newPassword}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm New Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                className={errors.confirmPassword ? 'error' : ''}
                required
              />
              {errors.confirmPassword && (
                <span className="field-error">{errors.confirmPassword}</span>
              )}
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="cancel-btn"
                onClick={handleCancel}
                disabled={isLoading}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="save-btn"
                disabled={isLoading}
              >
                {isLoading ? 'Changing...' : 'Change Password'}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Two-Factor Authentication */}
      <div className="security-card">
        <div className="card-header">
          <div className="card-title">
            <span className="title-icon">📱</span>
            <h3>Two-Factor Authentication</h3>
          </div>
          <div className="status-badge disabled">Disabled</div>
        </div>
        <div className="card-content">
          <p>Add an extra layer of security to your account with two-factor authentication.</p>
          <button className="enable-2fa-btn">
            Enable 2FA
          </button>
        </div>
      </div>

      {/* Login Sessions */}
      <div className="security-card">
        <div className="card-header">
          <div className="card-title">
            <span className="title-icon">💻</span>
            <h3>Active Sessions</h3>
          </div>
        </div>
        <div className="sessions-list">
          <div className="session-item current">
            <div className="session-info">
              <div className="session-device">
                <span className="device-icon">💻</span>
                <div className="device-details">
                  <div className="device-name">MacBook Pro - Chrome</div>
                  <div className="session-location">New York, NY • Current Session</div>
                </div>
              </div>
              <div className="session-time">Last active: Now</div>
            </div>
          </div>
          
          <div className="session-item">
            <div className="session-info">
              <div className="session-device">
                <span className="device-icon">📱</span>
                <div className="device-details">
                  <div className="device-name">iPhone 15 - Safari</div>
                  <div className="session-location">New York, NY</div>
                </div>
              </div>
              <div className="session-time">Last active: 2 hours ago</div>
            </div>
            <button className="revoke-btn">Revoke</button>
          </div>
        </div>
        
        <div className="sessions-actions">
          <button className="revoke-all-btn">
            Revoke All Other Sessions
          </button>
        </div>
      </div>

      {/* Login Activity */}
      <div className="security-card">
        <div className="card-header">
          <div className="card-title">
            <span className="title-icon">📊</span>
            <h3>Recent Login Activity</h3>
          </div>
        </div>
        <div className="activity-list">
          <div className="activity-item success">
            <div className="activity-icon">✅</div>
            <div className="activity-details">
              <div className="activity-action">Successful login</div>
              <div className="activity-info">MacBook Pro - Chrome • New York, NY</div>
              <div className="activity-time">2 minutes ago</div>
            </div>
          </div>
          
          <div className="activity-item success">
            <div className="activity-icon">✅</div>
            <div className="activity-details">
              <div className="activity-action">Successful login</div>
              <div className="activity-info">iPhone 15 - Safari • New York, NY</div>
              <div className="activity-time">2 hours ago</div>
            </div>
          </div>
          
          <div className="activity-item failed">
            <div className="activity-icon">❌</div>
            <div className="activity-details">
              <div className="activity-action">Failed login attempt</div>
              <div className="activity-info">Unknown Device - Chrome • Los Angeles, CA</div>
              <div className="activity-time">1 day ago</div>
            </div>
          </div>
        </div>
      </div>

      {/* Account Deletion */}
      <div className="security-card danger">
        <div className="card-header">
          <div className="card-title">
            <span className="title-icon">⚠️</span>
            <h3>Delete Account</h3>
          </div>
        </div>
        <div className="card-content">
          <p>
            Permanently delete your account and all associated data. This action cannot be undone.
          </p>
          <button className="delete-account-btn">
            Delete My Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default SecuritySection;