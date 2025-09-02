import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Edit2, Mail, BadgeCheck, Shield, Heart, LogOut } from 'lucide-react';
import {  Activity, Award, Calendar, Settings, ArrowRight,ArrowLeft, Bell, FileText, Info, logOut } from 'lucide-react';
import axios from 'axios';

export default function UserProfile() {
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const [userData, setUserData] = useState({
    email: '',
    username: '',
    full_name: '',
    role: ''
  });
  // const profile = () => {
  //   navigate('/profile');
  // };
  const assessmentForm = () => {
    navigate('/assessment-form');
  };
  const editProfile = () => {
    navigate('/editProfile');
  };
  const results = () => {
    navigate('/results');
  };
  const aboutpage = () => {
    navigate('/about');
  };
  const dashboard = () => {
    navigate('/dashboard');
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      const token = localStorage.getItem('token');
      
      // Call logout API
      await axios.post('http://your-api-url.com/logout', {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
// Clear all client-side storage
      localStorage.removeItem('token');
      localStorage.removeItem('user_id');
      localStorage.removeItem('email');
      localStorage.removeItem('username');
      localStorage.removeItem('first_name');
      localStorage.removeItem('last_name');
      localStorage.removeItem('role');

      // Clear any session storage if used
      sessionStorage.clear();

      // Redirect to login page
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
      // Even if API fails, clear client-side data
      localStorage.clear();
      navigate('/');
    }  
    
    finally {
      setIsLoggingOut(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('user_id');

    if (!token || !userId) {
      navigate('/');
      return;
    }
  // Set user data from localStorage
  setUserData({
    email: localStorage.getItem('email') || '',
    username: localStorage.getItem('username') || '',
    full_name: `${localStorage.getItem('first_name') || ''} ${localStorage.getItem('last_name') || ''}`.trim(),
    role: localStorage.getItem('role') || ''
  });


    if (!token || !userId) {
      navigate('/');
      return;
    }

  //   setUserData({
  //     email,
  //     username,
  //     full_name: `${firstName} ${lastName}`.trim(),
  //     role
  //   });
  // }, [navigate]);

  // Setup beforeunload handler for when window/tab closes
  const handleBeforeUnload = () => {
    if (localStorage.getItem('token')) {
      // Use Beacon API for more reliable sending
      const headers = {
        type: 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`
      };
      const blob = new Blob([JSON.stringify({})], headers);
      navigator.sendBeacon('http://your-api-url.com/logout', blob);
    }
  };

  window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [navigate]);


  const handleEditProfile = () => {
    navigate('/editProfile');
  };

  const goToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
     
      <header className="bg-white shadow-sm py-4 px-4">
  <div className="flex justify-between items-center">
    <div className="flex items-center space-x-4">
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)}
        className="p-2 rounded-full hover:bg-gray-200"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      
      {/* CardioScan Logo and Name */}
      <div className="flex items-center space-x-2">
        <Heart className="text-red-500 h-6 w-6" fill="currentColor" />
        <h1 className="text-xl font-bold text-gray-800">CardioScan</h1>
      </div>
    </div>
    
    {/* Profile Management Buttons */}
    <div className="flex items-center space-x-2">
      <button
        onClick={handleEditProfile}
        className="flex items-center px-3 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-md transition-colors"
        aria-label="Edit profile"
      >
        <Edit2 className="h-4 w-4 mr-1" />
        <span>Edit Profile</span>
      </button>
      
      <button
        onClick={handleLogout}
        className="flex items-center px-3 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-md transition-colors"
        aria-label="Log out"
      >
        <LogOut className="h-4 w-4 mr-1" />
        <span>Logout</span>
      </button>
    </div>
  </div>
</header>
      {/* Profile Info */}
      <div className="bg-white shadow-md rounded-lg mx-4 mt-4 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4">
          <div className="flex items-center space-x-4">
            <div className="h-20 w-20 rounded-full bg-white flex items-center justify-center shadow-md">
              <User className="h-10 w-10 text-gray-400" />
            </div>
            <div className="text-white">
              <h2 className="text-xl font-bold">{userData.full_name}</h2>
              <p className="text-blue-100">Username: {userData.username}</p>
              <p className="text-blue-100">Role: {userData.role}</p>
            </div>
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-sm font-medium text-gray-500 mb-3">USER DETAILS</h3>
          <div className="space-y-4">
            <div className="flex items-center text-gray-700">
              <Mail className="h-4 w-4 mr-3 text-gray-400" />
              <span>{userData.email}</span>
            </div>
            <div className="flex items-center text-gray-700">
              <BadgeCheck className="h-4 w-4 mr-3 text-gray-400" />
              <span>{userData.username}</span>
            </div>
            <div className="flex items-center text-gray-700">
              <User className="h-4 w-4 mr-3 text-gray-400" />
              <span>{userData.full_name}</span>
            </div>
            <div className="flex items-center text-gray-700">
              <Shield className="h-4 w-4 mr-3 text-gray-400" />
              <span>{userData.role}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="grid grid-cols-2 py-1">
          <button className="py-3 flex flex-col items-center text-gray-500" onClick={goToDashboard}>
            <Heart className="h-6 w-6" />
            <span className="text-xs mt-1">Home</span>
          </button>
          <button className="py-3 flex flex-col items-center text-red-500">
            <Shield className="h-6 w-6" />
            <span className="text-xs mt-1">Profile</span>
          </button>
        </div>
      </div>
   
     
  {/* Bottom Navigation */}
  <nav className="bg-white border-t border-gray-200 fixed bottom-0 w-full">
        <div className="flex justify-around">
          <button className="py-3 flex flex-col items-center  text-gray-500 hover:text-red-600 transition-colors duration-200" onClick={dashboard}>
            <Activity className="h-6 w-6" />
            <span className="text-xs mt-1">Dashboard</span>
          </button>
          
        
          <button
            className="py-3 flex flex-col items-center text-gray-500 hover:text-pink-600 transition-colors duration-200"
            onClick={assessmentForm}
          >
            <div className="h-10 w-10 rounded-full hover:bg-pink-50 flex items-center justify-center transition-colors duration-200">
              <Heart className="h-6 w-6" />
            </div>
            <span className="text-xs font-medium">Assessment</span>
          </button>

          <button
            className="py-3 flex flex-col items-center text-gray-500 hover:text-red-600 transition-colors duration-200"
            onClick={results}
          >
            <div className="h-10 w-10 rounded-full hover:bg-red-50 flex items-center justify-center transition-colors duration-200">
              <FileText className="h-6 w-6" />
            </div>
            <span className="text-xs font-medium">Reports</span>
          </button>
          <button
            className="py-3 flex flex-col items-center text-gray-500 hover:text-purple-600 transition-colors duration-200"
            onClick={aboutpage}
          >
            <div className="h-10 w-10 rounded-full hover:bg-red-50 flex items-center justify-center transition-colors duration-200">
              <Info className="h-6 w-6" />
            </div>
            <span className="text-xs font-medium">About Us</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
  
