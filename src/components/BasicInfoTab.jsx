import React, { useState } from 'react';

const BasicInfoTab = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    yearOfBirth: '1990',
    gender: 'Male',
    phone: '+1 234 567 8900',
    alternatePhone: '+1 234 567 8901',
    address: '123 Main Street, Cityville',
    pincode: '123456',
    domicileState: 'California',
    domicileCountry: 'United States'
  });
  
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (isEditing) {
      // First name validation
      if (!formData.firstName.trim()) {
        newErrors.firstName = 'First name is required';
      } else if (formData.firstName.trim().length < 2) {
        newErrors.firstName = 'First name must be at least 2 characters';
      } else if (formData.firstName.trim().length > 50) {
        newErrors.firstName = 'First name must be less than 50 characters';
      }
      
      // Last name validation
      if (!formData.lastName.trim()) {
        newErrors.lastName = 'Last name is required';
      } else if (formData.lastName.trim().length < 2) {
        newErrors.lastName = 'Last name must be at least 2 characters';
      } else if (formData.lastName.trim().length > 50) {
        newErrors.lastName = 'Last name must be less than 50 characters';
      }
      
      // Email validation
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (formData.email.trim().length > 100) {
        newErrors.email = 'Email must be less than 100 characters';
      } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
      
      // Phone validation
      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      } else {
        // Remove spaces and special characters except +
        const cleanPhone = formData.phone.replace(/[^0-9+]/g, '');
        
        // Check if it starts with + and has valid format
        if (cleanPhone.startsWith('+')) {
          // International format: + followed by 1-15 digits
          if (!/^\+\d{1,15}$/.test(cleanPhone)) {
            newErrors.phone = 'Please enter a valid international phone number (e.g., +1234567890)';
          }
        } else {
          // Local format: 1-15 digits
          if (!/^\d{1,15}$/.test(cleanPhone)) {
            newErrors.phone = 'Please enter a valid phone number (e.g., 1234567890)';
          }
        }
        
        // Additional length check
        if (cleanPhone.length < 5) {
          newErrors.phone = 'Phone number is too short';
        } else if (cleanPhone.length > 15) {
          newErrors.phone = 'Phone number is too long';
        }
      }
      
      // Alternate phone validation
      if (formData.alternatePhone) {
        // Remove spaces and special characters except +
        const cleanAltPhone = formData.alternatePhone.replace(/[^0-9+]/g, '');
        
        // Check if it starts with + and has valid format
        if (cleanAltPhone.startsWith('+')) {
          // International format: + followed by 1-15 digits
          if (!/^\+\d{1,15}$/.test(cleanAltPhone)) {
            newErrors.alternatePhone = 'Please enter a valid international phone number (e.g., +1234567890)';
          }
        } else {
          // Local format: 1-15 digits
          if (!/^\d{1,15}$/.test(cleanAltPhone)) {
            newErrors.alternatePhone = 'Please enter a valid phone number (e.g., 1234567890)';
          }
        }
        
        // Additional length check
        if (cleanAltPhone.length < 5) {
          newErrors.alternatePhone = 'Phone number is too short';
        } else if (cleanAltPhone.length > 15) {
          newErrors.alternatePhone = 'Phone number is too long';
        }
      }
      
      // Address validation
      if (!formData.address.trim()) {
        newErrors.address = 'Address is required';
      } else if (formData.address.trim().length > 200) {
        newErrors.address = 'Address must be less than 200 characters';
      }
      
      // Pincode validation
      if (!formData.pincode.trim()) {
        newErrors.pincode = 'Pincode is required';
      } else if (!/^\d{6}$/.test(formData.pincode)) {
        newErrors.pincode = 'Pincode must be 6 digits';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (validateForm()) {
      setIsEditing(false);
      // In a real app, you would save the data here
      console.log('Saving data:', formData);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setErrors({});
    // Reset form data to original values
  };

  // Generate years for dropdown (1950-2010)
  const years = [];
  for (let year = 2010; year >= 1950; year--) {
    years.push(year);
  }

  const genders = ['Male', 'Female', 'Other'];
  const states = ['California', 'Texas', 'New York', 'Florida', 'Illinois'];
  const countries = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany'];
  
  const countryCodes = [
    { code: '+1', country: 'USA' },
    { code: '+44', country: 'UK' },
    { code: '+61', country: 'Australia' },
    { code: '+91', country: 'India' },
    { code: '+33', country: 'France' },
    { code: '+49', country: 'Germany' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-lg font-medium text-gray-900">Basic Information</h2>
        {!isEditing ? (
          <button
            onClick={handleEdit}
            className="flex items-center px-4 py-2 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
            </svg>
            Edit
          </button>
        ) : (
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors bg-gray-200 text-gray-700 hover:bg-gray-300 focus:ring-gray-500 shadow-sm"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-2 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 shadow-sm"
            >
              Save Changes
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            First Name {isEditing && <span className="text-red-500">*</span>}
          </label>
          {isEditing ? (
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className={`mt-1 block w-full px-4 py-3 border ${errors.firstName ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
            />
          ) : (
            <p className="text-gray-900">{formData.firstName || '-'}</p>
          )}
          {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Last Name {isEditing && <span className="text-red-500">*</span>}
          </label>
          {isEditing ? (
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className={`mt-1 block w-full px-4 py-3 border ${errors.lastName ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
            />
          ) : (
            <p className="text-gray-900">{formData.lastName || '-'}</p>
          )}
          {errors.lastName && <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email ID {isEditing && <span className="text-red-500">*</span>}
          </label>
          {isEditing ? (
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`mt-1 block w-full px-4 py-3 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
            />
          ) : (
            <p className="text-gray-900">{formData.email || '-'}</p>
          )}
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Year of Birth
          </label>
          {isEditing ? (
            <select
              name="yearOfBirth"
              value={formData.yearOfBirth}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300"
            >
              <option value="">Select Year</option>
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          ) : (
            <p className="text-gray-900">{formData.yearOfBirth || '-'}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Gender
          </label>
          {isEditing ? (
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300"
            >
              <option value="">Select Gender</option>
              {genders.map(gender => (
                <option key={gender} value={gender}>{gender}</option>
              ))}
            </select>
          ) : (
            <p className="text-gray-900">{formData.gender || '-'}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number {isEditing && <span className="text-red-500">*</span>}
          </label>
          {isEditing ? (
            <div className="flex">
              <select 
                className="mt-1 block w-1/3 mr-2 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              >
                {countryCodes.map(country => (
                  <option key={country.code} value={country.code}>{country.code} ({country.country})</option>
                ))}
              </select>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`mt-1 block flex-grow px-4 py-3 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
                placeholder="Enter phone number (e.g., +1234567890)"
                title="Enter phone number with country code for international numbers"
              />
            </div>
          ) : (
            <p className="text-gray-900">{formData.phone || '-'}</p>
          )}
          {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Alternate Phone
          </label>
          {isEditing ? (
            <div className="flex">
              <select 
                className="mt-1 block w-1/3 mr-2 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              >
                {countryCodes.map(country => (
                  <option key={country.code} value={country.code}>{country.code} ({country.country})</option>
                ))}
              </select>
              <input
                type="tel"
                name="alternatePhone"
                value={formData.alternatePhone}
                onChange={handleChange}
                className={`mt-1 block flex-grow px-4 py-3 border ${errors.alternatePhone ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
                placeholder="Enter phone number (e.g., +1234567890)"
                title="Enter phone number with country code for international numbers"
              />
            </div>
          ) : (
            <p className="text-gray-900">{formData.alternatePhone || '-'}</p>
          )}
          {errors.alternatePhone && <p className="mt-1 text-sm text-red-600">{errors.alternatePhone}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Address {isEditing && <span className="text-red-500">*</span>}
          </label>
          {isEditing ? (
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className={`mt-1 block w-full px-4 py-3 border ${errors.address ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
            />
          ) : (
            <p className="text-gray-900">{formData.address || '-'}</p>
          )}
          {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Pincode {isEditing && <span className="text-red-500">*</span>}
          </label>
          {isEditing ? (
            <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              className={`mt-1 block w-full px-4 py-3 border ${errors.pincode ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
            />
          ) : (
            <p className="text-gray-900">{formData.pincode || '-'}</p>
          )}
          {errors.pincode && <p className="mt-1 text-sm text-red-600">{errors.pincode}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Domicile State
          </label>
          {isEditing ? (
            <select
              name="domicileState"
              value={formData.domicileState}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300"
            >
              <option value="">Select State</option>
              {states.map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          ) : (
            <p className="text-gray-900">{formData.domicileState || '-'}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Domicile Country
          </label>
          {isEditing ? (
            <select
              name="domicileCountry"
              value={formData.domicileCountry}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300"
            >
              <option value="">Select Country</option>
              {countries.map(country => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
          ) : (
            <p className="text-gray-900">{formData.domicileCountry || '-'}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default BasicInfoTab;