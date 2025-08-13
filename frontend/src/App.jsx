import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import Home from './Pages/Home';
import Jobs from './Pages/Jobs';
import Admin from './Pages/Admin';
import Profile from './Pages/Profile';
import Login from './Pages/Auth/Login';
import Companies from './Pages/Companies';
import Resources from './Pages/Resources';
import HelpCenter from './Pages/HelpCenter';
import Register from './Pages/Auth/Register';
import Unauthorized from './Pages/Unauthorized';
import PrivacyPolicy from './Pages/PrivacyPolicy';

// Auth utilities
import { useAuth } from './hooks/useAuth'; 

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('darkMode') === 'true' || 
             (!('darkMode' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  // Apply dark mode class to document element
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', newMode);
  };

  // Create these components
  const ProtectedRoute = ({ children, roles = [] }) => {
    const { user } = useAuth();
  
    if (roles.length < 0) {
      return <Navigate to="/unauthorized" replace />;
    }
  
    return children;
  };

  const PublicRoute = ({ children, restricted = false }) => {
    const { isAuthenticated } = useAuth();
    
    if (isAuthenticated && restricted) {
      return <Navigate to="/profile" replace />;
    }

    return children;
  };

  return (
    <BrowserRouter>
      <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/home" element={<Home darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          
          {/* Auth Routes - Restricted when logged in */}
          <Route path="/login" element={
            <PublicRoute restricted>
              <Login />
            </PublicRoute>
          } />
          <Route path="/register" element={
            <PublicRoute restricted>
              <Register />
            </PublicRoute>
          } />
          
          {/* Protected Routes */}
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
          
          <Route path="/admin" element={
            <ProtectedRoute roles={['ADMIN']}>
              <Admin />
            </ProtectedRoute>
          } />
          
          {/* Catch-all Route for 404 */}
          <Route path="*" element={<div className="text-center text-gray-500">Page Not Found</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

