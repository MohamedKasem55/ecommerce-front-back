import React, { useState } from 'react';
import { useAuth } from '../redux/hooks';
import ProfileSidebar from '../components/ProfileSidebar';
import PersonalInfoSection from '../components/PersonalInfoSection';
import AddressesSection from '../components/AddressesSection';
import OrderHistorySection from '../components/OrderHistorySection';
import SecuritySection from '../components/SecuritySection';
import PreferencesSection from '../components/PreferencesSection';
import './Profile.css';

const Profile = () => {
  const { user, loading } = useAuth();
  const [activeSection, setActiveSection] = useState('personal');

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'personal':
        return <PersonalInfoSection />;
      case 'addresses':
        return <AddressesSection />;
      case 'orders':
        return <OrderHistorySection />;
      case 'security':
        return <SecuritySection />;
      case 'preferences':
        return <PreferencesSection />;
      default:
        return <PersonalInfoSection />;
    }
  };

  if (loading) {
    return (
      <div className="profile-page">
        <div className="profile-loading">
          <div className="loading-spinner"></div>
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <ProfileSidebar 
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          user={user}
        />
        
        <div className="profile-content">
          {renderActiveSection()}
        </div>
      </div>
    </div>
  );
};

export default Profile;