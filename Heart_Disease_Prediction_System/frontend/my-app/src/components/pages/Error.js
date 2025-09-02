import React from 'react';
import { AlertTriangle } from 'lucide-react';

export default function ErrorPage({ 
  title = "Oops! Something went wrong", 
  message = "We're sorry, but an unexpected error has occurred.",
  buttonText = "Go Back Home",
  onReturnHome = () => window.location.href = '/dashboard'
}) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full bg-white shadow-lg rounded-xl p-8 text-center">
        <div className="flex justify-center mb-6">
          <AlertTriangle 
            className="text-red-500" 
            size={80} 
            strokeWidth={1.5} 
          />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          {title}
        </h1>
        <p className="text-gray-600 mb-6">
          {message}
        </p>
        <button 
          onClick={onReturnHome}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}