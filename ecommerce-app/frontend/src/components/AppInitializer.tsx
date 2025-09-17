import React, { useEffect } from 'react';
import { useAuth } from '../redux/hooks';

interface AppInitializerProps {
  children: React.ReactNode;
}

const AppInitializer: React.FC<AppInitializerProps> = ({ children }) => {
  const { user, getProfile } = useAuth();

  // Initialize authentication on app startup
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token && !user) {
      getProfile().catch((error) => {
        console.error('Failed to load user profile:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('auth');
      });
    }
  }, [getProfile, user]);

  return <>{children}</>;
};

export default AppInitializer;