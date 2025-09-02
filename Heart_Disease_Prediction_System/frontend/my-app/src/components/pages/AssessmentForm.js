import { useState,useRef } from 'react';
import { ChevronLeft, Heart, Check, HelpCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { 
     
  Upload, XCircle, CheckCircle, X, Loader2,Image as ImageIcon 
} from 'lucide-react';



export default function AssessmentForm() {
  const [isUploading, setIsUploading] = useState(false);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [uploadMode, setUploadMode] = useState('pdf'); // 'pdf' or 'image'
    const fileInputRef = useRef(null);
    const [notification, setNotification] = useState({
      show: false,
      message: '',
      type: '' // 'success' or 'error'
    });
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    full_name: '',
    contact_number: '',
    email: '',
    date_of_birth: '',
    age: '',
    gender: '',
    chest_pain_type: '',
    thalassemia: '',
    blood_pressure: '',
    cholesterol: '',
    fasting_blood_sugar: '',
    resting_ecg: '',
    max_heart_rate: '',
    exercise_angina: '',
    oldpeak: '',
    st_slope: '',
    num_major_vessels: '',
  });
  const [errors, setErrors] = useState({});
  const [termsAccepted, setTermsAccepted] = useState(false);

  const totalSteps = 4;
  const parseAndFill = (rawText) => {
    const lines = rawText.split('\n');
    const data = {};
    
    // Helper function to normalize values
    const normalizeValue = (value) => {
      if (!value) return value;
      return value.toString().trim().toLowerCase();
    };
  
    lines.forEach(line => {
      // Match common medical report formats (key: value)
      const colonMatch = line.match(/([^:]+):\s*(.+)/);
      if (colonMatch) {
        const key = normalizeValue(colonMatch[1]);
        const value = normalizeValue(colonMatch[2]);
  
        // Full name variations
        if (key.includes('name') || key.includes('patient')) {
          data.full_name = colonMatch[2].trim(); // Preserve original capitalization
        }
        // Contact number variations
        else if (key.includes('contact') || key.includes('phone') || key.includes('mobile')) {
          data.contact_number = value.replace(/\D/g, ''); // Remove non-digits
        }
        // Email variations
        else if (key.includes('email') || key.includes('e-mail')) {
          data.email = value;
        }
        // Date of birth variations
        else if (key.includes('dob') || key.includes('date of birth') || key.includes('birth date')) {
          data.date_of_birth = value;
        }
        // Age variations
        else if (key.includes('age')) {
          data.age = value.replace(/\D/g, '');
        }
        // Gender variations
        else if (key.includes('gender') || key.includes('sex')) {
          data.gender = value.includes('f') ? 'Female' : 'Male';
        }
        // Chest pain type variations
        else if (key.includes('chest pain') || key.includes('angina') || key.includes('cp type')) {
          if (value.includes('typical')) data.chest_pain_type = 'angina';
          else if (value.includes('atypical')) data.chest_pain_type = 'atypical angina';
          else if (value.includes('non-anginal')) data.chest_pain_type = 'non-anginal';
          else if (value.includes('asymptomatic')) data.chest_pain_type = 'asymptomatic';
        }
        // Blood pressure variations
        else if (key.includes('blood pressure') || key.includes('bp') || key.includes('trestbps')) {
          data.blood_pressure = value.replace(/\D/g, '');
        }
        // Cholesterol variations
        else if (key.includes('cholesterol') || key.includes('chol') || key.includes('serum chol')) {
          data.cholesterol = value.replace(/\D/g, '');
        }
        // Fasting blood sugar variations
        else if (key.includes('fasting blood sugar') || key.includes('fbs') || key.includes('fasting glucose')) {
          data.fasting_blood_sugar = value.includes('high') || parseInt(value) > 120 ? 'true' : 'false';
        }
        // Resting ECG variations
        else if (key.includes('resting ecg') || key.includes('rest ecg') || key.includes('electrocardiographic')) {
          if (value.includes('normal')) data.resting_ecg = 'normal';
          else if (value.includes('stt') || value.includes('st-t')) data.resting_ecg = 'stt_abnormality';
          else if (value.includes('lv') || value.includes('left ventricular')) data.resting_ecg = 'lv_hypertrophy';
        }
        // Max heart rate variations
        else if (key.includes('max heart rate') || key.includes('maximum hr') || key.includes('thalach')) {
          data.max_heart_rate = value.replace(/\D/g, '');
        }
        // Exercise angina variations
        else if (key.includes('exercise angina') || key.includes('exang') || key.includes('exercise-induced')) {
          data.exercise_angina = value.includes('yes') || value.includes('y') || value.includes('1') ? 'true' : 'false';
        }
        // ST slope variations
        else if (key.includes('st slope') || key.includes('slope') || key.includes('peak exercise st')) {
          if (value.includes('up')) data.st_slope = 'upsloping';
          else if (value.includes('flat')) data.st_slope = 'flat';
          else if (value.includes('down')) data.st_slope = 'downsloping';
        }
        // ST depression variations
        else if (key.includes('st depression') || key.includes('oldpeak') || key.includes('exercise-induced st')) {
          data.oldpeak = value.replace(/[^\d.]/g, '');
        }
        // Number of major vessels variations
        else if (key.includes('major vessels') || key.includes('num vessels') || key.includes('ca')) {
          data.num_major_vessels = value.replace(/\D/g, '');
        }
        // Thalassemia variations
        else if (key.includes('thalassemia') || key.includes('thal') || key.includes('blood disorder')) {
          if (value.includes('normal')) data.thalassemia = 'normal';
          else if (value.includes('fixed')) data.thalassemia = 'fixed defect';
          else if (value.includes('reversible')) data.thalassemia = 'reversible defect';
        }
      }
  
      // Also try to match values without colons (e.g., "Age 45")
      const spaceMatch = line.match(/(\w+)\s+(\d+)/i);
      if (spaceMatch) {
        const key = normalizeValue(spaceMatch[1]);
        const value = spaceMatch[2];
        
        if (key === 'age' && !data.age) data.age = value;
        if (key === 'bp' && !data.blood_pressure) data.blood_pressure = value;
        if (key === 'chol' && !data.cholesterol) data.cholesterol = value;
      }
    });
  
    // Special handling for numeric fields to ensure they're numbers
    const numericFields = ['age', 'blood_pressure', 'cholesterol', 'max_heart_rate', 'oldpeak', 'num_major_vessels'];
    numericFields.forEach(field => {
      if (data[field] && typeof data[field] === 'string') {
        data[field] = parseFloat(data[field]) || 0;
      }
    });
  
    setFormData(prev => ({ ...prev, ...data }));
    setNotification({
      show: true,
      message: 'Form fields automatically filled from document!',
      type: 'success'
    });
  };
  const handleFileUpload = async (file) => {
    if (!file) return;
    
    setIsUploading(true);
    setShowUploadModal(false);

    const isPDF = file.type === 'application/pdf';
    const isImage = file.type.startsWith('image/');

    if (!isPDF && !isImage) {
      setNotification({
        show: true,
        message: 'Please upload a PDF or image file (JPEG, PNG)',
        type: 'error'
      });
      setIsUploading(false);
      return;
    }


    const form = new FormData();
    form.append('file', file);
    form.append('apikey', 'K82849164488957'); // Free public test key
    form.append('isOverlayRequired', 'false');
    form.append('OCREngine', '2'); // Better for medical forms

    if (isImage) {
      form.append('scale', 'true');
      form.append('isTable', 'true');
    }


  
    try {
      const res = await fetch('https://api.ocr.space/parse/image', {
        method: 'POST',
        body: form
      });
      
      const result = await res.json();
      
      if (result.IsErroredOnProcessing) {
        throw new Error(result.ErrorMessage || 'OCR processing failed');
      }
      
      const text = result.ParsedResults[0].ParsedText;
      parseAndFill(text);
    } catch (err) {
      console.error('OCR failed:', err);
      setNotification({
        show: true,
        message: 'Failed to process document: ' + err.message,
        type: 'error'
      });
    } finally {
      setIsUploading(false);
    }
  };

  
  const updateFormData = (field, value) => {
    setFormData({
      ...formData,
      [field]: value
    });
    // Clear error when field is updated
    if (errors[field]) {
      setErrors(prev => ({...prev, [field]: ''}));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    switch(step) {
      case 1:
        if (!formData.full_name.trim()) newErrors.full_name = 'Full name is required';
        if (!formData.contact_number.trim()) {
          newErrors.contact_number = 'Contact number is required';
        } else if (!/^[0-9]{10,15}$/.test(formData.contact_number)) {
          newErrors.contact_number = 'Please enter a valid phone number (10-15 digits)';
        }
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        if (!formData.date_of_birth) newErrors.date_of_birth = 'Date of birth is required';
        if (!formData.age) newErrors.age = 'Age is required';
        if (!formData.gender) newErrors.gender = 'Gender is required';
        break;
      case 2:
        if (!formData.chest_pain_type) newErrors.chest_pain_type = 'Chest pain type is required';
        if (!formData.blood_pressure) newErrors.blood_pressure = 'Blood pressure is required';
        if (!formData.cholesterol) newErrors.cholesterol = 'Cholesterol is required';
        if (!formData.fasting_blood_sugar) newErrors.fasting_blood_sugar = 'Fasting blood sugar is required';
        break;
      case 3:
        if (!formData.resting_ecg) newErrors.resting_ecg = 'Resting ECG is required';
        if (!formData.max_heart_rate) newErrors.max_heart_rate = 'Max heart rate is required';
        if (!formData.exercise_angina) newErrors.exercise_angina = 'Exercise angina is required';
        if (!formData.st_slope) newErrors.st_slope = 'ST slope is required';
        if (!formData.oldpeak && formData.oldpeak !== 0) newErrors.oldpeak = 'ST depression is required';
        break;
      case 4:
        if (!formData.num_major_vessels && formData.num_major_vessels !== 0) newErrors.num_major_vessels = 'Number of vessels is required';
        if (!formData.thalassemia) newErrors.thalassemia = 'Thalassemia is required';
        if (!termsAccepted) newErrors.terms = 'You must accept the terms';
        break;
      default:
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const submitAssessment = async () => {
    if (!validateStep(currentStep)) return;

    const userId = localStorage.getItem("user_id");
    if (!userId) {
      alert("User not logged in.");
      return;
    }

    const payload = {
      ...formData,
      user_id: parseInt(userId)
    };

    try {
      const response = await fetch("http://localhost:8000/patients/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('patient_id', data.patient_id);
        navigate("/results");
      } else {
        const error = await response.json();
        alert("Error: " + error.detail);
      }
    } catch (error) {
      console.error("Submission failed:", error);
      navigate('/error');
    }
  };

  const renderError = (field) => {
    return errors[field] ? <p className="text-red-500 text-xs mt-1">{errors[field]}</p> : null;
  };

  const renderStep = () => {
    switch(currentStep) {
      case 1:
        return (
          <div>
            <h2 className="text-xl font-semibold mb-6">Personal Information</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name:
                </label>
                <input
                  type="text"
                  id="full_name"
                  value={formData.full_name}
                  onChange={(e) => updateFormData('full_name', e.target.value)}
                  className={`w-full p-2 border ${errors.full_name ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="Enter Full Name"
                />
                {renderError('full_name')}
              </div>
              
              <div>
                <label htmlFor="contact_number" className="block text-sm font-medium text-gray-700 mb-1">
                  Contact Number:
                </label>
                <input
                  type="tel"
                  id="contact_number"
                  value={formData.contact_number}
                  onChange={(e) => {
                    // Allow only numbers
                    const value = e.target.value.replace(/[^0-9]/g, '');
                    updateFormData('contact_number', value);
                  }}
                  className={`w-full p-2 border ${errors.contact_number ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="Enter Contact Number (10-15 digits)"
                  maxLength="15"
                />
                {renderError('contact_number')}
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email:
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  className={`w-full p-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="Enter Email"
                />
                {renderError('email')}
              </div>
              
              <div>
                <label htmlFor="date_of_birth" className="block text-sm font-medium text-gray-700 mb-1">
                  Date of Birth:
                </label>
                <input
                  type="date"
                  id="date_of_birth"
                  value={formData.date_of_birth}
                  onChange={(e) => updateFormData('date_of_birth', e.target.value)}
                  className={`w-full p-2 border ${errors.date_of_birth ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                />
                {renderError('date_of_birth')}
              </div>
              
              <div>
                <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
                  Age:
                </label>
                <input
                  type="number"
                  id="age"
                  value={formData.age}
                  onChange={(e) => updateFormData('age', e.target.value)}
                  className={`w-full p-2 border ${errors.age ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="Enter Age"
                />
                {renderError('age')}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gender:
                </label>
                <select
                  value={formData.gender}
                  onChange={(e) => updateFormData('gender', e.target.value)}
                  className={`w-full p-2 border ${errors.gender ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                >
                  <option value="" disabled>-- Select Gender --</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
                {renderError('gender')}
              </div>
            </div>
          </div>
        );
      
      case 2:
        return (
          <div>
            <h2 className="text-xl font-semibold mb-6">Medical Information</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Chest Pain Type:
                </label>
                <select
                  value={formData.chest_pain_type}
                  onChange={(e) => updateFormData('chest_pain_type', e.target.value)}
                  className={`w-full p-2 border ${errors.chest_pain_type ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                >
                  <option value="" disabled>-- Select Chest Pain Type --</option>
                  <option value="angina">Typical Angina</option>
                  <option value="atypical angina">Atypical Angina</option>
                  <option value="non-anginal">Non-Anginal</option>
                  <option value="asymptomatic">Asymptomatic</option>
                </select>
                {renderError('chest_pain_type')}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Blood Pressure:
                </label>
                <input
                  type="number"
                  value={formData.blood_pressure}
                  onChange={(e) => updateFormData('blood_pressure', e.target.value)}
                  className={`w-full p-2 border ${errors.blood_pressure ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="Enter Blood Pressure"
                />
                {renderError('blood_pressure')}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cholesterol:
                </label>
                <input
                  type="number"
                  value={formData.cholesterol}
                  onChange={(e) => updateFormData('cholesterol', e.target.value)}
                  className={`w-full p-2 border ${errors.cholesterol ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="Enter Cholesterol"
                />
                {renderError('cholesterol')}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fasting Blood Sugar (&gt; 120 mg/dl)
                </label>
                <select
                  value={formData.fasting_blood_sugar}
                  onChange={(e) => updateFormData('fasting_blood_sugar', e.target.value)}
                  className={`w-full p-2 border ${errors.fasting_blood_sugar ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                >
                  <option value="" disabled>-- Select True Or False --</option>
                  <option value="true">True</option>
                  <option value="false">False</option>
                </select>
                {renderError('fasting_blood_sugar')}
              </div>
            </div>
          </div>
        );
        
      case 3:
        return (
          <div>
            <h2 className="text-xl font-semibold mb-6">Cardiac Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Resting ECG
                </label>
                <select
                  value={formData.resting_ecg}
                  onChange={(e) => updateFormData('resting_ecg', e.target.value)}
                  className={`w-full p-2 border ${errors.resting_ecg ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                >
                  <option value="" disabled>-- Select Resting ECG --</option>
                  <option value="normal">Normal</option>
                  <option value="stt_abnormality">Stt Abnormality</option>
                  <option value="lv_hypertrophy">Iv Hypertrophy</option>
                </select>
                {renderError('resting_ecg')}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Max Heart Rate:
                </label>
                <input
                  type="number"
                  value={formData.max_heart_rate}
                  onChange={(e) => updateFormData('max_heart_rate', e.target.value)}
                  className={`w-full p-2 border ${errors.max_heart_rate ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="Enter Max Heart Rate"
                />
                {renderError('max_heart_rate')}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Exercise Induced Angina:
                </label>
                <select
                  value={formData.exercise_angina}
                  onChange={(e) => updateFormData('exercise_angina', e.target.value)}
                  className={`w-full p-2 border ${errors.exercise_angina ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                >
                  <option value="" disabled>-- Select Yes Or No --</option>
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
                {renderError('exercise_angina')}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ST Slope (The slope of the peak exercise ST segment)
                </label>
                <select
                  value={formData.st_slope}
                  onChange={(e) => updateFormData('st_slope', e.target.value)}
                  className={`w-full p-2 border ${errors.st_slope ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                >
                  <option value="" disabled>-- Select St Slope --</option>
                  <option value="upsloping">Upsloping</option>
                  <option value="flat">Flat</option>
                  <option value="downsloping">Downsloping</option>
                </select>
                {renderError('st_slope')}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ST Depression Induced by Exercise Relative to Rest:
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.oldpeak}
                  onChange={(e) => updateFormData('oldpeak', e.target.value)}
                  className={`w-full p-2 border ${errors.oldpeak ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="Enter Value"
                />
                {renderError('oldpeak')}
              </div>
            </div>
          </div>
        );
        
      case 4:
        return (
          <div>
            <h2 className="text-xl font-semibold mb-6">Additional Information</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="num_major_vessels" className="block text-sm font-medium text-gray-700 mb-1">
                  Number of Major Vessels (Colored by Fluoroscopy):
                </label>
                <select
                  id="num_major_vessels"
                  value={formData.num_major_vessels}
                  onChange={(e) => updateFormData('num_major_vessels', e.target.value)}
                  className={`w-full p-2 border ${errors.num_major_vessels ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                >
                  <option value="" disabled>-- Select Number of Vessels --</option>
                  <option value="0">0</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                </select>
                {renderError('num_major_vessels')}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Thalassemia:
                </label>
                <select
                  value={formData.thalassemia}
                  onChange={(e) => updateFormData('thalassemia', e.target.value)}
                  className={`w-full p-2 border ${errors.thalassemia ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                >
                  <option value="" disabled>-- Select Thalassemia Type --</option>
                  <option value="normal">Normal</option>
                  <option value="fixed defect">Fixed Defect</option>
                  <option value="reversable defect">Reversible Defect</option>
                </select>
                {renderError('thalassemia')}
              </div>
              
              <div className="mt-8">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="h-4 w-4 text-red-600 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">
                    I agree to the terms of service & privacy policy
                  </span>
                </label>
                {errors.terms && <p className="text-red-500 text-xs mt-1">{errors.terms}</p>}
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mt-6">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> All information provided will be kept confidential and used only for heart disease risk prediction.
                </p>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm py-4 px-4">
        <div className="flex items-center">
          <button 
            onClick={prevStep}
            className="mr-2 p-1 rounded-full"
            disabled={currentStep === 1}
          >
            <ChevronLeft className={`h-6 w-6 ${currentStep === 1 ? 'text-gray-300' : 'text-gray-600'}`} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Heart Disease Prediction</h1>
            <p className="text-sm text-gray-500">Step {currentStep} of {totalSteps}</p>
          </div>
        </div>
      </header>
  
      {/* Progress bar */}
      <div className="bg-white border-b">
        <div className="w-full bg-gray-200 h-1">
          <div 
            className="bg-red-500 h-1"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          ></div>
        </div>
      </div>
  
      {/* Form content */}
      <main className="p-4 pb-24">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          {renderStep()}
        </div>
      </main>
  
      {/* Navigation buttons - now at the bottom with Upload Doc button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="flex justify-between items-center">
          <div className="flex space-x-2">
            {/* Upload Doc button - only shown on first step */}
            {currentStep === 1 && (
              <button
                onClick={() => setShowUploadModal(true)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md flex items-center"
                disabled={isUploading}
              >
                {isUploading ? (
                  <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4 mr-1" />
                )}
                Upload Doc
              </button>
            )}
            
            {/* Back button */}
            <button
              onClick={prevStep}
              className={`px-4 py-2 rounded-md flex items-center ${
                currentStep === 1 
                  ? 'text-gray-400 border border-gray-200' 
                  : 'text-gray-600 border border-gray-300'
              }`}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back
            </button>
          </div>
          
          {/* Next/Submit button */}
          <button
            onClick={currentStep < totalSteps ? nextStep : submitAssessment}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md flex items-center"
            disabled={isUploading}
          >
            {currentStep < totalSteps ? (
              <>
                Next
                <ArrowRight className="h-4 w-4 ml-1" />
              </>
            ) : (
              <>
                Submit
                <Check className="h-4 w-4 ml-1" />
              </>
            )}
          </button>
        </div>
      </div>
  
        // Update the modal JSX to include image upload option
  {showUploadModal && (
    <div className="fixed inset-0 bg-gray-50 bg-opacity-90 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-md p-6 max-w-md w-full mx-4">
        <h3 className="text-xl font-semibold mb-4">Upload Medical Report</h3>
        
        {/* Upload mode selector */}
        <div className="flex space-x-2 mb-4">
          <button
            onClick={() => setUploadMode('pdf')}
            className={`px-4 py-2 rounded-md flex-1 ${uploadMode === 'pdf' ? 'bg-blue-100 text-blue-700 border border-blue-300' : 'bg-gray-100 text-gray-700'}`}
          >
            <Upload className="h-4 w-4 mr-1 inline" />
            PDF
          </button>
          <button
            onClick={() => setUploadMode('image')}
            className={`px-4 py-2 rounded-md flex-1 ${uploadMode === 'image' ? 'bg-blue-100 text-blue-700 border border-blue-300' : 'bg-gray-100 text-gray-700'}`}
          >
            <ImageIcon className="h-4 w-4 mr-1 inline" />
            Image
          </button>
        </div>
        
        <p className="text-sm text-gray-600 mb-4">
          {uploadMode === 'pdf' 
            ? "Upload a PDF medical report to automatically fill the form fields."
            : "Upload an image (JPEG/PNG) of your medical report to extract information."}
        </p>
        
        <input
          type="file"
          id="document-upload"
          accept={uploadMode === 'pdf' ? "application/pdf" : "image/*"}
          onChange={(e) => handleFileUpload(e.target.files[0])}
          className="hidden"
          ref={fileInputRef}
        />
        
        <label 
          htmlFor="document-upload"
          className="block w-full bg-gray-50 border-2 border-gray-200 border-dashed rounded-md p-6 text-center cursor-pointer hover:bg-gray-100 transition"
        >
          <div className="flex flex-col items-center">
            {uploadMode === 'pdf' ? (
              <Upload className="h-10 w-10 text-gray-500 mb-2" />
            ) : (
              <ImageIcon className="h-10 w-10 text-gray-500 mb-2" />
            )}
            <p className="text-sm font-medium text-gray-700">
              Click to select {uploadMode === 'pdf' ? 'PDF file' : 'image'}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Supported format: {uploadMode === 'pdf' ? 'PDF' : 'JPEG, PNG'}
            </p>
          </div>
        </label>
        
        <div className="mt-4 flex justify-end">
          <button
            onClick={() => setShowUploadModal(false)}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 rounded-md hover:bg-gray-100"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )}
      {/* Notification */}
      {notification.show && (
        <div className={`fixed bottom-20 right-4 p-4 rounded-md shadow-lg ${
          notification.type === 'error' 
            ? 'bg-red-100 text-red-800 border border-red-200' 
            : 'bg-green-100 text-green-800 border border-green-200'
        }`}>
          <div className="flex items-center">
            {notification.type === 'error' ? (
              <XCircle className="h-5 w-5 mr-2" />
            ) : (
              <CheckCircle className="h-5 w-5 mr-2" />
            )}
            <span>{notification.message}</span>
          </div>
          <button 
            onClick={() => setNotification(prev => ({...prev, show: false}))}
            className="absolute top-1 right-1 text-gray-500 hover:text-gray-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
)}