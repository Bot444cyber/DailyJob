import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { useState, useEffect } from 'react';
import { QuestionMarkCircleIcon, LifebuoyIcon, ChatBubbleBottomCenterTextIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

function HelpCenter() {
  const [darkMode, setDarkMode] = useState(true);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('general');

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

  const faqs = {
    general: [
      {
        question: "How do I create an account?",
        answer: "To create an account, click on the 'Sign Up' button at the top right corner of the page. Fill in your details including your email address and a secure password, then follow the verification steps."
      },
      {
        question: "I forgot my password. How can I reset it?",
        answer: "Click on 'Forgot Password' on the login page. Enter your email address and we'll send you a link to reset your password. Make sure to check your spam folder if you don't see the email."
      },
      {
        question: "Is there a mobile app available?",
        answer: "Yes, our mobile app is available for both iOS and Android devices. You can download it from the App Store or Google Play Store by searching for our app name."
      }
    ],
    account: [
      {
        question: "How do I update my account information?",
        answer: "You can update your account information by going to 'Account Settings' in your profile. From there you can change your personal details, email address, and password."
      },
      {
        question: "Why was my account suspended?",
        answer: "Accounts are typically suspended for violations of our terms of service. If you believe this was done in error, please contact our support team with details about your account."
      },
      {
        question: "How do I delete my account?",
        answer: "To delete your account, go to 'Account Settings' and select 'Delete Account'. Please note this action is irreversible and will permanently remove all your data."
      }
    ],
    payments: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and in some regions, Apple Pay and Google Pay."
      },
      {
        question: "How do I cancel my subscription?",
        answer: "You can cancel your subscription at any time by going to 'Billing' in your account settings. Your subscription will remain active until the end of the current billing period."
      },
      {
        question: "Can I get a refund?",
        answer: "We offer refunds within 14 days of purchase for most subscriptions. Please contact our support team with your purchase details to request a refund."
      }
    ],
    technical: [
      {
        question: "The page isn't loading correctly. What should I do?",
        answer: "First, try refreshing the page. If that doesn't work, clear your browser cache and cookies. If the problem persists, try using a different browser or contact our support team."
      },
      {
        question: "How do I enable cookies for this site?",
        answer: "In your browser settings, look for 'Privacy' or 'Site Settings' and ensure cookies are enabled. You may need to add our site to the allowed list if you're using strict privacy settings."
      },
      {
        question: "Why am I getting error messages?",
        answer: "Error messages can occur for various reasons. Note down the exact error message and when it occurs, then contact our support team with these details for assistance."
      }
    ]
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
                Loading help center...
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
                className="max-w-6xl mx-auto"
              >
                <motion.div variants={itemVariants} className="mb-8 text-center">
                  <div className="flex justify-center mb-4">
                    <LifebuoyIcon className={`h-12 w-12 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                  </div>
                  <h1 className={`text-3xl md:text-4xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Help Center
                  </h1>
                  <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    How can we help you today?
                  </p>
                </motion.div>

                <motion.div variants={itemVariants} className="mb-12">
                  <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="md:w-1/3">
                        <h2 className={`text-xl font-semibold mb-4 flex items-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          <QuestionMarkCircleIcon className="h-5 w-5 mr-2" />
                          FAQ Categories
                        </h2>
                        <div className="space-y-2">
                          {Object.keys(faqs).map((category) => (
                            <button
                              key={category}
                              onClick={() => setActiveCategory(category)}
                              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${activeCategory === category 
                                ? darkMode 
                                  ? 'bg-blue-900 text-white' 
                                  : 'bg-blue-100 text-blue-800'
                                : darkMode 
                                  ? 'hover:bg-gray-700 text-gray-300' 
                                  : 'hover:bg-gray-100 text-gray-600'}`}
                            >
                              {category.charAt(0).toUpperCase() + category.slice(1)} Questions
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      <div className="md:w-2/3">
                        <h2 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} Questions
                        </h2>
                        <div className="space-y-4">
                          {faqs[activeCategory].map((faq, index) => (
                            <div 
                              key={index} 
                              className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}
                            >
                              <h3 className={`font-medium ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                                {faq.question}
                              </h3>
                              <p className={`mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                {faq.answer}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                        <div className="flex items-start mb-6">
                        <div className={`p-3 rounded-lg ${darkMode ? 'bg-blue-900/20' : 'bg-blue-100'} mr-4`}>
                            <ChatBubbleBottomCenterTextIcon className={`h-6 w-6 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                        </div>
                        <div>
                            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} mb-1`}>
                            Still need help?
                            </h2>
                            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Our support team is ready to assist you with any questions.
                            </p>
                        </div>
                        </div>

                        <div className={`p-5 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} border ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}>
                        <div className="flex items-center mb-4">
                            <div className={`p-2 rounded-full ${darkMode ? 'bg-blue-900/30' : 'bg-blue-100'} mr-3`}>
                            <EnvelopeIcon className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                            </div>
                            <h3 className={`text-lg font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                            Email Support
                            </h3>
                        </div>
                        
                        <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
                            Send us an email and we'll respond within 24 hours. Please include:
                        </p>
                        
                        <ul className={`space-y-2 mb-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            <li className="flex items-start">
                            <span className={`inline-block h-1.5 w-1.5 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                            <span>Your account email</span>
                            </li>
                            <li className="flex items-start">
                            <span className={`inline-block h-1.5 w-1.5 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                            <span>A detailed description of your issue</span>
                            </li>
                            <li className="flex items-start">
                            <span className={`inline-block h-1.5 w-1.5 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                            <span>Any relevant screenshots (if applicable)</span>
                            </li>
                        </ul>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <a 
                            href="mailto:support@example.com" 
                            className={`flex-1 text-center px-4 py-3 rounded-lg font-medium transition-colors ${darkMode ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                            >
                            Email Us Now
                            </a>
                            <button 
                            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors ${darkMode ? 'bg-gray-600 hover:bg-gray-500 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}
                            onClick={() => setActiveCategory('general')}
                            >
                            Back to FAQs
                            </button>
                        </div>
                        </div>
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

export default HelpCenter;