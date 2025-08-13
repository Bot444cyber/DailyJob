import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { useState, useEffect } from 'react';
import { 
    ArrowTopRightOnSquareIcon,
    BriefcaseIcon,
    MagnifyingGlassIcon,
    GlobeAltIcon
} from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

function Resources() {
  const [darkMode, setDarkMode] = useState(true);
  const [loading, setLoading] = useState(true);
  const [logosLoaded, setLogosLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      // Additional delay for logos to appear smoothly
      setTimeout(() => setLogosLoaded(true), 300);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark', !darkMode);
  };

  const jobSites = [
    {
      id: 1,
      name: "LinkedIn Jobs",
      url: "https://www.linkedin.com/jobs",
      domain: "linkedin.com",
      description: "Professional networking and job search platform with millions of listings worldwide.",
      category: "General"
    },
    {
      id: 2,
      name: "Indeed",
      url: "https://www.indeed.com",
      domain: "indeed.com",
      description: "One of the largest job search engines aggregating listings from many sources.",
      category: "General"
    },
    {
      id: 3,
      name: "Glassdoor",
      url: "https://www.glassdoor.com",
      domain: "glassdoor.com",
      description: "Job search with company reviews and salary information from employees.",
      category: "General"
    },
    {
      id: 4,
      name: "AngelList",
      url: "https://angel.co/jobs",
      domain: "angel.co",
      description: "Job board focused on startups and tech companies, especially for remote roles.",
      category: "Tech"
    },
    {
      id: 5,
      name: "We Work Remotely",
      url: "https://weworkremotely.com",
      domain: "weworkremotely.com",
      description: "Largest remote work community in the world with curated job listings.",
      category: "Remote"
    },
    {
      id: 6,
      name: "Stack Overflow Jobs",
      url: "https://stackoverflow.com/jobs",
      domain: "stackoverflow.com",
      description: "Tech-focused job board with developer-centric positions.",
      category: "Tech"
    },
    {
      id: 7,
      name: "RemoteOK",
      url: "https://remoteok.com",
      domain: "remoteok.com",
      description: "Remote job board with positions from around the world.",
      category: "Remote"
    },
    {
      id: 8,
      name: "Dribbble Jobs",
      url: "https://dribbble.com/jobs",
      domain: "dribbble.com",
      description: "Creative jobs for designers, illustrators, and artists.",
      category: "Creative"
    }
  ];

  const getLogoUrl = (domain) => {
    return `https://logo.clearbit.com/${domain}?size=128`;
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
                Loading job search resources...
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
                    Job Search Resources
                  </h1>
                  <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Popular platforms to find your next opportunity
                  </p>
                </motion.div>

                <motion.div 
                  className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  variants={containerVariants}
                >
                  {jobSites.map((site) => (
                    <motion.div
                      key={site.id}
                      layout
                      variants={itemVariants}
                      whileHover="hover"
                      className={`p-6 rounded-xl shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'} transition-all duration-300`}
                    >
                      <div className="flex flex-col items-center mb-4">
                        <div className={`w-20 h-20 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} flex items-center justify-center mb-3 overflow-hidden`}>
                          <img 
                            src={getLogoUrl(site.domain)} 
                            alt={`${site.name} logo`}
                            className={`w-16 h-16 object-contain transition-opacity duration-300 ${logosLoaded ? 'opacity-100' : 'opacity-0'}`}
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'block';
                            }}
                          />
                          <GlobeAltIcon 
                            className="h-8 w-8 text-gray-500 hidden" 
                            style={{ display: logosLoaded ? 'none' : 'block' }}
                          />
                        </div>
                        <div className="text-center">
                          <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {site.name}
                          </h3>
                          <span className={`text-xs px-2 py-1 rounded-full ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                            {site.category}
                          </span>
                        </div>
                      </div>
                      
                      <p className={`mt-2 text-sm text-center ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {site.description}
                      </p>
                      
                      <div className="mt-4 flex justify-center">
                        <a 
                          href={site.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className={`inline-flex items-center text-sm font-medium ${
                            darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                          }`}
                        >
                          Visit Site
                          <ArrowTopRightOnSquareIcon className="h-4 w-4 ml-1" />
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                <motion.div 
                  variants={itemVariants}
                  className={`mt-12 p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}
                >
                  <h2 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    <MagnifyingGlassIcon className="h-5 w-5 inline mr-2" />
                    Job Search Tips
                  </h2>
                  <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    <li className="flex items-start">
                      <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                      <span>Customize your resume for each application</span>
                    </li>
                    <li className="flex items-start">
                      <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                      <span>Set up job alerts on multiple platforms</span>
                    </li>
                    <li className="flex items-start">
                      <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                      <span>Network with professionals in your desired industry</span>
                    </li>
                    <li className="flex items-start">
                      <span className={`inline-block h-2 w-2 rounded-full mt-2 mr-2 ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`}></span>
                      <span>Follow up after applications and interviews</span>
                    </li>
                  </ul>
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

export default Resources;