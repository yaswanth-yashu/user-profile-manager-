import React, { useState } from 'react';

const ExperienceTab = () => {
  const [experiences, setExperiences] = useState([
    {
      id: 1,
      domain: 'Technology',
      subdomain: 'MERN Stack',
      experience: '3-5 years',
      linkedin: 'https://linkedin.com/in/johndoe',
      resume: null
    }
  ]);

  const [linkedinUrl, setLinkedinUrl] = useState('https://linkedin.com/in/johndoe');
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeUrl, setResumeUrl] = useState('');
  const [errors, setErrors] = useState({});

  const domains = ['Technology', 'Finance', 'Healthcare', 'Education', 'Marketing'];
  const subdomains = ['MERN Stack', 'Python/Django', 'Java/Spring', 'React/Vue', 'Node.js', 'Angular'];
  const experienceLevels = ['0-1 years', '1-3 years', '3-5 years', '5-10 years', '10+ years'];

  const addExperience = () => {
    setExperiences([
      ...experiences,
      {
        id: Date.now(),
        domain: '',
        subdomain: '',
        experience: '',
        linkedin: '',
        resume: null
      }
    ]);
  };

  const removeExperience = (id) => {
    if (experiences.length > 1) {
      setExperiences(experiences.filter(exp => exp.id !== id));
    }
  };

  const updateExperience = (id, field, value) => {
    setExperiences(
      experiences.map(exp =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    );
    
    // Clear error when user starts typing
    if (errors[`experience-${id}-${field}`]) {
      setErrors(prev => ({
        ...prev,
        [`experience-${id}-${field}`]: ''
      }));
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    
    // Validate each experience
    experiences.forEach(exp => {
      if (!exp.domain) {
        newErrors[`experience-${exp.id}-domain`] = 'Domain is required';
      }
      
      if (!exp.subdomain) {
        newErrors[`experience-${exp.id}-subdomain`] = 'Sub-domain is required';
      }
      
      if (!exp.experience) {
        newErrors[`experience-${exp.id}-experience`] = 'Experience level is required';
      }
    });
    
    // Validate LinkedIn URL if provided
    if (linkedinUrl && linkedinUrl.trim() !== '') {
      if (linkedinUrl.trim().length > 200) {
        newErrors.linkedin = 'LinkedIn URL must be less than 200 characters';
      } else if (!/^https?:\/\/(www\.)?linkedin\.com\/.+/.test(linkedinUrl)) {
        newErrors.linkedin = 'Please enter a valid LinkedIn URL';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSave = () => {
    if (validateForm()) {
      // In a real app, you would save the data here
      console.log('Saving experience data:', { experiences, linkedinUrl, resumeFile });
      alert('Changes saved successfully!');
    }
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check if file is PDF
      if (file.type !== 'application/pdf') {
        alert('Please upload a PDF file');
        return;
      }
      
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
      }
      
      setResumeFile(file);
      // In a real app, you would upload the file here
      // For demo purposes, we'll just create a fake URL
      setResumeUrl(URL.createObjectURL(file));
      
      // Clear any resume errors
      if (errors.resume) {
        setErrors(prev => ({
          ...prev,
          resume: ''
        }));
      }
    }
  };

  const viewResume = () => {
    if (resumeUrl) {
      window.open(resumeUrl, '_blank');
    } else {
      setErrors(prev => ({
        ...prev,
        resume: 'No resume uploaded'
      }));
    }
  };

  return (
    <div className="space-y-8">
      {/* Work Experience Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-lg font-medium text-gray-900">Work Experience</h2>
          <button
            onClick={addExperience}
            className="flex items-center px-4 py-2 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Add Experience
          </button>
        </div>
        
        {experiences.map((exp, index) => (
          <div key={exp.id} className="bg-gray-50 p-6 rounded-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-medium text-gray-900">Experience #{index + 1}</h3>
              {experiences.length > 1 && (
                <button
                  onClick={() => removeExperience(exp.id)}
                  className="text-red-600 hover:text-red-800 p-2 rounded-full hover:bg-red-50"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Domain <span className="text-red-500">*</span>
                </label>
                <select
                  value={exp.domain}
                  onChange={(e) => updateExperience(exp.id, 'domain', e.target.value)}
                  className={`mt-1 block w-full px-4 py-3 border ${errors[`experience-${exp.id}-domain`] ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
                >
                  <option value="">Select Domain</option>
                  {domains.map(domain => (
                    <option key={domain} value={domain}>{domain}</option>
                  ))}
                </select>
                {errors[`experience-${exp.id}-domain`] && <p className="mt-1 text-sm text-red-600">{errors[`experience-${exp.id}-domain`]}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sub-domain <span className="text-red-500">*</span>
                </label>
                <select
                  value={exp.subdomain}
                  onChange={(e) => updateExperience(exp.id, 'subdomain', e.target.value)}
                  className={`mt-1 block w-full px-4 py-3 border ${errors[`experience-${exp.id}-subdomain`] ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
                >
                  <option value="">Select Sub-domain</option>
                  {subdomains.map(subdomain => (
                    <option key={subdomain} value={subdomain}>{subdomain}</option>
                  ))}
                </select>
                {errors[`experience-${exp.id}-subdomain`] && <p className="mt-1 text-sm text-red-600">{errors[`experience-${exp.id}-subdomain`]}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Experience <span className="text-red-500">*</span>
                </label>
                <select
                  value={exp.experience}
                  onChange={(e) => updateExperience(exp.id, 'experience', e.target.value)}
                  className={`mt-1 block w-full px-4 py-3 border ${errors[`experience-${exp.id}-experience`] ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
                >
                  <option value="">Select Experience Level</option>
                  {experienceLevels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
                {errors[`experience-${exp.id}-experience`] && <p className="mt-1 text-sm text-red-600">{errors[`experience-${exp.id}-experience`]}</p>}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* LinkedIn and Resume Section */}
      <div className="space-y-4 bg-gray-50 p-6 rounded-lg">
        <h2 className="text-lg font-medium text-gray-900">Professional Links</h2>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            LinkedIn Profile URL
          </label>
          <input
            type="url"
            value={linkedinUrl}
            onChange={(e) => setLinkedinUrl(e.target.value)}
            className={`mt-1 block w-full px-4 py-3 border ${errors.linkedin ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
            placeholder="https://linkedin.com/in/yourprofile"
          />
          {errors.linkedin && <p className="mt-1 text-sm text-red-600">{errors.linkedin}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Resume (PDF, max 5MB)
          </label>
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <label className="px-4 py-2 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors bg-gray-200 text-gray-700 hover:bg-gray-300 focus:ring-gray-500 cursor-pointer shadow-sm">
              Upload Resume
              <input
                type="file"
                accept=".pdf"
                onChange={handleResumeUpload}
                className="hidden"
              />
            </label>
            
            {(resumeFile || resumeUrl) && (
              <button
                onClick={viewResume}
                className="flex items-center px-4 py-2 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 shadow-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                View Resume
              </button>
            )}
            
            {resumeFile && (
              <span className="text-sm text-gray-500 truncate max-w-xs">
                {resumeFile.name}
              </span>
            )}
          </div>
          {errors.resume && <p className="mt-1 text-sm text-red-600">{errors.resume}</p>}
        </div>
      </div>
      
      <div className="flex justify-end">
        <button 
          onClick={handleSave}
          className="px-4 py-2 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 shadow-sm"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default ExperienceTab;