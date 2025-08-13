import axios from 'axios';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { useState, useEffect } from 'react';
import { 
    BriefcaseIcon, 
    MapPinIcon, 
    ClockIcon,
    BuildingOfficeIcon,
    ArrowLeftIcon,
    ArrowRightIcon
} from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

function Jobs() {
  const [darkMode, setDarkMode] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCompanies, setSelectedCompanies] = useState([]);
  const jobsPerPage = 5;

  const companies = ['Amazon', 'Google', 'Microsoft', 'Apple'];

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/jobs/getall`);
        if(response.status === false) {
          console.log(`Data error...!`)
        }
        
        console.log(response.data.jobs);
        setJobs(response.data.jobs);
        setLoading(false);
      } 
      catch (error) {
        console.error("Error fetching jobs:", error);
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark', !darkMode);
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Filter jobs by selected companies
  const filteredJobs = selectedCompanies.length > 0
    ? jobs.filter(job => selectedCompanies.includes(job.company))
    : jobs;

  // Calculate current jobs for pagination
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const toggleCompanyFilter = (company) => {
    setSelectedCompanies(prev => 
      prev.includes(company)
        ? prev.filter(c => c !== company)
        : [...prev, company]
    );
    setCurrentPage(1); // Reset to first page when filters change
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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
                Fetching the latest job opportunities...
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
                    Career Opportunities
                  </h1>
                  <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {filteredJobs.length} positions available
                  </p>
                </motion.div>

                {/* Company Filters */}
                <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 mb-8">
                  {companies.map(company => (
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
                  className="grid gap-6 md:grid-cols-1 lg:grid-cols-1"
                  variants={containerVariants}
                >
                  <AnimatePresence>
                    {currentJobs.map((job) => (
                      <motion.div
                        key={job.id}
                        layout
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        exit={{ opacity: 0, scale: 0.9 }}
                        whileHover="hover"
                        className={`p-6 rounded-xl shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'} transition-all duration-300 cursor-pointer`}
                      >
                        <div className="flex flex-col md:flex-row items-start">
                          <div className={`w-full md:w-24 h-24 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} flex items-center justify-center mb-4 md:mb-0 md:mr-6`}>
                            {job.logoUrl ? (
                              <img src={job.logoUrl} alt={job.company} className="w-16 h-16 object-contain" />
                            ) : (
                              <div className="text-gray-500">
                                <BuildingOfficeIcon className="h-10 w-10" />
                              </div>
                            )}
                          </div>
                          
                          <div className="flex-1 w-full">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                              <div>
                                <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                  {job.position}
                                </h3>
                                <div className="flex items-center mt-1">
                                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mr-3`}>
                                    {job.company}
                                  </p>
                                  <span className={`text-xs px-2 py-1 rounded ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                                    {job.location.split(',')[0].trim()}
                                  </span>
                                </div>
                              </div>
                              <a 
                                href={job.link} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className={`mt-3 md:mt-0 px-4 py-2 text-sm rounded-md flex items-center justify-center ${darkMode ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-blue-500 text-white hover:bg-blue-600'} transition-colors`}
                              >
                                <BriefcaseIcon className="h-4 w-4 mr-2" />
                                Apply Now
                              </a>
                            </div>
                            
                            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                              <div className={`flex items-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                <MapPinIcon className="h-4 w-4 mr-1" />
                                {job.location}
                              </div>
                              <div className={`flex items-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                <ClockIcon className="h-4 w-4 mr-1" />
                                Posted {formatDate(job.postedDate)}
                              </div>
                            </div>
                            
                            <div className="mt-4">
                              <div className="flex flex-wrap gap-2">
                                {job.company === 'Amazon' && (
                                  <span className={`px-3 py-1 text-xs rounded-full ${darkMode ? 'bg-orange-900 text-orange-200' : 'bg-orange-100 text-orange-800'}`}>
                                    E-commerce
                                  </span>
                                )}
                                {job.company === 'Google' && (
                                  <span className={`px-3 py-1 text-xs rounded-full ${darkMode ? 'bg-green-900 text-green-200' : 'bg-green-100 text-green-800'}`}>
                                    Tech Giant
                                  </span>
                                )}
                                {job.company === 'Microsoft' && (
                                  <span className={`px-3 py-1 text-xs rounded-full ${darkMode ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-800'}`}>
                                    Software
                                  </span>
                                )}
                                {job.company === 'Apple' && (
                                  <span className={`px-3 py-1 text-xs rounded-full ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                                    Hardware
                                  </span>
                                )}
                                {job.position.toLowerCase().includes('supply chain') && (
                                  <span className={`px-3 py-1 text-xs rounded-full ${darkMode ? 'bg-purple-900 text-purple-200' : 'bg-purple-100 text-purple-800'}`}>
                                    Supply Chain
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>

                {/* Simplified Pagination */}
                {filteredJobs.length > jobsPerPage && (
                  <motion.div 
                    variants={itemVariants}
                    className="flex items-center justify-center mt-8 space-x-4"
                  >
                    <button
                      onClick={prevPage}
                      disabled={currentPage === 1}
                      className={`px-4 py-2 rounded-md flex items-center ${darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'} ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <ArrowLeftIcon className="h-5 w-5 mr-2" />
                      Previous
                    </button>
                    
                    <span className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Page {currentPage} of {totalPages}
                    </span>
                    
                    <button
                      onClick={nextPage}
                      disabled={currentPage === totalPages}
                      className={`px-4 py-2 rounded-md flex items-center ${darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'} ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      Next
                      <ArrowRightIcon className="h-5 w-5 ml-2" />
                    </button>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
    </div>
  );
}

export default Jobs;