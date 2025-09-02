import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, User, Calendar, Phone, Mail, HeartPulse, Heart, FileText, Info, 
  Activity, Droplet, Stethoscope, AlertTriangle, ClipboardCheck, Gauge, Shield, 
  Trash2, ChevronsUp, ChevronsDown, ChevronRight, ChevronDown, ChevronUp 
} from 'lucide-react';

export default function PatientDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  // Utility function to convert to title case
  const toTitleCase = (str) => {
    if (!str) return 'N/A';
    return str.toLowerCase().split(' ').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const profile = () => navigate('/profile');
  const dashboard = () => navigate('/dashboard');
  const assessmentForm = () => navigate('/assessment-form');
  const results = () => navigate('/results');
  const aboutpage = () => navigate('/about');

  // Format date of birth
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  // Format datetime
  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return 'N/A';
    const date = new Date(dateTimeString);
    return date.toLocaleString();
  };

  const handleDeletePatient = async () => {
    if (!patient?.patient_id) return;
    
    if (!window.confirm('Are you sure you want to delete this patient record? This action cannot be undone.')) {
      return;
    }

    try {
      setIsDeleting(true);
      setDeleteError(null);
      
      const response = await fetch(`http://localhost:8000/patient/delete/${patient.patient_id}`, {
        method: 'DELETE',
        credentials: 'include', // Include cookies for authentication
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to delete patient');
      }

      // Redirect to dashboard after successful deletion
      navigate('/dashboard', { state: { patientDeleted: true } });
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setIsDeleting(false);
    }
  };

  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        setLoading(true);
        const { patient_id } = state || {};
        
        if (!patient_id) {
          throw new Error('Patient ID not provided');
        }

        const patientRes = await fetch(`http://localhost:8000/patient/retrieve/id/${patient_id}`);
        
        if (!patientRes.ok) {
          throw new Error('Failed to fetch patient data');
        }
        
        const patientData = await patientRes.json();
        setPatient(patientData);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    const fetchPredictionData = async () => {
      try {
        setLoading(true);
        const { patient_id } = state || {};
        
        if (!patient_id) {
          throw new Error('Patient ID not provided');
        }

        const predictionRes = await fetch(`http://localhost:8000/predictions/patient/${patient_id}`);
        
        if (!predictionRes.ok) {
          throw new Error('Failed to fetch prediction data');
        }
        
        const predictionData = await predictionRes.json();
        setPrediction(predictionData);

      } catch (err) {
        console.error('Error fetching prediction:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPatientData();
    fetchPredictionData();
  }, [state]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-500">{error}</p>
        <button 
          onClick={() => navigate(-1)}
          className="ml-4 px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
        >
          Go Back
        </button>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Patient data not found. Please go back to the dashboard.</p>
        <button 
          onClick={() => navigate(-1)}
          className="ml-4 px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
        >
          Go Back
        </button>
      </div>
    );
  }

  // Get appropriate icon and color based on risk level
  const getRiskLevelIcon = (riskLevel) => {
    switch (riskLevel?.toLowerCase()) {
      case 'high':
        return { icon: <AlertTriangle className="h-5 w-5 text-red-500" />, color: 'text-red-500' };
      case 'medium':
        return { icon: <AlertTriangle className="h-5 w-5 text-yellow-500" />, color: 'text-yellow-500' };
      case 'low':
        return { icon: <Shield className="h-5 w-5 text-green-500" />, color: 'text-green-500' };
      default:
        return { icon: <Gauge className="h-5 w-5 text-gray-500" />, color: 'text-gray-500' };
    }
  };

  const riskLevelIcon = getRiskLevelIcon(prediction?.risk_level);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm p-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Heart className="text-red-500 h-6 w-6" fill="currentColor" />
            <h1 className="text-xl font-semibold text-gray-800">CardioScan</h1>
          </div>
          <div className="flex items-center space-x-3">
            <button className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-700" onClick={profile}>
              <User className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-col min-h-screen bg-gray-50 p-4 pb-20">
        <div className="flex items-center mb-6">
          <button 
            onClick={() => navigate(-1)}
            className="mr-4 p-2 rounded-full hover:bg-gray-200"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-800">Patient Details</h1>
        </div>

        {/* Patient Information Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 relative">
          <div className="flex items-center mb-4">
            <div className="bg-blue-100 p-3 rounded-full mr-4">
              <User className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">{patient.full_name}</h2>
              <p className="text-sm text-gray-500">ID: {patient.patient_id}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-gray-500 mr-2" />
              <div>
                <p className="text-sm text-gray-500">Age</p>
                <p className="font-medium">{patient.age}</p>
              </div>
            </div>

            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-gray-500 mr-2" />
              <div>
                <p className="text-sm text-gray-500">Date of Birth</p>
                <p className="font-medium">{formatDate(patient.date_of_birth)}</p>
              </div>
            </div>

            <div className="flex items-center">
              <User className="h-5 w-5 text-gray-500 mr-2" />
              <div>
                <p className="text-sm text-gray-500">Gender</p>
                <p className="font-medium capitalize">{patient.gender}</p>
              </div>
            </div>

            <div className="flex items-center">
              <Phone className="h-5 w-5 text-gray-500 mr-2" />
              <div>
                <p className="text-sm text-gray-500">Contact</p>
                <p className="font-medium">{patient.contact_number}</p>
              </div>
            </div>

            <div className="flex items-center">
              <Mail className="h-5 w-5 text-gray-500 mr-2" />
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{patient.email}</p>
              </div>
            </div>

            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-gray-500 mr-2" />
              <div>
                <p className="text-sm text-gray-500">Created At</p>
                <p className="font-medium">{formatDateTime(patient.created_at)}</p>
              </div>
            </div>

            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-gray-500 mr-2" />
              <div>
                <p className="text-sm text-gray-500">Recorded At</p>
                <p className="font-medium">{formatDateTime(patient.recorded_at)}</p>
              </div>
            </div>
          </div>

          {/* Medical Information Section */}
          <div className="border-t pt-4">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <HeartPulse className="h-5 w-5 text-red-500 mr-2" />
              Medical Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center">
                <Activity className="h-5 w-5 text-gray-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Blood Pressure</p>
                  <p className="font-medium">{patient.blood_pressure || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-center">
                <Droplet className="h-5 w-5 text-gray-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Cholesterol</p>
                  <p className="font-medium">{patient.cholesterol || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-center">
                <Stethoscope className="h-5 w-5 text-gray-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Fasting Blood Sugar</p>
                  <p className="font-medium">
                    {patient.fasting_blood_sugar !== undefined 
                      ? (patient.fasting_blood_sugar ? 'Yes' : 'No') 
                      : 'N/A'}
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <Activity className="h-5 w-5 text-gray-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Resting ECG</p>
                  <p className="font-medium">{toTitleCase(patient.resting_ecg) || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-center">
                <HeartPulse className="h-5 w-5 text-gray-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Max Heart Rate</p>
                  <p className="font-medium">{patient.max_heart_rate || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-center">
                <HeartPulse className="h-5 w-5 text-gray-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Chest Pain Type</p>
                  <p className="font-medium">{toTitleCase(patient.chest_pain_type) || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-center">
                <HeartPulse className="h-5 w-5 text-gray-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Exercise Angina</p>
                  <p className="font-medium">
                    {patient.exercise_angina !== undefined 
                      ? (patient.exercise_angina ? 'Yes' : 'No') 
                      : 'N/A'}
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <Activity className="h-5 w-5 text-gray-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Oldpeak</p>
                  <p className="font-medium">{patient.oldpeak || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-center">
                <Activity className="h-5 w-5 text-gray-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">ST Slope</p>
                  <p className="font-medium">{toTitleCase(patient.st_slope) || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-center">
                <HeartPulse className="h-5 w-5 text-gray-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Num Major Vessels</p>
                  <p className="font-medium">{patient.num_major_vessels || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-center">
                <HeartPulse className="h-5 w-5 text-gray-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Thalassemia</p>
                  <p className="font-medium">{toTitleCase(patient.thalassemia) || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Delete button - positioned at bottom right */}
          <button
            onClick={handleDeletePatient}
            disabled={isDeleting}
            className="absolute bottom-4 right-4 flex items-center px-4 py-2 bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDeleting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600 mr-2"></div>
                Deleting...
              </>
            ) : (
              <>
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Patient
              </>
            )}
          </button>
        </div>

        {/* Prediction Information Section */}
        {prediction && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <ClipboardCheck className="h-5 w-5 text-blue-500 mr-2" />
              Prediction Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center">
                <FileText className="h-5 w-5 text-gray-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Prediction ID</p>
                  <p className="font-medium">{prediction.prediction_id || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="h-5 w-5 flex items-center justify-center mr-2">
                  {prediction.prediction_label === 'Positive' ? (
                    <ChevronsUp className="h-5 w-5 text-red-500" />
                  ) : (
                    <ChevronsDown className="h-5 w-5 text-green-500" />
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-500">Prediction Label</p>
                  <p className={`font-medium ${
                    prediction.prediction_label === 'Positive' ? 'text-red-500' : 'text-green-500'
                  }`}>
                    {prediction.prediction_label || 'N/A'}
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="h-5 w-5 flex items-center justify-center mr-2">
                  {riskLevelIcon.icon}
                </div>
                <div>
                  <p className="text-sm text-gray-500">Risk Level</p>
                  <p className={`font-medium ${riskLevelIcon.color}`}>
                    {prediction.risk_level || 'N/A'}
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <Gauge className="h-5 w-5 text-gray-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Model Used</p>
                  <p className="font-medium">{prediction.model_used || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-center">
                <Shield className="h-5 w-5 text-gray-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Confidence Score</p>
                  <p className="font-medium">
                    {prediction.confidence_score ? 
                      `${(prediction.confidence_score ).toFixed(1)}%` : 'N/A'}
                  </p>
                </div>
              </div>

              
            </div>
          </div>
        )}

        {deleteError && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
              <p className="text-red-700">{deleteError}</p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 fixed bottom-0 w-full">
        <div className="flex justify-around">
          <button className="py-3 flex flex-col items-center text-gray-500 hover:text-red-600 transition-colors duration-200" onClick={dashboard}>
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