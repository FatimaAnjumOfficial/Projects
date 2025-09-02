import { useState } from 'react';
import { Mail, ArrowRight, AlertCircle, CheckCircle, Lock, HelpCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [securityAnswer, setSecurityAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [error, setError] = useState('');

  const securityQuestion = "What city were you born in?";
  const login = () => {
    navigate('/');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Trim all inputs
    const payload = {
      email: email.trim(),
      security_answer: securityAnswer.trim().toLowerCase(),
      new_password: newPassword.trim()
    };
  
    console.log("Submitting:", payload);  // Debug log
  
    try {
      const response = await fetch("http://localhost:8000/api/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
  
      if (!response.ok) {
        const errorData = await response.json();
        console.error("API Error:", errorData);
        throw new Error(errorData.detail || "Password reset failed");
      }
  
      setEmailSent(true);
    } catch (err) {
      setError(err.message);
      console.error("Submission error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };
  

  return (
    <div className="flex min-h-screen bg-white">
      {/* Left column with brand logo and decorative element */}
      <div className="hidden lg:flex lg:w-1/2 bg-red-600 flex-col justify-between">
        <div className="p-12">
          <div className="text-white font-bold text-2xl">Password Reset</div>
        </div>
        <div className="p-12 text-white">
          <h2 className="text-3xl font-bold">Reset your password</h2>
          <p className="mt-4 text-red-100">
            We'll send you instructions to reset your password and get you back into your account.
          </p>
        </div>
        <div className="p-12">
          <p className="text-red-100 text-sm">
            © 2025 All rights reserved.
          </p>
        </div>
      </div>

      {/* Right column with form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex lg:hidden mb-8">
            <div className="text-red-600 font-bold text-2xl">Password Reset</div>
          </div>

          {emailSent ? (
            <div className="text-center">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Password Updated</h2>
              <p className="text-gray-600 mb-6">
                We've updated your password for {email}
              </p>
              <button
                className="w-full bg-red-600 text-white py-3 rounded-lg font-medium shadow-sm hover:bg-red-700 transition-colors"
                onClick={login}
              >
                Back to login
              </button>
              <p className="mt-6 text-sm text-gray-500">
                You can now login with your new password
              </p>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Reset password</h1>
                <p className="mt-2 text-gray-600">
                  No worries, we'll send you reset instructions.
                </p>
              </div>

              <div>
                <div className="mb-4">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="pl-10 w-full py-3 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                  </div>
                </div>
                
                <div className="mb-4">
                  <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-1">
                    New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="newPassword"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="pl-10 w-full py-3 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                  </div>
                  <p className="mt-1 text-xs text-gray-500">Password must be at least 8 characters long</p>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Security Question
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <HelpCircle className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={securityQuestion}
                      readOnly
                      className="pl-10 w-full py-3 px-4 border border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="securityAnswer" className="block text-sm font-medium text-gray-700 mb-1">
                    Your Answer
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <HelpCircle className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="securityAnswer"
                      type="text"
                      value={securityAnswer}
                      onChange={(e) => setSecurityAnswer(e.target.value)}
                      placeholder="Enter the city you were born in"
                      className="pl-10 w-full py-3 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                  </div>
                </div>

          
                {error && (
                <div className="mb-4 flex items-center p-3 bg-red-50 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
                  <span className="text-sm text-red-600">{error}</span>
                </div>
              )}


                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full bg-red-600 text-white py-3 rounded-lg font-medium shadow-sm hover:bg-red-700 transition-colors flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  ) : (
                    <>
                      Reset password
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </button>
              </div>
              

              <div className="mt-8 text-center">
                <button className="text-red-600 hover:text-red-700 text-sm font-medium"onClick={login}>
                  Back to login
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}