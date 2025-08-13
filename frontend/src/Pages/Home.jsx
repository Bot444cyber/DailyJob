import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { 
  ArrowRightIcon,
  BriefcaseIcon,
  ChartBarIcon,
  StarIcon,
  CheckCircleIcon,
  UsersIcon,
  GlobeAltIcon,
  BuildingOfficeIcon,
  BoltIcon
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = ({ darkMode }) => {
  // Animation configurations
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
        type: "spring",
        stiffness: 100,
        damping: 10,
        duration: 0.5
      }
    }
  };

  // Updated with real tech company names and logos
  const featuredCompanies = [
    { 
      id: 1, 
      name: "Google", 
      jobs: 42, 
      logo: "https://logo.clearbit.com/google.com", 
      description: "Search engine and cloud computing company",
      rating: 4.9,
      industry: "Technology"
    },
    { 
      id: 2, 
      name: "Microsoft", 
      jobs: 36, 
      logo: "https://logo.clearbit.com/microsoft.com", 
      description: "Computer software and hardware manufacturer",
      rating: 4.8,
      industry: "Software"
    },
    { 
      id: 3, 
      name: "Apple", 
      jobs: 28, 
      logo: "https://logo.clearbit.com/apple.com", 
      description: "Consumer electronics and software company",
      rating: 4.7,
      industry: "Hardware"
    },
    { 
      id: 4, 
      name: "Amazon", 
      jobs: 51, 
      logo: "https://logo.clearbit.com/amazon.com", 
      description: "E-commerce and cloud computing services",
      rating: 4.6,
      industry: "E-commerce"
    }
  ];

  const stats = [
    { id: 1, name: 'Total Jobs', value: '1,200+', icon: BriefcaseIcon },
    { id: 2, name: 'Companies Hiring', value: '500+', icon: BuildingOfficeIcon },
    { id: 3, name: 'Successful Placements', value: '8,000+', icon: CheckCircleIcon },
    { id: 4, name: 'Happy Candidates', value: '10,000+', icon: UsersIcon },
  ];

  const features = [
    {
      name: 'Fast Hiring Process',
      description: 'Our streamlined process connects you with employers quickly',
      icon: BoltIcon,
    },
    {
      name: 'Global Opportunities',
      description: 'Access job opportunities from companies worldwide',
      icon: GlobeAltIcon,
    },
    {
      name: 'Verified Companies',
      description: 'All listed companies are thoroughly vetted for authenticity',
      icon: CheckCircleIcon,
    },
    {
      name: 'Career Guidance',
      description: 'Get expert advice to boost your career prospects',
      icon: UsersIcon,
    },
  ];

  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header darkMode={darkMode} />
      
      {/* Hero Section */}
      <section className={`relative py-24 ${darkMode ? 'bg-gray-800' : 'bg-gradient-to-r from-blue-50 to-indigo-50'}`}>
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h1 
              className={`text-4xl md:text-6xl font-bold mb-6 leading-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}
              variants={itemVariants}
            >
              Find Your <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">Dream Tech Job</span>
            </motion.h1>
            
            <motion.p 
              className={`text-xl md:text-2xl mb-10 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
              variants={itemVariants}
            >
              Join thousands of developers who found their perfect role through our platform
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/jobs" 
                className={`px-8 py-4 rounded-xl font-semibold ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3`}
              >
                <BriefcaseIcon className="h-6 w-6" />
                Browse All Jobs
              </Link>
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              className={`mt-12 p-4 rounded-xl inline-flex items-center ${darkMode ? 'bg-gray-700' : 'bg-white shadow-md'}`}
            >
              <div className="flex -space-x-2 mr-4">
                {[1, 2, 3, 4].map((item) => (
                  <div 
                    key={item} 
                    className={`h-10 w-10 rounded-full ${darkMode ? 'bg-gray-600' : 'bg-blue-100'} border-2 ${darkMode ? 'border-gray-800' : 'border-white'}`}
                  ></div>
                ))}
              </div>
              <div>
                <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Trusted by 5,000+ candidates</p>
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <StarIcon key={star} className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-500'}`} />
                  ))}
                  <span className={`ml-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>4.9/5</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`py-16 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="container mx-auto px-6">
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.id}
                className={`p-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} text-center`}
                variants={itemVariants}
              >
                <div className={`w-16 h-16 mx-auto rounded-full ${darkMode ? 'bg-gray-600' : 'bg-blue-100'} flex items-center justify-center mb-4`}>
                  <stat.icon className={`h-8 w-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{stat.value}</h3>
                <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{stat.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Why Choose Us</h2>
            <p className={`max-w-2xl mx-auto text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              We connect top talent with leading tech companies worldwide
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {features.map((feature) => (
              <motion.div
                key={feature.name}
                className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'} shadow-sm transition-all`}
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className={`w-12 h-12 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-blue-100'} flex items-center justify-center mb-4`}>
                  <feature.icon className={`h-6 w-6 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{feature.name}</h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Companies Section */}
      <section className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Featured Companies</h2>
            <p className={`max-w-2xl mx-auto text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Work with the most innovative teams in the industry
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            {featuredCompanies.map((company) => (
              <motion.div 
                key={company.id}
                className={`rounded-2xl p-6 transition-all ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'} border ${darkMode ? 'border-gray-600 hover:border-blue-500' : 'border-gray-200 hover:border-blue-400'} shadow-sm hover:shadow-md`}
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 w-20 h-20 rounded-full bg-white p-2 shadow-md flex items-center justify-center overflow-hidden">
                    <img 
                      src={company.logo} 
                      alt={`${company.name} logo`} 
                      className="w-full h-full object-contain rounded-full"
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%2280%22%20height%3D%2280%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2080%2080%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3Cstyle%20type%3D%22text%2Fcss%22%3E%23holder_18945cb716a%20text%20%7B%20fill%3A%23AAAAAA%3Bfont-weight%3Abold%3Bfont-family%3AArial%2C%20Helvetica%2C%20Open%20Sans%2C%20sans-serif%2C%20monospace%3Bfont-size%3A10pt%20%7D%20%3C%2Fstyle%3E%3C%2Fdefs%3E%3Cg%20id%3D%22holder_18945cb716a%22%3E%3Crect%20width%3D%2280%22%20height%3D%2280%22%20fill%3D%22%23EEEEEE%22%3E%3C%2Frect%3E%3Cg%3E%3Ctext%20x%3D%2218.5%22%20y%3D%2242.5%22%3E80x80%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E"
                      }}
                    />
                  </div>
                  <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{company.name}</h3>
                  <p className={`text-sm mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{company.industry}</p>
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon 
                        key={i} 
                        className={`h-4 w-4 ${i < Math.floor(company.rating) ? (darkMode ? 'text-yellow-400' : 'text-yellow-500') : (darkMode ? 'text-gray-600' : 'text-gray-300')}`} 
                      />
                    ))}
                    <span className={`ml-1 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{company.rating}</span>
                  </div>
                  <p className={`text-sm mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{company.description}</p>
                  <div className={`mt-auto px-5 py-2 rounded-lg text-sm font-medium ${darkMode ? 'bg-gray-600' : 'bg-white'} border ${darkMode ? 'border-gray-500' : 'border-gray-200'} shadow-sm`}>
                    Jobs Available
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link 
              to="/jobs"
              className={`inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold ${darkMode ? 'bg-gray-700 hover:bg-gray-600 border-gray-600' : 'bg-white hover:bg-gray-50 border-gray-200'} border shadow-md hover:shadow-lg transition-all`}
            >
              <ChartBarIcon className={`h-6 w-6 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
              <span>Explore All Job Opportunities</span>
              <ArrowRightIcon className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-r from-blue-50 to-indigo-50'}`}>
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Ready to find your dream job?</h2>
            <p className={`text-xl mb-10 max-w-2xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Join thousands of professionals who boosted their careers with us
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/jobs" 
                className={`px-8 py-4 rounded-xl font-semibold ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3`}
              >
                <BriefcaseIcon className="h-6 w-6" />
                Browse Jobs
              </Link>
              <Link 
                to="/register" 
                className={`px-8 py-4 rounded-xl font-semibold ${darkMode ? 'bg-gray-700 hover:bg-gray-600 border-gray-600' : 'bg-white hover:bg-gray-50 border-gray-200'} border transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3`}
              >
                <UsersIcon className="h-6 w-6" />
                Create Account
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer darkMode={darkMode} />
    </div>
  );
};

export default Home;