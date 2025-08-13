import { Link } from 'react-router-dom';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { useState, useEffect } from 'react';
import { 
    BuildingOfficeIcon,
    MapPinIcon,
    UserGroupIcon,
    BriefcaseIcon
} from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

function Companies() {
  const [darkMode, setDarkMode] = useState(true);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCompanies, setSelectedCompanies] = useState([]);

  const companyFilters = ['Amazon', 'Google', 'Apple', 'Microsoft'];

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const mockCompanies = [
          {
            id: 1,
            name: "Amazon",
            logo: "https://logo.clearbit.com/amazon.com",
            industry: "E-commerce & Cloud Computing",
            location: "Seattle, WA",
            employees: "1,000,000+",
            jobs: 24,
            description: "Global leader in e-commerce, cloud computing, digital streaming, and artificial intelligence.",
            featured: true
          },
          {
            id: 2,
            name: "Google",
            logo: "https://logo.clearbit.com/google.com",
            industry: "Technology & Internet Services",
            location: "Mountain View, CA",
            employees: "150,000+",
            jobs: 32,
            description: "Multinational technology company specializing in Internet-related services and products.",
            remote: true
          },
          {
            id: 3,
            name: "Apple",
            logo: "https://logo.clearbit.com/apple.com",
            industry: "Consumer Electronics",
            location: "Cupertino, CA",
            employees: "150,000+",
            jobs: 18,
            description: "Designs, develops, and sells consumer electronics, computer software, and online services."
          },
          {
            id: 4,
            name: "Microsoft",
            logo: "https://logo.clearbit.com/microsoft.com",
            industry: "Software & Cloud Computing",
            location: "Redmond, WA",
            employees: "200,000+",
            jobs: 28,
            description: "Develops, manufactures, licenses, supports, and sells computer software and related services.",
            new: true
          },
          {
            id: 5,
            name: "Meta",
            logo: "https://logo.clearbit.com/meta.com",
            industry: "Social Media & Technology",
            location: "Menlo Park, CA",
            employees: "80,000+",
            jobs: 15,
            description: "Technology conglomerate that owns Facebook, Instagram, WhatsApp, and other products."
          },
          {
            id: 6,
            name: "Tesla",
            logo: "https://logo.clearbit.com/tesla.com",
            industry: "Automotive & Energy",
            location: "Austin, TX",
            employees: "100,000+",
            jobs: 12,
            description: "Designs and manufactures electric vehicles, battery energy storage, and solar products."
          }
        ];
        
        setCompanies(mockCompanies);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching companies:", error);
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark', !darkMode);
  };

  const toggleCompanyFilter = (company) => {
    setSelectedCompanies(prev => 
      prev.includes(company)
        ? prev.filter(c => c !== company)
        : [...prev, company]
    );
  };

  const filteredCompanies = selectedCompanies.length > 0
    ? companies.filter(company => selectedCompanies.includes(company.name))
    : companies;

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
    },
    hover: {
      scale: 1.02,
      transition: { duration: 0.2 }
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
                Loading top companies...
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
                  <h1 className={`text-3xl md:text-4xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Top Tech Companies
                  </h1>
                  <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {filteredCompanies.length} companies hiring now
                  </p>
                </motion.div>

                {/* Company Filters */}
                <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 mb-8">
                  {companyFilters.map(company => (
                    <button
                      key={company}
                      onClick={() => toggleCompanyFilter(company)}
                      className={`px-4 py-2 rounded-md font-medium transition-all ${
                        selectedCompanies.includes(company)
                          ? darkMode
                            ? 'bg-blue-600 text-white'
                            : 'bg-blue-500 text-white'
                          : darkMode
                            ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {company}
                    </button>
                  ))}
                  {selectedCompanies.length > 0 && (
                    <button
                      onClick={() => setSelectedCompanies([])}
                      className={`px-4 py-2 rounded-md font-medium ${
                        darkMode
                          ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                          : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                      }`}
                    >
                      Clear All
                    </button>
                  )}
                </motion.div>

                <motion.div 
                  className="grid gap-6 md:grid-cols-2 lg:grid-cols-2"
                  variants={containerVariants}
                >
                  <AnimatePresence>
                    {filteredCompanies.map((company) => (
                      <motion.div
                        key={company.id}
                        layout
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        exit={{ opacity: 0, scale: 0.9 }}
                        whileHover="hover"
                        className={`p-6 rounded-xl shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'} transition-all duration-300 cursor-pointer`}
                      >
                        <div className="flex items-start">
                          <div className={`w-16 h-16 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} flex items-center justify-center mr-4`}>
                            {company.logo ? (
                              <img src={company.logo} alt={company.name} className="w-12 h-12 object-contain" />
                            ) : (
                              <div className="text-gray-500">
                                <BuildingOfficeIcon className="h-8 w-8" />
                              </div>
                            )}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                {company.name}
                              </h3>
                              {company.featured && (
                                <span className={`px-2 py-1 text-xs rounded-full ${darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-700'}`}>
                                  Featured
                                </span>
                              )}
                              {company.new && (
                                <span className={`px-2 py-1 text-xs rounded-full ${darkMode ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-700'}`}>
                                  New
                                </span>
                              )}
                            </div>
                            
                            <p className={`mt-1 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{company.industry}</p>
                            
                            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                              <div className={`flex items-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                <MapPinIcon className="h-4 w-4 mr-1" />
                                {company.location}
                              </div>
                              <div className={`flex items-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                <UserGroupIcon className="h-4 w-4 mr-1" />
                                {company.employees} employees
                              </div>
                              <div className={`flex items-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                <BriefcaseIcon className="h-4 w-4 mr-1" />
                                {company.jobs} open positions
                              </div>
                            </div>
                            
                            <p className={`mt-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'} text-sm`}>
                              {company.description}
                            </p>
                            
                            <div className="mt-4">
                              <Link 
                                to="/jobs" 
                                className={`px-4 py-2 rounded-md font-medium transition-all inline-block ${
                                  darkMode 
                                    ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                                }`}
                              >
                                View Openings
                              </Link>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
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

export default Companies;
