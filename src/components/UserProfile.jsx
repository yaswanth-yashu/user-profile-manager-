import React, { useState } from 'react';
import BasicInfoTab from './BasicInfoTab';
import EducationSkillsTab from './EducationSkillsTab';
import ExperienceTab from './ExperienceTab';
import { updateUser, deleteUser } from '../services/userService';
import { useNotification } from '../contexts/NotificationContext';

const UserProfile = ({ user, onBack, onDeleteUser }) => {
  const [activeTab, setActiveTab] = useState('basic');
  const [isEditingHeader, setIsEditingHeader] = useState(false);
  const [headerFormData, setHeaderFormData] = useState({
    name: user.name || '',
    email: user.email || '',
    contact: user.contact || ''
  });
  const [headerErrors, setHeaderErrors] = useState({});
  const [profileImage, setProfileImage] = useState(user.profileImage || null);
  const { showSuccess, showError } = useNotification();

  // Validate header form data
  const validateHeaderForm = () => {
    const errors = {};
    
    if (!headerFormData.name.trim()) {
      errors.name = 'Name is required';
    } else if (headerFormData.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }
    
    if (!headerFormData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(headerFormData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!headerFormData.contact.trim()) {
      errors.contact = 'Contact is required';
    } else if (!/^\+?[\d\s\-\(\)]{10,}$/.test(headerFormData.contact)) {
      errors.contact = 'Please enter a valid contact number';
    }
    
    setHeaderErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle header form input changes
  const handleHeaderChange = (e) => {
    const { name, value } = e.target;
    setHeaderFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (headerErrors[name]) {
      setHeaderErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Handle profile image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check if file is an image
      if (!file.type.startsWith('image/')) {
        showError('Please upload a valid image file', 'Error');
        return;
      }
      
      // Check file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        showError('Image size should be less than 2MB', 'Error');
        return;
      }
      
      // Read the file as a data URL
      const reader = new FileReader();
      reader.onload = async (e) => {
        const imageData = e.target.result;
        setProfileImage(imageData);
        
        // Update user with new profile image
        try {
          const updatedUserData = {
            ...user,
            profileImage: imageData
          };
          
          await updateUser(user.id, updatedUserData);
          showSuccess('Profile image updated successfully!', 'Success');
        } catch (error) {
          console.error('Error updating profile image:', error);
          showError('Failed to update profile image. Please try again.', 'Error');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle profile image removal
  const handleRemoveImage = async () => {
    setProfileImage(null);
    
    // Update user to remove profile image
    try {
      const updatedUserData = {
        ...user,
        profileImage: null
      };
      
      await updateUser(user.id, updatedUserData);
      showSuccess('Profile image removed successfully!', 'Success');
    } catch (error) {
      console.error('Error removing profile image:', error);
      showError('Failed to remove profile image. Please try again.', 'Error');
    }
  };

  // Handle edit header button click
  const handleEditHeader = () => {
    setIsEditingHeader(true);
  };

  // Handle save header changes
  const handleSaveHeader = async () => {
    if (validateHeaderForm()) {
      try {
        const updatedUserData = {
          ...user,
          name: headerFormData.name,
          email: headerFormData.email,
          contact: headerFormData.contact,
          profileImage: profileImage
        };
        
        await updateUser(user.id, updatedUserData);
        showSuccess('User updated successfully!', 'Success');
        setIsEditingHeader(false);
      } catch (error) {
        console.error('Error updating user:', error);
        showError('Failed to update user. Please try again.', 'Error');
      }
    }
  };

  // Handle cancel header edit
  const handleCancelHeader = () => {
    setIsEditingHeader(false);
    setHeaderFormData({
      name: user.name || '',
      email: user.email || '',
      contact: user.contact || ''
    });
    setHeaderErrors({});
  };

  // Handle delete user
  const handleDeleteUser = async () => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      try {
        await deleteUser(user.id);
        showSuccess('User deleted successfully!', 'Success');
        onDeleteUser(user.id); // Notify parent component
        onBack(); // Go back to users list
      } catch (error) {
        console.error('Error deleting user:', error);
        showError('Failed to delete user. Please try again.', 'Error');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="mx-auto px-4 py-4 max-w-7xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center">
            <div className="bg-primary-600 text-white font-bold text-xl px-3 py-2 rounded">
              UP
            </div>
            <h1 className="ml-3 text-xl font-bold text-gray-900">User Profiles</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </button>
            
            <button className="p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-500 relative">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
              </svg>
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400"></span>
            </button>
            
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-primary-800 font-medium text-sm">U</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Profile Section */}
      <div className="mx-auto px-4 py-6 max-w-7xl">
        <div className="flex justify-between items-center my-6">
          <button 
            onClick={onBack}
            className="flex items-center text-primary-600 hover:text-primary-800 px-4 py-2 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back to Users
          </button>
        </div>
        
        <div className="bg-white rounded-lg shadow overflow-hidden p-6">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="relative">
              {profileImage ? (
                <img 
                  src={profileImage} 
                  alt="Profile" 
                  className="w-24 h-24 rounded-full object-cover border-2 border-primary-500"
                />
              ) : (
                <div className="bg-gray-200 border-2 border-dashed rounded-full w-24 h-24 flex items-center justify-center flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              )}
              
              {isEditingHeader && (
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                  <label className="bg-white rounded-full p-1 shadow cursor-pointer hover:bg-gray-50">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                    </svg>
                    <input 
                      type="file" 
                      className="hidden" 
                      accept="image/*" 
                      onChange={handleImageUpload}
                    />
                  </label>
                  {profileImage && (
                    <button 
                      onClick={handleRemoveImage}
                      className="bg-white rounded-full p-1 shadow hover:bg-gray-50"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-600" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                  )}
                </div>
              )}
            </div>
            
            <div className="text-center md:text-left flex-grow">
              {isEditingHeader ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    name="name"
                    value={headerFormData.name}
                    onChange={handleHeaderChange}
                    className={`w-full px-3 py-2 border ${headerErrors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500`}
                    placeholder="Full Name"
                  />
                  {headerErrors.name && <p className="text-red-500 text-sm">{headerErrors.name}</p>}
                  
                  <input
                    type="email"
                    name="email"
                    value={headerFormData.email}
                    onChange={handleHeaderChange}
                    className={`w-full px-3 py-2 border ${headerErrors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500`}
                    placeholder="Email"
                  />
                  {headerErrors.email && <p className="text-red-500 text-sm">{headerErrors.email}</p>}
                  
                  <input
                    type="text"
                    name="contact"
                    value={headerFormData.contact}
                    onChange={handleHeaderChange}
                    className={`w-full px-3 py-2 border ${headerErrors.contact ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500`}
                    placeholder="Contact Number"
                  />
                  {headerErrors.contact && <p className="text-red-500 text-sm">{headerErrors.contact}</p>}
                </div>
              ) : (
                <>
                  <h1 className="text-2xl font-bold text-gray-900">{headerFormData.name}</h1>
                  <p className="text-gray-600 mt-1">{headerFormData.email}</p>
                  <p className="text-gray-600 mt-1">{headerFormData.contact}</p>
                </>
              )}
            </div>
            
            <div className="flex space-x-2 md:ml-auto">
              {isEditingHeader ? (
                <>
                  <button 
                    onClick={handleSaveHeader}
                    className="p-2 rounded-full hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-500 text-green-600 transition duration-200"
                    title="Save"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                  <button 
                    onClick={handleCancelHeader}
                    className="p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-500 transition duration-200"
                    title="Cancel"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={handleEditHeader}
                    className="p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-500 transition duration-200"
                    title="Edit"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  </button>
                  <button 
                    onClick={handleDeleteUser}
                    className="p-2 rounded-full hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 text-red-600 transition duration-200"
                    title="Delete"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </>
              )}
            </div>
          </div>
          
          {/* Tabs */}
          <div className="mt-8 border-b border-gray-200">
            <nav className="-mb-px flex flex-wrap gap-2 md:gap-8">
              <button
                onClick={() => setActiveTab('basic')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'basic'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Basic Info
              </button>
              <button
                onClick={() => setActiveTab('education')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'education'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Education & Skills
              </button>
              <button
                onClick={() => setActiveTab('experience')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'experience'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Experience
              </button>
            </nav>
          </div>
          
          {/* Tab Content */}
          <div className="py-6">
            {activeTab === 'basic' && <BasicInfoTab />}
            {activeTab === 'education' && <EducationSkillsTab />}
            {activeTab === 'experience' && <ExperienceTab />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;