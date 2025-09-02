import { useEffect, useState } from 'react';
import { Download, ArrowLeft, Activity, FileText, Info, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ResultsScreenEnhanced() {
  const navigate = useNavigate();
  const [resultData, setResultData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [noPrediction, setNoPrediction] = useState(false);

  // Fetch prediction when component mounts
  const patientId = localStorage.getItem("patient_id");
  
  useEffect(() => {
    if (!patientId) {
      setNoPrediction(true);
      setLoading(false);
      return;
    }

    async function fetchPrediction() {
      try {
        const response = await fetch(`http://localhost:8000/predict/${patientId}`, {
          method: 'POST',
        });
        
        if (!response.ok) {
          throw new Error("Failed to fetch prediction");
        }
        
        const data = await response.json();
        setResultData(data);
      } catch (error) {
        console.error("Error fetching prediction:", error);
        setNoPrediction(true);
      } finally {
        setLoading(false);
      }
    }
    fetchPrediction();
  }, [patientId]);

  const getRiskGradient = (category) => {
    switch (category) {
      case 'Low': return 'from-green-500 to-green-600';
      case 'Moderate': return 'from-yellow-500 to-yellow-600';
      case 'High': return 'from-red-500 to-red-600';
      default: return 'from-blue-500 to-blue-600';
    }
  };

  const profile = () => navigate('/profile');
  const assessmentForm = () => navigate('/assessment-form');
  const results = () => navigate('/results');
  const aboutpage = () => navigate('/about');
  const dashboard = () => navigate('/dashboard');

  const handleDownload = async () => {
    try {
      const res = await fetch(`http://localhost:8000/prediction/report/${resultData.prediction_id}`);
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `report_${resultData.prediction_id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Failed to download report:", error);
    }
  };

  if (loading) return <div className="p-4 text-center text-gray-600">Loading prediction...</div>;
  
  if (noPrediction || !resultData) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-50">
        <header className="bg-white shadow-md p-4">
          <div className="flex items-center">
            <button 
              onClick={() => navigate(-1)} 
              className="mr-2 p-1 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="h-6 w-6 text-blue-600" />
            </button>
            <h1 className="text-xl font-bold text-gray-800">Heart Health Results</h1>
          </div>
        </header>

        <main className="p-4 pb-16 flex flex-col items-center justify-center h-[calc(100vh-120px)]">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
            <div className="text-gray-400 mb-4">
              <FileText className="h-12 w-12 mx-auto" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">No Prediction Found</h2>
            <p className="text-gray-600 mb-6">
              {!patientId 
                ? "No patient ID found. Please complete an assessment first."
                : "We couldn't find any prediction results for your account."}
            </p>
            <button
              onClick={assessmentForm}
              className="w-full flex items-center justify-center p-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md"
            >
              <Heart className="h-5 w-5 mr-2" />
              <span className="font-medium">
                Take Assessment
              </span>
            </button>
          </div>
        </main>

        {/* Bottom Navigation */}
        <nav className="bg-white border-t border-gray-200 w-full shadow-lg fixed bottom-0">
          <div className="flex justify-around">
            <button
              className="py-3 flex flex-col items-center text-gray-500 hover:text-purple-600 transition-colors duration-200"
              onClick={dashboard}
            >
              <div className="h-10 w-10 rounded-full hover:bg-purple-50 flex items-center justify-center">
                <Activity className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium">Dashboard</span>
            </button>

            <button
              className="py-3 flex flex-col items-center text-gray-500 hover:text-purple-600 transition-colors duration-200"
              onClick={aboutpage}
            >
              <div className="h-10 w-10 rounded-full hover:bg-purple-50 flex items-center justify-center">
                <Info className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium">About Us</span>
            </button>

            <button
              className="py-3 flex flex-col items-center text-gray-500 hover:text-pink-600 transition-colors duration-200"
              onClick={assessmentForm}
            >
              <div className="h-10 w-10 rounded-full hover:bg-pink-50 flex items-center justify-center">
                <Heart className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium">Assessment</span>
            </button>

            <button
              className="py-3 flex flex-col items-center text-red-600 transition-colors duration-200"
              onClick={results}
            >
              <div className="h-10 w-10 rounded-full bg-red-50 flex items-center justify-center">
                <FileText className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium">Reports</span>
            </button>
          </div>
        </nav>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-50">
      <header className="bg-white shadow-md p-4">
        <div className="flex items-center">
          <button className="mr-2 p-1 rounded-full hover:bg-gray-100 transition-colors">
            <ArrowLeft className="h-6 w-6 text-blue-600" />
          </button>
          <h1 className="text-xl font-bold text-gray-800">Heart Health Results</h1>
        </div>
      </header>

      <main className="p-4 pb-16">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6 border-t-4 border-blue-500 transition-all hover:shadow-xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Prediction Summary</h2>
            <span className="text-sm font-medium bg-blue-100 text-blue-800 py-1 px-3 rounded-full">
              {new Date(resultData.created_at).toLocaleDateString()}
            </span>
          </div>

          <div className="flex items-center mb-6">
            <div className={`relative p-6 rounded-full bg-gradient-to-br ${getRiskGradient(resultData.risk_level)} mr-6 shadow-lg`}>
              <span className="text-3xl font-bold text-white">
                {Math.round(resultData.confidence_score)}%
              </span>
            </div>
            <div>
              <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold ${
                resultData.risk_level === 'Low' ? 'bg-green-100 text-green-800' :
                resultData.risk_level === 'Moderate' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {resultData.risk_level} Risk
              </span>
              <p className="text-gray-700 mt-2 font-medium">Prediction: {resultData.prediction_label}</p>
              <p className="text-gray-600 text-sm mt-1">Model: {resultData.model_used}</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 space-y-2 mt-4 border border-gray-100">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-gray-500">PREDICTION ID</p>
                <p className="text-gray-800 font-mono">PRED-{resultData.prediction_id}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">PATIENT ID</p>
                <p className="text-gray-800 font-mono">PAT-{resultData.patient_id}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">CONFIDENCE SCORE</p>
                <p className="text-gray-800">{resultData.confidence_score.toFixed(2)}%</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">CREATED AT</p>
                <p className="text-gray-800">{new Date(resultData.created_at).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Download */}
        <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-indigo-500 transition-all hover:shadow-xl">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Report Actions</h3>
          <button
            onClick={handleDownload}
            className="w-full flex items-center justify-center p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md"
          >
            <Download className="h-5 w-5 mr-2" />
            <span className="font-medium">
              Download Detailed Report
            </span>
          </button>
        </div>
      </main>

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