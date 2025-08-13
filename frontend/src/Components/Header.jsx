import { motion } from 'framer-motion';
import { 
  MoonIcon, 
  SunIcon, 
  MagnifyingGlassIcon, 
  BriefcaseIcon, 
  UserCircleIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

// JWT Token Decoding Utility Functions
const decodeToken = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;
  
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Error decoding token:', error);
    return null;
  }
};

const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  if (!token) return false;
  
  const decoded = decodeToken();
  if (!decoded) return false;
  
  // Check if token is expired
  return decoded.exp * 1000 > Date.now();
};

const Header = ({ darkMode, toggleDarkMode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  
  // Check authentication status on component mount
  useEffect(() => {
    const checkAuth = () => {
      if (isAuthenticated()) {
        const decoded = decodeToken();
        if (decoded) {
          setUser({
            username: decoded.username || decoded.name || 'User'
          });
        }
      } else {
        setUser(null);
      }
    };
    
    checkAuth();
    
    // Listen for storage changes to update auth status
    const handleStorageChange = () => checkAuth();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Jobs', path: '/jobs' },
    { name: 'Companies', path: '/companies' },
    { name: 'Resources', path: '/resources' }
  ];

  // Render user profile or login button
  const renderAuthButton = (isMobile = false) => {
    return user ? (
      <Link to="/profile">
        <motion.button 
          className={`flex items-center space-x-2 ${isMobile ? 'w-full justify-center' : 'ml-2'} ${
            darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
          } px-4 py-2 rounded-lg transition-colors`}
          whileHover={{ x: 3, backgroundColor: darkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.5)' }}
          whileTap={{ scale: 0.95 }}
        >
          <UserCircleIcon className="h-5 w-5" />
          <span className="font-medium">{user.username}</span>
        </motion.button>
      </Link>
    ) : (
      <Link to="/login">
        <motion.button 
          className={`flex items-center space-x-2 ${isMobile ? 'w-full justify-center' : 'ml-2'} ${
            darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
          } px-4 py-2 rounded-lg transition-colors`}
          whileHover={{ x: 3, backgroundColor: darkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.5)' }}
          whileTap={{ scale: 0.95 }}
        >
          <UserCircleIcon className="h-5 w-5" />
          <span className="font-medium">Login</span>
        </motion.button>
      </Link>
    );
  };

  return (
    <header className={`sticky top-0 z-50 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'} shadow-lg`}>
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <motion.div 
          className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Logo and mobile menu button */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <motion.div 
              className="flex items-center space-x-2 cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link to="/" className="flex items-center space-x-2">
                <motion.div 
                  className={`w-10 h-10 rounded-lg ${darkMode ? 'bg-blue-600' : 'bg-blue-500'} flex items-center justify-center shadow-md`}
                  whileHover={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <BriefcaseIcon className="h-6 w-6 text-white" />
                </motion.div>
                <motion.h1 
                  className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.03 }}
                >
                  CodeJobsDaily
                </motion.h1>
              </Link>
            </motion.div>

            {/* Mobile menu button */}
            <motion.button
              className="md:hidden p-2 rounded-md"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              variants={itemVariants}
            >
              {mobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </motion.button>
          </div>

          {/* Desktop Navigation */}
          <motion.nav 
            className="hidden md:flex items-center justify-center flex-1"
            variants={itemVariants}
          >
            <div className="flex space-x-6">
              {navItems.map((item) => (
                <motion.div 
                  key={item.name}
                  whileHover={{ y: -2 }}
                >
                  <Link
                    to={item.path}
                    className={`font-medium transition-colors relative group ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                  >
                    {item.name}
                    <span className={`absolute left-0 -bottom-1 w-0 h-0.5 ${darkMode ? 'bg-blue-400' : 'bg-blue-600'} transition-all duration-300 group-hover:w-full`}></span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.nav>
          
          {/* Right-side icons */}
          <motion.div 
            className="hidden md:flex items-center space-x-4"
            variants={itemVariants}
          > 
            <motion.button 
              onClick={toggleDarkMode}
              className={`p-2 rounded-full ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
              whileHover={{ scale: 1.1, rotate: darkMode ? 20 : -20 }}
              whileTap={{ scale: 0.9 }}
            >
              {darkMode ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
            </motion.button>
            
            {renderAuthButton()}
          </motion.div>
        </motion.div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div 
            className="md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className={`pt-2 pb-4 space-y-2 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} rounded-lg mt-2`}>
              {navItems.map((item) => (
                <motion.div
                  key={item.name}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link
                    to={item.path}
                    className={`block px-4 py-3 font-medium ${darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-200'} rounded-md transition-colors`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              <div className="flex items-center justify-between px-4 pt-2">
                <motion.button 
                  onClick={toggleDarkMode}
                  className={`p-2 rounded-full ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'} transition-colors`}
                  whileHover={{ scale: 1.1, rotate: darkMode ? 20 : -20 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {darkMode ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
                </motion.button>
                
                {renderAuthButton(true)}
              </div>
            </div>
          </motion.div>
        )}

        {/* Search Bar */}
        <motion.div 
          className="py-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="relative max-w-3xl mx-auto">
            <motion.div 
              className={`flex items-center rounded-lg shadow-sm overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-300'}`}
              whileHover={{ scale: 1.01 }}
              whileFocus={{ scale: 1.01 }}
            >
              <input
                type="text"
                placeholder="Search for jobs, companies, or keywords..."
                className={`flex-1 py-3 px-5 focus:outline-none ${darkMode ? 'bg-gray-800 text-white placeholder-gray-400' : 'bg-white text-gray-900 placeholder-gray-500'} pl-12`}
              />
              <MagnifyingGlassIcon className={`h-5 w-5 absolute left-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
              <Link to="/jobs">
                <motion.button 
                  className={`px-6 py-3 ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white font-medium transition-colors`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Search
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </header>
  );
};

export default Header;

