import {
  Heart,
  UserRound,
  ShieldCheck,
  Check,
  Star,
  Award,
  Activity,
  Calendar,
  Settings,
  ArrowRight,
  Bell,
  FileText,
  Info,
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';
const AboutUs = () => {
  const navigate = useNavigate();
  
  const assessmentForm = () => {
    navigate('/assessment-form');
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
  return (
    <div className="max-w-full mx-auto p-4 bg-gray-50 min-h-screen font-sans text-gray-800">
      {/* Hero Section */}
      <div className="bg-red-600 text-white rounded-lg p-8 mb-8 text-center shadow-lg">
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-white">Cardio</span>
          <span className="text-gray-100">Scan</span>
        </h1>
        <p className="text-xl text-red-100">Your AI-Powered Partner in Predictive Heart Health</p>
      </div>

      {/* Mission Section */}
      <div className="bg-white rounded-lg p-6 mb-6 shadow-md border border-red-100 hover:shadow-lg transition duration-300">
        <h2 className="flex items-center text-2xl font-semibold mb-4 text-red-600">
          <Heart className="h-6 w-6 mr-3 text-red-500" /> 
          Our Mission
        </h2>
        <p className="text-gray-700 leading-relaxed">
          CardioScan is on a mission to revolutionize heart disease detection using AI.
          We aim to bring early, accurate, and accessible heart health prediction to
          individuals, doctors, and researchers worldwide.
        </p>
      </div>

      {/* Who We Are Section */}
      <div className="bg-white rounded-lg p-6 mb-6 shadow-md border border-red-100 hover:shadow-lg transition duration-300">
        <h2 className="flex items-center text-2xl font-semibold mb-4 text-red-600">
          <UserRound className="h-6 w-6 mr-3 text-red-500" /> 
          Who We Are
        </h2>
        <p className="text-gray-700 leading-relaxed">
          We are a team of healthcare professionals, engineers, and data scientists
          driven to stop heart disease before it starts. With intelligent algorithms
          and real-world data, CardioScan delivers meaningful predictions that save lives.
        </p>
      </div>

      {/* What We Do Section */}
      <div className="bg-white rounded-lg p-6 mb-6 shadow-md border border-red-100 hover:shadow-lg transition duration-300">
        <h2 className="flex items-center text-2xl font-semibold mb-4 text-red-600">
          <Star className="h-6 w-6 mr-3 text-red-500" /> 
          What We Do
        </h2>
        <ul className="pl-6 space-y-2">
          <li className="text-gray-700"><strong className="text-red-600">Predict Risks:</strong> AI models analyze cholesterol, BP, age, habits & more.</li>
          <li className="text-gray-700"><strong className="text-red-600">Assist Professionals:</strong> Fast, AI-supported decisions for doctors.</li>
          <li className="text-gray-700"><strong className="text-red-600">Raise Awareness:</strong> Informative insights about prevention and heart health.</li>
          <li className="text-gray-700"><strong className="text-red-600">Enable Early Action:</strong> Spot threats early. Improve outcomes. Save lives.</li>
        </ul>
      </div>

      {/* Our Vision Section */}
      <div className="bg-white rounded-lg p-6 mb-6 shadow-md border border-red-100 hover:shadow-lg transition duration-300">
        <h2 className="flex items-center text-2xl font-semibold mb-4 text-red-600">
          <Award className="h-6 w-6 mr-3 text-red-500" /> 
          Our Vision
        </h2>
        <p className="text-gray-700 leading-relaxed">
          We envision a world where no life is lost to undiagnosed heart disease.
          Through innovation and empathy, CardioScan is shaping a healthier, data-driven future.
        </p>
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-white rounded-lg p-6 mb-6 shadow-md border border-red-100 hover:shadow-lg transition duration-300">
        <h2 className="flex items-center text-2xl font-semibold mb-4 text-red-600">
          <ShieldCheck className="h-6 w-6 mr-3 text-red-500" /> 
          Why Choose Us?
        </h2>
        <ul className="space-y-3">
          <li className="flex items-start">
            <Check className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
            <span className="text-gray-700">Ultra-Accurate Predictions</span>
          </li>
          <li className="flex items-start">
            <Check className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
            <span className="text-gray-700">Intuitive User Interface</span>
          </li>
          <li className="flex items-start">
            <Check className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
            <span className="text-gray-700">Strong Data Security</span>
          </li>
          <li className="flex items-start">
            <Check className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
            <span className="text-gray-700">Constant AI Enhancements</span>
          </li>
          <li className="flex items-start">
            <Check className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
            <span className="text-gray-700">Trusted by Medical Experts</span>
          </li>
        </ul>
      </div>
       {/* Bottom Navigation - fixed at bottom */}
<nav className="bg-white border-t border-gray-200 w-full shadow-lg">
  <div className="flex justify-around">
    {/* Dashboard Button - hover should turn purple */}
    <button
      className="py-3 flex flex-col items-center text-gray-500 hover:text-purple-600 transition-colors duration-200"
      onClick={dashboard}
    >
      <div className="h-10 w-10 rounded-full hover:bg-purple-50 flex items-center justify-center">
        <Activity className="h-6 w-6" />
      </div>
      <span className="text-xs font-medium">Dashboard</span>
    </button>

    

    {/* Assessment Button - unchanged */}
    <button
      className="py-3 flex flex-col items-center text-gray-500 hover:text-pink-600 transition-colors duration-200"
      onClick={assessmentForm}
    >
      <div className="h-10 w-10 rounded-full hover:bg-pink-50 flex items-center justify-center">
        <Heart className="h-6 w-6" />
      </div>
      <span className="text-xs font-medium">Assessment</span>
    </button>

    {/* Reports Button  */}
    <button
      className="py-3 flex flex-col items-center text-gray-500 hover:text-red-600 transition-colors duration-200"
      onClick={results}
    >
      <div className="h-10 w-10 rounded-full hover:bg-red-50 flex items-center justify-center">
        <FileText className="h-6 w-6" />
      </div>
      <span className="text-xs font-medium">Reports</span>
    </button>
    {/* About Us Button - active red style */}
    <button
      className="py-3 flex flex-col items-center text-red-600 transition-colors duration-200"
      onClick={aboutpage}
    >
      <div className="h-10 w-10 rounded-full bg-red-50 flex items-center justify-center">
        <Info className="h-6 w-6" />
      </div>
      <span className="text-xs font-medium">About Us</span>
    </button>
  </div>
</nav>

    
      {/* Footer */}
      <div className="text-center py-6 text-gray-500 text-sm">
        <p>© 2025 CardioScan. All rights reserved.</p>
      </div>
     
      

    </div>
  );
};

export default AboutUs;