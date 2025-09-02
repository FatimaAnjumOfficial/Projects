import { Routes, Route } from 'react-router-dom';
import Dashboard from '../components/pages/Dashboard';
import Login from '../components/pages/Login';
import AssessmentForm from '../components/pages/AssessmentForm';
import Results from '../components/pages/Results';
import Profile from '../components/pages/profile';
import AboutUs from '../components/pages/About';
import Error from '../components/pages/Error';
import ForgotPassword from '../components/pages/ForgotPassword';
import EditProfile from '../components/pages/editProfile';
import PatientDetails from '../components/pages/PatientDetails';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/assessment-form" element={<AssessmentForm />} />
      <Route path="/results" element={<Results />} /> 
      <Route path="/profile" element={<Profile />} /> 
      <Route path="/about" element={<AboutUs />} /> 
      <Route path="/error" element={<Error />} /> 
      <Route path="/forgotpassword" element={<ForgotPassword />} /> 
      <Route path="/editProfile" element={<EditProfile />} />
      <Route path="/PatientDetails" element={<PatientDetails/>} />
      
    </Routes>
  );
};

export default AppRoutes;
