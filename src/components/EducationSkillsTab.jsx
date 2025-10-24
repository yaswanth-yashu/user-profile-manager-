import React, { useState } from 'react';

const EducationSkillsTab = () => {
  const [educationData, setEducationData] = useState({
    school: 'Stanford University',
    degree: 'Master of Science',
    course: 'Computer Science',
    year: '2015',
    grade: '3.8 GPA'
  });

  const [skills, setSkills] = useState('JavaScript, React, Node.js, Python');
  const [projects, setProjects] = useState('E-commerce Platform, Social Media App, Analytics Dashboard');
  
  const [errors, setErrors] = useState({});

  const years = [];
  for (let year = 2025; year >= 1980; year--) {
    years.push(year);
  }

  const degrees = [
    'High School Diploma',
    'Associate Degree',
    'Bachelor of Arts',
    'Bachelor of Science',
    'Master of Arts',
    'Master of Science',
    'Master of Business Administration',
    'Doctor of Philosophy',
    'Doctor of Medicine',
    'Juris Doctor'
  ];
  
  const validateForm = () => {
    const newErrors = {};
    
    // School validation
    if (!educationData.school.trim()) {
      newErrors.school = 'School/College is required';
    } else if (educationData.school.trim().length > 100) {
      newErrors.school = 'School/College name must be less than 100 characters';
    }
    
    // Degree validation
    if (!educationData.degree) {
      newErrors.degree = 'Highest Degree is required';
    }
    
    // Course validation
    if (!educationData.course.trim()) {
      newErrors.course = 'Course is required';
    } else if (educationData.course.trim().length > 100) {
      newErrors.course = 'Course name must be less than 100 characters';
    }
    
    // Year validation
    if (!educationData.year) {
      newErrors.year = 'Year of Completion is required';
    }
    
    // Grade validation
    if (!educationData.grade.trim()) {
      newErrors.grade = 'Grade is required';
    } else if (educationData.grade.trim().length > 20) {
      newErrors.grade = 'Grade must be less than 20 characters';
    }
    
    // Skills validation
    if (!skills.trim()) {
      newErrors.skills = 'Skills are required';
    } else if (skills.trim().length > 500) {
      newErrors.skills = 'Skills must be less than 500 characters';
    }
    
    // Projects validation
    if (!projects.trim()) {
      newErrors.projects = 'Projects are required';
    } else if (projects.trim().length > 1000) {
      newErrors.projects = 'Projects description must be less than 1000 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSave = () => {
    if (validateForm()) {
      // In a real app, you would save the data here
      console.log('Saving education & skills data:', { educationData, skills, projects });
      alert('Changes saved successfully!');
    }
  };

  return (
    <div className="space-y-8">
      {/* Education Section */}
      <div className="space-y-4 bg-gray-50 p-6 rounded-lg">
        <h2 className="text-lg font-medium text-gray-900">Education</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              School/College <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={educationData.school}
              onChange={(e) => setEducationData({...educationData, school: e.target.value})}
              className={`mt-1 block w-full px-4 py-3 border ${errors.school ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
            />
            {errors.school && <p className="mt-1 text-sm text-red-600">{errors.school}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Highest Degree <span className="text-red-500">*</span>
            </label>
            <select
              value={educationData.degree}
              onChange={(e) => setEducationData({...educationData, degree: e.target.value})}
              className={`mt-1 block w-full px-4 py-3 border ${errors.degree ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
            >
              <option value="">Select Degree</option>
              {degrees.map(degree => (
                <option key={degree} value={degree}>{degree}</option>
              ))}
            </select>
            {errors.degree && <p className="mt-1 text-sm text-red-600">{errors.degree}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Course <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={educationData.course}
              onChange={(e) => setEducationData({...educationData, course: e.target.value})}
              className={`mt-1 block w-full px-4 py-3 border ${errors.course ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
            />
            {errors.course && <p className="mt-1 text-sm text-red-600">{errors.course}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Year of Completion <span className="text-red-500">*</span>
            </label>
            <select
              value={educationData.year}
              onChange={(e) => setEducationData({...educationData, year: e.target.value})}
              className={`mt-1 block w-full px-4 py-3 border ${errors.year ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
            >
              <option value="">Select Year</option>
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
            {errors.year && <p className="mt-1 text-sm text-red-600">{errors.year}</p>}
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Grade <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={educationData.grade}
              onChange={(e) => setEducationData({...educationData, grade: e.target.value})}
              className={`mt-1 block w-full px-4 py-3 border ${errors.grade ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
            />
            {errors.grade && <p className="mt-1 text-sm text-red-600">{errors.grade}</p>}
          </div>
        </div>
      </div>
      
      {/* Skills & Projects Section */}
      <div className="space-y-4 bg-gray-50 p-6 rounded-lg">
        <h2 className="text-lg font-medium text-gray-900">Skills & Projects</h2>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Skills <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={4}
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            className={`mt-1 block w-full px-4 py-3 border ${errors.skills ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
            placeholder="Enter skills separated by commas"
          />
          {errors.skills && <p className="mt-1 text-sm text-red-600">{errors.skills}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Projects <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={4}
            value={projects}
            onChange={(e) => setProjects(e.target.value)}
            className={`mt-1 block w-full px-4 py-3 border ${errors.projects ? 'border-red-500' : 'border-gray-300'} rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition duration-200 hover:border-primary-300`}
            placeholder="Describe your projects"
          />
          {errors.projects && <p className="mt-1 text-sm text-red-600">{errors.projects}</p>}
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

export default EducationSkillsTab;