import { useState } from 'react';
import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function WelcomeScreen() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [role, setRole] = useState('');
  const [securityAnswer, setSecurityAnswer] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = async () => {
    const newErrors = {};
    
    // Email validation
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Password validation
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (!isLogin && !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}/.test(password)) {
      newErrors.password = 'Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character';
    }

    // Signup specific validations
    if (!isLogin) {
      if (!username) newErrors.username = 'Username is required';
      if (!confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (password !== confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
      if (!firstName) newErrors.firstName = 'First name is required';
      if (!lastName) newErrors.lastName = 'Last name is required';
      if (!role) newErrors.role = 'Please select a role';
      if (!securityAnswer) newErrors.securityAnswer = 'Security answer is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    const isValid = await validateForm();
    if (!isValid) {
      setLoading(false);
      return;
    }
    console.log('Sending:', {
  email,
  username,
  password,
  first_name: firstName,
  last_name: lastName,
  role,
  security_answer: securityAnswer
});
    try {
      if (isLogin) {
        // Login logic
        const response = await fetch('http://localhost:8000/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
          throw new Error('Invalid credentials');
        }

        const data = await response.json();
        localStorage.setItem('token', data.access_token);
        localStorage.setItem('user_id', data.user_id);
        localStorage.setItem('email', data.email);
        localStorage.setItem('username', data.username);
        localStorage.setItem('first_name', data.first_name);
        localStorage.setItem('last_name', data.last_name);
        localStorage.setItem('role', data.role);
        navigate('/dashboard');

      } 
      else {
        // Signup logic

        console.log('Sending:', {
          email,
          username,
          password,
          first_name: firstName,
          last_name: lastName,
          role,
          security_answer: securityAnswer
        })

        const response = await fetch('http://localhost:8000/users/registration', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            username,
            password,
            first_name: firstName,
            last_name: lastName,
            role,
            security_answer: securityAnswer
          }),
        }); 
        const data = await response.json();

        if (!response.ok) {
          if (data.detail) {
            if (data.detail.includes('email')) {
              setErrors({ email: 'This email is already registered' });
            } else if (data.detail.includes('username')) {
              setErrors({ username: 'This username is already taken' });
            } else {
              setErrors({ general: data.detail });
            }
          } else {
            setErrors({ general: 'Registration failed. Please try again.' });
          }
          return;
        }

        localStorage.setItem('token', data.access_token);
        localStorage.setItem('user_id', data.user_id);
        localStorage.setItem('email', data.email);
        localStorage.setItem('first_name', data.first_name);
        localStorage.setItem('last_name', data.last_name);
        localStorage.setItem('role', data.role);
        localStorage.setItem('security_answer', data.security_answer);
        localStorage.setItem('name', `${data.first_name} ${data.last_name}`);
        navigate('/dashboard');
      }
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPasswordClick = () => navigate('/ForgotPassword');

  const renderError = (field) => 
    errors[field] ? <p className="text-red-500 text-xs mt-1">{errors[field]}</p> : null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-red-50 to-white p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-2">
            <Heart className="text-red-500 h-16 w-16" fill="currentColor" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">CardioScan</h1>
          <p className="text-gray-600 mt-2">Predict. Prevent. Protect.</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex mb-6">
            <button
              className={`flex-1 py-2 text-center font-medium ${
                isLogin ? 'text-red-500 border-b-2 border-red-500' : 'text-gray-500'
              }`}
              onClick={() => {
                setIsLogin(true);
                setErrors({});
              }}
            >
              Log In
            </button>
            <button
              className={`flex-1 py-2 text-center font-medium ${
                !isLogin ? 'text-red-500 border-b-2 border-red-500' : 'text-gray-500'
              }`}
              onClick={() => {
                setIsLogin(false);
                setErrors({});
              }}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
                required
              />
              {renderError('email')}
            </div>

            {!isLogin && (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700">Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
                    required
                  />
                  {renderError('username')}
                </div>
              </>
            )}

            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-2 text-sm text-gray-500"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {renderError('password')}
              {!isLogin && !errors.password && password && (
                <p className="text-xs text-gray-500 mt-1">
                  Password strength: {/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}/.test(password) 
                    ? <span className="text-green-500">Strong</span> 
                    : <span className="text-yellow-500">Weak</span>}
                </p>
              )}
            </div>

            {!isLogin && (
              <>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-medium mb-2">Confirm Password</label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-2 top-2 text-sm text-gray-500"
                    >
                      {showConfirmPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  {renderError('confirmPassword')}
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700">First Name</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
                    required
                  />
                  {renderError('firstName')}
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700">Last Name</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
                    required
                  />
                  {renderError('lastName')}
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700">Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
                    required
                  >
                    <option value="">Select a role</option>
                    <option value="doctor">Doctor</option>
                    <option value="healthcare professional">Healthcare Professional</option>
                  </select>
                  {renderError('role')}
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700">Security Question: What is your birth city?</label>
                  <input
                    type="text"
                    value={securityAnswer}
                    onChange={(e) => setSecurityAnswer(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
                    required
                  />
                  {renderError('securityAnswer')}
                </div>
              </>
            )}

            {errors.general && <p className="text-red-500 text-sm mb-4">{errors.general}</p>}

            <button
              type="submit"
              className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 transition duration-200 flex items-center justify-center"
              disabled={loading}
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : isLogin ? 'Log In' : 'Create Account'}
            </button>
          </form>

          {isLogin && (
            <p className="text-center mt-4 text-sm text-gray-600">
              <span
                onClick={handleForgotPasswordClick}
                className="text-red-500 hover:text-red-600 cursor-pointer"
              >
                Forgot your password?
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}