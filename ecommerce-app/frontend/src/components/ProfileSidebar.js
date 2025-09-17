import React from 'react';
import './ProfileSidebar.css';

const ProfileSidebar = ({ activeSection, onSectionChange, user }) => {
  const menuItems = [
    { id: 'personal', label: 'Personal Information', icon: '👤' },
    { id: 'addresses', label: 'Addresses', icon: '📍' },
    { id: 'orders', label: 'Order History', icon: '📦' },
    { id: 'security', label: 'Security', icon: '🔒' },
    { id: 'preferences', label: 'Preferences', icon: '⚙️' }
  ];

  return (
    <div className="profile-sidebar">
      <div className="profile-header">
        <div className="profile-avatar">
          {user?.avatar ? (
            <img src={user.avatar} alt="Profile" className="avatar-image" />
          ) : (
            <div className="avatar-placeholder">
              {user?.firstName?.charAt(0)?.toUpperCase() || '👤'}
            </div>
          )}
        </div>
        <div className="profile-info">
          <h3>{user?.firstName} {user?.lastName}</h3>
          <p>{user?.email}</p>
        </div>
      </div>

      <nav className="profile-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => onSectionChange(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default ProfileSidebar;