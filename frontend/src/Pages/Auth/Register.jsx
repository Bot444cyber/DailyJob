import axios from 'axios';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { toast, Bounce } from 'react-toastify';
import { LockClosedIcon, EnvelopeIcon, UserIcon, DevicePhoneMobileIcon, FlagIcon } from '@heroicons/react/24/outline';

const Register = () => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
  };

  const otpSender = async () => {
    try {
        if (!email) {
            toast.warn('Email is required', { 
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

        // Send OTP request to the backend
        const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/otp`, { email });
        if (response.data.status === false) {
          toast.error(response.data.message || 'Please, check inputs', { 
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
        }

        toast.success('Please, check your email.', { 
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
    } 
    catch (error) {
      toast.error(`Error: ${error.message}`);
    } 
    finally {
        setIsLoading(false);
    }
  }

  const verifyOtpAndRegister = async () => {
    try {
        if(!otp || !password || !confirmPassword) {
          toast.warn('Please fill all the fields.', { 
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

        if (password !== confirmPassword) {
            toast.warn('Passwords do not match!', { 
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
        setIsLoading(true);

        // Send OTP verification and registration request to the backend
        const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/users/create`, { email, otp, password, name, username });
        if (response.data.status === false) {
          toast.error(response.data.message || 'Failed to register.', { 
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
        }
        else {
          setIsLoading(false);
          toast.success('Registration successful! You can now log in.', { 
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

          // Redirect to login page or perform any other action
          setTimeout(() => {
            window.location.href = '/login';
          }, 2500);
        }
    } 
    catch (error) {
      toast.error('Failed to register', { 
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
            Create Account
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-2 text-center text-sm text-gray-300"
          >
            Join us to start your shopping journey
          </motion.p>
        </motion.div>

        {/* Sign Up Form Container */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 sm:mx-auto sm:w-full sm:max-w-sm bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl border border-gray-700/50 shadow-2xl shadow-black/50"
        >
          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Name Input Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300">
                Full Name
              </label>
              <div className="mt-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block w-full rounded-md border-0 bg-gray-700/50 py-2.5 pl-10 pr-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 transition-all duration-200"
                  placeholder="John Doe"
                />
              </div>
            </div>

            {/* Username Input Field */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-300">
                Username
              </label>
              <div className="mt-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="block w-full rounded-md border-0 bg-gray-700/50 py-2.5 pl-10 pr-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 transition-all duration-200"
                  placeholder="johndoe123"
                />
              </div>
            </div>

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
                  onChange={(e) => { 
                    setEmail(e.target.value)
                  }}
                  className="block w-full rounded-md border-0 bg-gray-700/50 py-2.5 pl-10 pr-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 transition-all duration-200"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* OTP Input Field */}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="otp" className="block text-sm font-medium text-gray-300">
                  Verification OTP
                </label>
                <button 
                  type="button"
                    onClick={otpSender}
                  className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors duration-200"
                >
                  Send OTP
                </button>
              </div>
              <div className="mt-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <DevicePhoneMobileIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="otp"
                  name="otp"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="block w-full rounded-md border-0 bg-gray-700/50 py-2.5 pl-10 pr-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 transition-all duration-200"
                  placeholder="123456"
                />
              </div>
            </div>

            {/* Password Input Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300">
                Password
              </label>
              <div className="mt-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LockClosedIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full rounded-md border-0 bg-gray-700/50 py-2.5 pl-10 pr-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 transition-all duration-200"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Confirm Password Input Field */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300">
                Confirm Password
              </label>
              <div className="mt-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LockClosedIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="block w-full rounded-md border-0 bg-gray-700/50 py-2.5 pl-10 pr-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 transition-all duration-200"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <motion.button
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 0 15px -3px rgba(99, 102, 241, 0.5)"
                }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                onClick={() => verifyOtpAndRegister()}
                className="flex w-full justify-center items-center rounded-md bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating account...
                  </>
                ) : 'Sign Up'}
              </motion.button>
            </div>
          </form>

          {/* Login Link and Social Login */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 pt-6 border-t border-gray-700/50"
          >
            <p className="text-center text-sm text-gray-400">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors duration-200">
                Sign in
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

export default Register;