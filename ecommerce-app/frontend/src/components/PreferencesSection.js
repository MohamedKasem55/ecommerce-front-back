import React, { useState } from 'react';
import './PreferencesSection.css';

const PreferencesSection = () => {
  const [preferences, setPreferences] = useState({
    // Notification preferences
    emailNotifications: {
      orderUpdates: true,
      promotions: false,
      newsletters: true,
      productRecommendations: false,
      securityAlerts: true
    },
    // Display preferences
    language: 'en',
    currency: 'USD',
    timezone: 'America/New_York',
    // Privacy preferences
    profileVisibility: 'private',
    showOnlineStatus: false,
    allowDataCollection: false,
    // Shopping preferences
    defaultShippingSpeed: 'standard',
    autoSaveToWishlist: true,
    showOutOfStock: false
  });

  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleNotificationChange = (key) => {
    setPreferences(prev => ({
      ...prev,
      emailNotifications: {
        ...prev.emailNotifications,
        [key]: !prev.emailNotifications[key]
      }
    }));
  };

  const handlePreferenceChange = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // In a real app, make API call to save preferences
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSuccessMessage('Preferences saved successfully');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      console.error('Failed to save preferences:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' },
    { value: 'it', label: 'Italian' }
  ];

  const currencyOptions = [
    { value: 'USD', label: 'USD ($)' },
    { value: 'EUR', label: 'EUR (€)' },
    { value: 'GBP', label: 'GBP (£)' },
    { value: 'CAD', label: 'CAD (C$)' },
    { value: 'AUD', label: 'AUD (A$)' }
  ];

  const timezoneOptions = [
    { value: 'America/New_York', label: 'Eastern Time' },
    { value: 'America/Chicago', label: 'Central Time' },
    { value: 'America/Denver', label: 'Mountain Time' },
    { value: 'America/Los_Angeles', label: 'Pacific Time' },
    { value: 'Europe/London', label: 'GMT' },
    { value: 'Europe/Paris', label: 'CET' }
  ];

  return (
    <div className="preferences-section">
      <div className="section-header">
        <h2>Preferences</h2>
        <button 
          className="save-all-btn"
          onClick={handleSave}
          disabled={isLoading}
        >
          {isLoading ? 'Saving...' : 'Save All Changes'}
        </button>
      </div>

      {successMessage && (
        <div className="success-message">{successMessage}</div>
      )}

      {/* Notification Preferences */}
      <div className="preference-card">
        <div className="card-header">
          <div className="card-title">
            <span className="title-icon">🔔</span>
            <h3>Email Notifications</h3>
          </div>
        </div>
        <div className="card-content">
          <p className="card-description">
            Choose which email notifications you'd like to receive.
          </p>
          
          <div className="notification-list">
            <div className="notification-item">
              <div className="notification-info">
                <div className="notification-title">Order Updates</div>
                <div className="notification-description">
                  Get notified about order confirmations, shipping updates, and delivery status
                </div>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={preferences.emailNotifications.orderUpdates}
                  onChange={() => handleNotificationChange('orderUpdates')}
                />
                <span className="slider"></span>
              </label>
            </div>

            <div className="notification-item">
              <div className="notification-info">
                <div className="notification-title">Promotions & Sales</div>
                <div className="notification-description">
                  Receive updates about special offers, discounts, and sales events
                </div>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={preferences.emailNotifications.promotions}
                  onChange={() => handleNotificationChange('promotions')}
                />
                <span className="slider"></span>
              </label>
            </div>

            <div className="notification-item">
              <div className="notification-info">
                <div className="notification-title">Newsletter</div>
                <div className="notification-description">
                  Stay updated with our monthly newsletter featuring new products and tips
                </div>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={preferences.emailNotifications.newsletters}
                  onChange={() => handleNotificationChange('newsletters')}
                />
                <span className="slider"></span>
              </label>
            </div>

            <div className="notification-item">
              <div className="notification-info">
                <div className="notification-title">Product Recommendations</div>
                <div className="notification-description">
                  Get personalized product recommendations based on your browsing history
                </div>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={preferences.emailNotifications.productRecommendations}
                  onChange={() => handleNotificationChange('productRecommendations')}
                />
                <span className="slider"></span>
              </label>
            </div>

            <div className="notification-item">
              <div className="notification-info">
                <div className="notification-title">Security Alerts</div>
                <div className="notification-description">
                  Important security notifications about your account (recommended)
                </div>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={preferences.emailNotifications.securityAlerts}
                  onChange={() => handleNotificationChange('securityAlerts')}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Display Preferences */}
      <div className="preference-card">
        <div className="card-header">
          <div className="card-title">
            <span className="title-icon">🌐</span>
            <h3>Display & Language</h3>
          </div>
        </div>
        <div className="card-content">
          <div className="preference-grid">
            <div className="preference-group">
              <label htmlFor="language">Language</label>
              <select
                id="language"
                value={preferences.language}
                onChange={(e) => handlePreferenceChange('language', e.target.value)}
              >
                {languageOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="preference-group">
              <label htmlFor="currency">Currency</label>
              <select
                id="currency"
                value={preferences.currency}
                onChange={(e) => handlePreferenceChange('currency', e.target.value)}
              >
                {currencyOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="preference-group">
              <label htmlFor="timezone">Timezone</label>
              <select
                id="timezone"
                value={preferences.timezone}
                onChange={(e) => handlePreferenceChange('timezone', e.target.value)}
              >
                {timezoneOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Preferences */}
      <div className="preference-card">
        <div className="card-header">
          <div className="card-title">
            <span className="title-icon">🔒</span>
            <h3>Privacy & Data</h3>
          </div>
        </div>
        <div className="card-content">
          <div className="privacy-options">
            <div className="privacy-item">
              <div className="privacy-info">
                <div className="privacy-title">Profile Visibility</div>
                <div className="privacy-description">
                  Control who can see your profile information
                </div>
              </div>
              <select
                value={preferences.profileVisibility}
                onChange={(e) => handlePreferenceChange('profileVisibility', e.target.value)}
                className="privacy-select"
              >
                <option value="public">Public</option>
                <option value="friends">Friends Only</option>
                <option value="private">Private</option>
              </select>
            </div>

            <div className="privacy-item">
              <div className="privacy-info">
                <div className="privacy-title">Show Online Status</div>
                <div className="privacy-description">
                  Allow others to see when you're online
                </div>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={preferences.showOnlineStatus}
                  onChange={(e) => handlePreferenceChange('showOnlineStatus', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>

            <div className="privacy-item">
              <div className="privacy-info">
                <div className="privacy-title">Data Collection</div>
                <div className="privacy-description">
                  Allow us to collect anonymous usage data to improve our service
                </div>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={preferences.allowDataCollection}
                  onChange={(e) => handlePreferenceChange('allowDataCollection', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Shopping Preferences */}
      <div className="preference-card">
        <div className="card-header">
          <div className="card-title">
            <span className="title-icon">🛒</span>
            <h3>Shopping Preferences</h3>
          </div>
        </div>
        <div className="card-content">
          <div className="shopping-options">
            <div className="shopping-item">
              <div className="shopping-info">
                <div className="shopping-title">Default Shipping Speed</div>
                <div className="shopping-description">
                  Your preferred shipping method for orders
                </div>
              </div>
              <select
                value={preferences.defaultShippingSpeed}
                onChange={(e) => handlePreferenceChange('defaultShippingSpeed', e.target.value)}
                className="shopping-select"
              >
                <option value="standard">Standard (5-7 days)</option>
                <option value="express">Express (2-3 days)</option>
                <option value="overnight">Overnight</option>
              </select>
            </div>

            <div className="shopping-item">
              <div className="shopping-info">
                <div className="shopping-title">Auto-save to Wishlist</div>
                <div className="shopping-description">
                  Automatically add frequently viewed items to your wishlist
                </div>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={preferences.autoSaveToWishlist}
                  onChange={(e) => handlePreferenceChange('autoSaveToWishlist', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>

            <div className="shopping-item">
              <div className="shopping-info">
                <div className="shopping-title">Show Out of Stock Items</div>
                <div className="shopping-description">
                  Display products that are currently out of stock in search results
                </div>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={preferences.showOutOfStock}
                  onChange={(e) => handlePreferenceChange('showOutOfStock', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreferencesSection;