import { useState, useEffect } from 'react';
import { 
  Heart, Activity, Award, Calendar, User, ArrowRight, FileText, Info, 
  Eye, Trash2, Edit, Filter, ArrowUpDown, Search, X 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadingPredictions, setLoadingPredictions] = useState({});
  const [predictionCache, setPredictionCache] = useState({});

  // Handle patient row clicks - simplified to just pass patient_id
  const handlePatientClick = (patient) => {
    navigate(`/PatientDetails`, {
      state: {
        patient_id: patient.patient_id
      }
    });
  };
  
  // Filter states
  const [filters, setFilters] = useState({
    firstName: '',
    lastName: '',
    riskLevel: '',
    age: '',
    gender: '',
    showFilters: false
  });

  useEffect(() => {
    const fetchPatientsAndPredictions = async () => {
      try {
        const userId = localStorage.getItem("user_id");
        const patientRes = await fetch(`http://localhost:8000/patient/retrieve/${userId}`);
        if (!patientRes.ok) throw new Error("Failed to fetch patients");
  
        const patientData = await patientRes.json();
        const patientList = Array.isArray(patientData) ? patientData : [patientData];
  
        // Fetch predictions for each patient
        const patientsWithPredictions = await Promise.all(
          patientList.map(async (patient) => {
            try {
              setLoadingPredictions(prev => ({ ...prev, [patient.patient_id]: true }));
              const response = await fetch(`http://localhost:8000/predictions/patient/${patient.patient_id}`);
              
              if (!response.ok) {
                if (response.status === 404) {
                  return { ...patient, prediction: null }; // No prediction found
                }
                throw new Error(`HTTP error! status: ${response.status}`);
              }
              
              const prediction = await response.json();
              return { ...patient, ...prediction };
            } catch (error) {
              console.error(`Error fetching prediction for patient ${patient.patient_id}:`, error);
              return { ...patient, prediction: null };
            } finally {
              setLoadingPredictions(prev => ({ ...prev, [patient.patient_id]: false }));
            }
          })
        );
  
        setPatients(patientsWithPredictions);
      } catch (error) {
        console.error("Error loading dashboard:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
  
    fetchPatientsAndPredictions();
  }, []);

  // Filter patients based on filter criteria
  const filteredPatients = patients.filter(patient => {
    const fullName = patient.full_name?.toLowerCase() || '';
    const [firstName, lastName] = fullName.split(' ');
    
    return (
      (filters.firstName === '' || firstName?.includes(filters.firstName.toLowerCase())) &&
      (filters.lastName === '' || lastName?.includes(filters.lastName.toLowerCase())) &&
      (filters.gender === '' || patient.gender?.toLowerCase() === filters.gender.toLowerCase()) &&
      (filters.age === '' || patient.age?.toString() === filters.age) &&
      (filters.riskLevel === '' || patient.risk_level?.toLowerCase() === filters.riskLevel.toLowerCase())
  )});

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const resetFilters = () => {
    setFilters({
      firstName: '',
      lastName: '',
      riskLevel: '',
      age: '',
      gender: '',
      showFilters: false
    });
  };

  const toggleFilters = () => {
    setFilters(prev => ({
      ...prev,
      showFilters: !prev.showFilters
    }));
  };

  const profile = () => navigate('/profile');
  const assessmentForm = () => navigate('/assessment-form');
  const results = () => navigate('/results');
  const aboutpage = () => navigate('/about');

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

      {/* Main Content */}
      <main className="flex-1 p-4">
        {/* Welcome Section */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Welcome back, {localStorage.getItem("first_name")?.toUpperCase() || ""} {localStorage.getItem("last_name")?.toUpperCase() || ""}</h2>
          <p className="text-gray-600">Here's your Patients List</p>
        </div>

        {/* Patient Table */}
        <div className="bg-white rounded-lg shadow-md p-5 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-800">Patient List</h3>
            <div className="flex items-center space-x-2">
              <button 
                className="flex items-center text-gray-500 hover:text-gray-700"
                onClick={toggleFilters}
              >
                <Filter className="h-5 w-5 mr-1" />
                {filters.showFilters ? 'Hide Filters' : 'Filters'}
              </button>
              <button 
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center"
                onClick={assessmentForm}
              >
                Take New Assessment
                <ArrowRight className="ml-1 h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Filter Panel */}
          {filters.showFilters && (
            <div className="bg-gray-50 p-4 rounded-md mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={filters.firstName}
                    onChange={handleFilterChange}
                    placeholder="Filter by first name"
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={filters.lastName}
                    onChange={handleFilterChange}
                    placeholder="Filter by last name"
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Risk Level</label>
                  <select
                    name="riskLevel"
                    value={filters.riskLevel}
                    onChange={handleFilterChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="">All Risk Levels</option>
                    <option value="low">Low</option>
                    <option value="moderate">Moderate</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                  <input
                    type="number"
                    name="age"
                    value={filters.age}
                    onChange={handleFilterChange}
                    placeholder="Filter by age"
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select
                    name="gender"
                    value={filters.gender}
                    onChange={handleFilterChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="">All Genders</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button
                    onClick={resetFilters}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md text-sm font-medium"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Patient Table */}
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex justify-center items-center py-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                <span className="ml-2">Loading patients...</span>
              </div>
            ) : error ? (
              <div className="text-red-500 text-center py-4">
                {error}
              </div>
            ) : filteredPatients.length === 0 ? (
              <div className="text-center py-4 text-gray-500">
                No patients found matching your criteria
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 text-sm">
                    <th className="p-3 text-left">Patient ID</th>
                    <th className="p-3 text-left">Name</th>
                    <th className="p-3 text-left">Age</th>
                    <th className="p-3 text-left">Gender</th>
                    <th className="p-3 text-left">Contact</th>
                    <th className="p-3 text-left">Created At</th>
                    <th className="p-3 text-left">Prediction</th>
                    <th className="p-3 text-left">Risk Level</th>
                    <th className="p-3 text-left">Confidence</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPatients.map((patient) => (
                    <tr 
                      key={patient.patient_id} 
                      className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                      onClick={() => handlePatientClick(patient)}
                    >
                      <td className="p-3">{patient.patient_id}</td>
                      <td className="p-3">{patient.full_name}</td>
                      <td className="p-3">{patient.age}</td>
                      <td className="p-3">{patient.gender}</td>
                      <td className="p-3">{patient.contact_number}</td>
                      <td className="p-3">
                        {new Date(patient.created_at).toLocaleString()}
                      </td>
                      <td className="p-3">{patient.prediction_label || 'N/A'}</td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          patient.risk_level?.toLowerCase() === 'high' ? 'bg-red-100 text-red-800' :
                          patient.risk_level?.toLowerCase() === 'moderate' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {patient.risk_level || 'N/A'}
                        </span>
                      </td>
                      <td className="p-3">
                        {patient.confidence_score ? `${(patient.confidence_score ).toFixed(1)}%` : 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 fixed bottom-0 w-full">
        <div className="flex justify-around">
          <button className="py-3 flex flex-col items-center text-red-500">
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