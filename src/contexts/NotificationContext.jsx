import React, { createContext, useContext, useState } from 'react';
import Notification from '../components/shared/Notification';

const NotificationContext = createContext();

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState(null);

  const showNotification = (type, message, title = null, duration = 5000) => {
    const newNotification = { type, message, title };
    setNotification(newNotification);
    
    // Auto dismiss after duration
    if (duration > 0) {
      setTimeout(() => {
        setNotification(null);
      }, duration);
    }
  };

  const dismissNotification = () => {
    setNotification(null);
  };

  const showError = (message, title = 'Error', duration) => {
    showNotification('error', message, title, duration);
  };

  const showSuccess = (message, title = 'Success', duration) => {
    showNotification('success', message, title, duration);
  };

  const showWarning = (message, title = 'Warning', duration) => {
    showNotification('warning', message, title, duration);
  };

  const showInfo = (message, title = 'Info', duration) => {
    showNotification('info', message, title, duration);
  };

  return (
    <NotificationContext.Provider value={{
      showNotification,
      dismissNotification,
      showError,
      showSuccess,
      showWarning,
      showInfo
    }}>
      {children}
      <Notification notification={notification} onDismiss={dismissNotification} />
    </NotificationContext.Provider>
  );
};