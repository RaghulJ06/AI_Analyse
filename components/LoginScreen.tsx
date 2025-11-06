
import React from 'react';

interface LoginScreenProps {
  onLogin: () => void;
}

/**
 * A simulated login screen component.
 * In a real app, this would handle user input, validation, and Firebase authentication calls.
 * @param onLogin - Callback function to execute when the login button is clicked.
 */
const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-800 dark:via-gray-900 dark:to-black">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-2xl dark:bg-gray-800">
        
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">AI Mood Journal</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Log in to start your journey of reflection.</p>
        </div>

        {/* This form is for UI purposes only. It doesn't submit data. */}
        <form className="mt-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-4 rounded-md shadow-sm">
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input 
                id="email-address" 
                name="email" 
                type="email" 
                autoComplete="email" 
                required 
                className="relative block w-full px-3 py-3 text-gray-900 placeholder-gray-500 bg-gray-50 border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" 
                placeholder="Email address (e.g., user@example.com)" 
              />
            </div>
            <div>
              <label htmlFor="password-sr" className="sr-only">Password</label>
              <input 
                id="password-sr" 
                name="password" 
                type="password" 
                autoComplete="current-password" 
                required 
                className="relative block w-full px-3 py-3 text-gray-900 placeholder-gray-500 bg-gray-50 border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" 
                placeholder="Password" 
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <a href="#" className="text-sm font-medium text-purple-600 hover:text-purple-500 dark:text-purple-400 dark:hover:text-purple-300">
              Forgot your password?
            </a>
          </div>

          <div>
            <button 
              type="button" // Changed from "submit" to "button" to prevent form submission
              onClick={onLogin}
              className="relative flex justify-center w-full px-4 py-3 text-sm font-medium text-white bg-purple-600 border border-transparent rounded-md group hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-transform transform hover:scale-105"
            >
              Sign in / Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;
