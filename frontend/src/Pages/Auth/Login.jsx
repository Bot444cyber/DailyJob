import axios from 'axios';
import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast, Bounce } from 'react-toastify';
import { LockClosedIcon, EnvelopeIcon } from '@heroicons/react/24/outline';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
  };

  const loginUser = async () => {
    try {
      if(!email || !password) {
        toast.warn('Please fill in both fields.', { 
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        });
        return;
      }
      else {
        setIsLoading(true);
      }

      // Simulate API call
      const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/login`, { email, password });
      console.log('Login Response:', response.data.status);
      if(response.data.status === false) {
        toast.warn('Invalid Email or Password', { 
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        });
        setIsLoading(false);
        return;
      }

      // Save Token
      localStorage.setItem('token', response.data.token);
      toast.success('Login Success', {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
      
      // Handle successful login
      setIsLoading(false);
      
      // Redirect to dashboard or home page
      setTimeout(() => {
        window.location.href = '/home';
      }, 2500);
    } 
    catch (error) {
      toast.error('Please, Enter correct data.', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
        style: { 
          backgroundColor: '#fff',
          color: '#ff0000',
          border: '1px solid #ff0000'
        }
      });  

      setIsLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen bg-gray-900 overflow-hidden">
      {/* Background Shading Layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-purple-900/30 to-indigo-900/20 z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-gray-800/10 to-gray-900/80 z-0" />
      
      {/* Floating Animated Circles */}
      <motion.div 
        animate={{
          x: [0, 20, 0],
          y: [0, -30, 0],
          transition: {
            duration: 15,
            repeat: Infinity,
            repeatType: 'reverse'
          }
        }}
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-indigo-900/10 blur-xl z-0"
      />
      <motion.div 
        animate={{
          x: [0, -40, 0],
          y: [0, 30, 0],
          transition: {
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
            delay: 2
          }
        }}
        className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-purple-900/10 blur-xl z-0"
      />

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col justify-start pt-20 px-6 pb-12 lg:px-8">
        {/* Logo and Heading Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="sm:mx-auto sm:w-full sm:max-w-sm"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex justify-center"
          >
            <img 
              className="mx-auto h-12 w-auto" 
              src="https://cdn-icons-png.flaticon.com/512/1379/1379023.png" 
              alt="ShopSphere Logo" 
            />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-center text-3xl font-bold tracking-tight text-white"
          >
            Welcome Back
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-2 text-center text-sm text-gray-300"
          >
            Sign in to access your personalized dashboard
          </motion.p>
        </motion.div>

        {/* Login Form Container */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 sm:mx-auto sm:w-full sm:max-w-sm bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl border border-gray-700/50 shadow-2xl shadow-black/50"
        >
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email Input Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                Email address
              </label>
              <div className="mt-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full rounded-md border-0 bg-gray-700/50 py-2.5 pl-10 pr-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 transition-all duration-200"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* Password Input Field */}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-gray-300">
                  Password
                </label>
                <div className="text-sm">
                  <Link to="/forgot-password" className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors duration-200">
                    Forgot password?
                  </Link>
                </div>
              </div>
              <div className="mt-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LockClosedIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full rounded-md border-0 bg-gray-700/50 py-2.5 pl-10 pr-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 transition-all duration-200"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <motion.button
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 0 15px -3px rgba(99, 102, 241, 0.5)"
                }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                onClick={() => {
                  loginUser();
                }}
                className="flex w-full justify-center items-center rounded-md bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </>
                ) : 'Sign in'}
              </motion.button>
            </div>
          </form>

          {/* Registration Link and Social Login */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 pt-6 border-t border-gray-700/50"
          >
            <p className="text-center text-sm text-gray-400">
              Don't have an account? <br/>
              <Link to="/register" className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors duration-200">
                Create an account
              </Link>
            </p>
            
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-700/50" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-gray-800/50 text-gray-400">
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
