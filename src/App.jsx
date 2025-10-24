import React, { useState, useEffect } from 'react';
import UsersList from './components/UsersList';
import AddUserModal from './components/AddUserModal';
import UserProfile from './components/UserProfile';
import { getAllUsers, addUser, deleteUser } from './services/userService';
import { useNotification } from './contexts/NotificationContext';

function App() {
  const [users, setUsers] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { showSuccess, showError } = useNotification();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const userData = await getAllUsers();
      setUsers(userData);
    } catch (error) {
      console.error('Error loading users:', error);
      setError('Failed to load users. Please try again later.');
      showError('Failed to load users. Please try again later.', 'Error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async (userData) => {
    try {
      await addUser(userData);
      await loadUsers();
      setShowAddModal(false);
      showSuccess('User added successfully!', 'Success');
    } catch (error) {
      console.error('Error adding user:', error);
      showError('Failed to add user. Please try again.', 'Error');
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await deleteUser(userId);
      await loadUsers();
      showSuccess('User deleted successfully!', 'Success');
    } catch (error) {
      console.error('Error deleting user:', error);
      showError('Failed to delete user. Please try again.', 'Error');
    }
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
  };

  const handleBackToList = () => {
    setSelectedUser(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading user profiles...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="text-center p-8 bg-white rounded-lg shadow max-w-md">
          <div className="text-red-500 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Data</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={loadUsers}
            className="px-4 py-2 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 shadow-sm"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {selectedUser ? (
        <UserProfile user={selectedUser} onBack={handleBackToList} onDeleteUser={handleDeleteUser} />
      ) : (
        <>
          <UsersList 
            users={users} 
            onViewUser={handleViewUser} 
            onDeleteUser={handleDeleteUser}
            onAddUser={() => setShowAddModal(true)}
          />
          {showAddModal && (
            <AddUserModal 
              onClose={() => setShowAddModal(false)} 
              onAddUser={handleAddUser}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;