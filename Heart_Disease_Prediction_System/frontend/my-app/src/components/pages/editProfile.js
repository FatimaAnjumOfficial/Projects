import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Activity, Mail, BadgeCheck, Shield, ArrowLeft } from 'lucide-react';
import axios from 'axios';

export default function EditProfile() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("user_id"); // Fixed this line
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    first_name: '',
    last_name: '',
    role: ''
  });

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token || !userId) {
          navigate('/profile');
          return;
        }

        const response = await axios.get(`http://localhost:8000/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (response.data) {
          setFormData({
            email: response.data.email || '',
            username: response.data.username || '',
            first_name: response.data.first_name || '',
            last_name: response.data.last_name || '',
            role: response.data.role || 'patient'
          });
        }
      } catch (error) {
        console.error('Error loading user data:', error);
        // Don't navigate automatically on error - let user decide
      }
    };

    loadUserData();
  }, [userId, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.email || !formData.username) {
      alert('Email and username are required');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const token = localStorage.getItem('token');
      const response = await axios.patch(
        `http://localhost:8000/users/${userId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      // Update local storage only if API call succeeded
      if (response.data) {
        localStorage.setItem('email', formData.email);
        localStorage.setItem('username', formData.username);
        localStorage.setItem('first_name', formData.first_name);
        localStorage.setItem('last_name', formData.last_name);
        localStorage.setItem('role', formData.role);
        
        // Only navigate after successful update
        navigate('/profile');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      alert(`Failed to update profile: ${error.response?.data?.message || error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white shadow-sm py-4 px-4">
        <div className="flex justify-between items-center">
          <button 
            onClick={() => navigate('/profile')}
            className="flex items-center text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft className="h-5 w-5 mr-1" />
            <span>Back</span>
          </button>
          <h1 className="text-xl font-bold text-gray-800">Edit Profile</h1>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`px-3 py-1 rounded-md ${
              isSubmitting ? 'bg-gray-300' : 'bg-blue-500 hover:bg-blue-600'
            } text-white`}
          >
            {isSubmitting ? 'Saving...' : 'Save'}
          </button>
        </div>
      </header>

      {/* Profile Form */}
      <div className="bg-white shadow-md rounded-lg mx-4 mt-4 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4">
          <div className="flex items-center space-x-4">
            <div className="h-20 w-20 rounded-full bg-white flex items-center justify-center shadow-md">
              <User className="h-10 w-10 text-gray-400" />
            </div>
            <div className="text-white">
              <h2 className="text-xl font-bold">
                {formData.first_name} {formData.last_name}
              </h2>
              <p className="text-blue-100">Username: {formData.username}</p>
              <p className="text-blue-100">Role: {formData.role}</p>
            </div>
          </div>
        </div>

        <div className="p-4">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-500 mb-1">Email*</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="border border-gray-300 rounded-md p-2"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-500 mb-1">Username*</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="border border-gray-300 rounded-md p-2"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-500 mb-1">First Name</label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                className="border border-gray-300 rounded-md p-2"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-500 mb-1">Last Name</label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                className="border border-gray-300 rounded-md p-2"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-500 mb-1">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="border border-gray-300 rounded-md p-2"
              >
                
                <option value="Doctor">Doctor</option>
                <option value="Healthcare Professional">Healthcare Professional</option>
              </select>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 fixed bottom-0 w-full">
        <div className="flex justify-around">
          <button 
            className="py-3 flex flex-col items-center text-gray-500 hover:text-red-600 transition-colors duration-200"
            onClick={() => navigate('/dashboard')}
          >
            <Activity className="h-6 w-6" />
            <span className="text-xs mt-1">Dashboard</span>
          </button>
          <button 
            className="py-3 flex flex-col items-center text-red-500"
            onClick={() => navigate('/profile')}
          >
            <Shield className="h-6 w-6" />
            <span className="text-xs mt-1">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}