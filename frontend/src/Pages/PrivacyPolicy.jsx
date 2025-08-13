import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { useState, useEffect } from 'react';
import { ShieldCheckIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

function PrivacyPolicy() {
  const [darkMode, setDarkMode] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark', !darkMode);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="container mx-auto px-4 py-8 text-center"
            >
              <div className="flex justify-center items-center h-64">
                <motion.div
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.2, 1]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "linear"
                  }}
                  className={`w-12 h-12 rounded-full border-4 ${darkMode ? 'border-gray-600 border-t-blue-500' : 'border-gray-300 border-t-blue-400'}`}
                />
              </div>
              <motion.p 
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className={`mt-4 text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
              >
                Loading privacy policy...
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="container mx-auto px-4 py-8"
            >
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-4xl mx-auto"
              >
                <motion.div variants={itemVariants} className="mb-8 text-center">
                  <div className="flex justify-center mb-4">
                    <ShieldCheckIcon className={`h-12 w-12 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                  </div>
                  <h1 className={`text-3xl md:text-4xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Privacy Policy
                  </h1>
                  <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Last updated: {new Date().toLocaleDateString()}
                  </p>
                </motion.div>

                <motion.div 
                  variants={itemVariants}
                  className={`prose ${darkMode ? 'prose-dark' : 'prose-light'} max-w-none`}
                >
                  <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
                    <h2 className={`text-xl font-semibold mb-4 flex items-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      <DocumentTextIcon className="h-5 w-5 mr-2" />
                      Introduction
                    </h2>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
                      We respect your privacy and are committed to protecting your personal data. This privacy policy 
                      will inform you about how we look after your personal data when you visit our website and tell 
                      you about your privacy rights and how the law protects you.
                    </p>

                    <h2 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Information We Collect
                    </h2>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
                      We may collect, use, store and transfer different kinds of personal data about you which we have 
                      grouped together as follows:
                    </p>
                    <ul className={`space-y-2 mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      <li className="flex items-start">
                        <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                        <span>Identity Data (name, username, etc.)</span>
                      </li>
                      <li className="flex items-start">
                        <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                        <span>Contact Data (email address, phone number, etc.)</span>
                      </li>
                      <li className="flex items-start">
                        <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                        <span>Technical Data (IP address, browser type, etc.)</span>
                      </li>
                      <li className="flex items-start">
                        <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                        <span>Usage Data (how you use our website)</span>
                      </li>
                    </ul>

                    <h2 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      How We Use Your Data
                    </h2>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
                      We will only use your personal data when the law allows us to. Most commonly, we will use your 
                      personal data to:
                    </p>
                    <ul className={`space-y-2 mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      <li className="flex items-start">
                        <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                        <span>Provide and maintain our service</span>
                      </li>
                      <li className="flex items-start">
                        <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                        <span>Notify you about changes to our service</span>
                      </li>
                      <li className="flex items-start">
                        <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                        <span>Allow you to participate in interactive features</span>
                      </li>
                      <li className="flex items-start">
                        <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                        <span>Provide customer support</span>
                      </li>
                    </ul>

                    <h2 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Data Security
                    </h2>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
                      We have implemented appropriate security measures to prevent your personal data from being 
                      accidentally lost, used or accessed in an unauthorized way, altered or disclosed. We limit 
                      access to your personal data to those employees and other third parties who have a business 
                      need to know.
                    </p>

                    <h2 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Your Legal Rights
                    </h2>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
                      Under certain circumstances, you have rights under data protection laws in relation to your 
                      personal data:
                    </p>
                    <ul className={`space-y-2 mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      <li className="flex items-start">
                        <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                        <span>Request access to your personal data</span>
                      </li>
                      <li className="flex items-start">
                        <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                        <span>Request correction of your personal data</span>
                      </li>
                      <li className="flex items-start">
                        <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                        <span>Request erasure of your personal data</span>
                      </li>
                      <li className="flex items-start">
                        <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                        <span>Object to processing of your personal data</span>
                      </li>
                    </ul>

                    <h2 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Changes to This Policy
                    </h2>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      We may update our Privacy Policy from time to time. We will notify you of any changes by posting 
                      the new Privacy Policy on this page and updating the "Last updated" date at the top of this 
                      Privacy Policy.
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
    </div>
  );
}

export default PrivacyPolicy;