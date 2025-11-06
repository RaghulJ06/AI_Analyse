
import React, { useState, useCallback } from 'react';
import LoginScreen from './components/LoginScreen';
import JournalScreen from './components/JournalScreen';

/**
 * The main application component.
 * It manages the authentication state and renders the appropriate screen.
 * In a real application, this would involve more complex logic with contexts or state management libraries.
 */
function App() {
  // State to track if the user is "authenticated". This is a simulation.
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Callback to handle successful login, passed down to the LoginScreen.
  const handleLogin = useCallback(() => {
    setIsAuthenticated(true);
  }, []);

  return (
    <div className="min-h-screen font-sans antialiased text-gray-800 dark:text-gray-200">
      {isAuthenticated ? (
        // If authenticated, show the main journal screen.
        <JournalScreen />
      ) : (
        // If not authenticated, show the login screen.
        <LoginScreen onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
