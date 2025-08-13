import { Link } from 'react-router-dom';
import { BriefcaseIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

function Footer({ darkMode }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <footer className={`mt-16 ${darkMode ? 'bg-gray-900 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
      <div className="container mx-auto px-4 py-12">
        <div className={`mt-12 pt-8 border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
          <motion.div 
            className="flex flex-col md:flex-row items-center justify-between gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
          >
            <motion.div 
              className="flex items-center space-x-3"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div 
                className={`w-10 h-10 rounded-lg ${darkMode ? 'bg-blue-600' : 'bg-blue-500'} flex items-center justify-center shadow-md`}
                whileHover={{ 
                  rotate: [0, 10, -10, 0],
                  transition: { duration: 0.5 }
                }}
              >
                <BriefcaseIcon className="h-5 w-5 text-white" />
              </motion.div>
              <span className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                CodeJobsDaily
              </span>
            </motion.div>

            <motion.div 
              className="flex space-x-8"
              variants={itemVariants}
            >
                <Link
                    to="/privacy"
                    className={`
                    font-medium text-sm
                    transition-all duration-300
                    ${darkMode ? 
                        'text-gray-300 hover:text-blue-400' : 
                        'text-gray-700 hover:text-blue-600'}
                    relative
                    after:content-[''] after:absolute after:bottom-0 after:left-0 
                    after:w-0 after:h-[2px] 
                    after:transition-all after:duration-300
                    ${darkMode ? 
                        'after:bg-blue-400' : 
                        'after:bg-blue-600'}
                    hover:after:w-full
                    group
                    `}
                >
                    <motion.span
                      className="inline-block"
                      whileHover={{ 
                        y: -2,
                        transition: { type: "spring", stiffness: 300 }
                      }}
                    >
                      Privacy Policy
                    </motion.span>
                </Link>
                <Link
                    to="/help"
                    className={`
                    font-medium text-sm
                    transition-all duration-300
                    ${darkMode ? 
                        'text-gray-300 hover:text-blue-400' : 
                        'text-gray-700 hover:text-blue-600'}
                    relative
                    after:content-[''] after:absolute after:bottom-0 after:left-0 
                    after:w-0 after:h-[2px] 
                    after:transition-all after:duration-300
                    ${darkMode ? 
                        'after:bg-blue-400' : 
                        'after:bg-blue-600'}
                    hover:after:w-full
                    group
                    `}
                >
                    <motion.span
                      className="inline-block"
                      whileHover={{ 
                        y: -2,
                        transition: { type: "spring", stiffness: 300 }
                      }}
                    >
                      Help Center
                    </motion.span>
                </Link>
            </motion.div>

            <motion.div 
              className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              &copy; {new Date().getFullYear()} TechCareers. All rights reserved.
            </motion.div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;