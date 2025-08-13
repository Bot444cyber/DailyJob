import axios from 'axios';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { toast, Bounce } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import {
  UserCircleIcon,
  EnvelopeIcon,
  IdentificationIcon,
  ArrowLeftIcon,
  ChartBarIcon,
  Cog6ToothIcon as CogIcon,
  UsersIcon,
  BriefcaseIcon as JobsIcon,
  CalendarIcon,
  BellIcon,
  MagnifyingGlassIcon as SearchIcon,
  ArrowLeftOnRectangleIcon as LogoutIcon,
  ShieldCheckIcon,
  CircleStackIcon as DatabaseIcon,
  GlobeAltIcon,
  CloudArrowDownIcon as ScrapeIcon,
  ServerIcon,
  ClockIcon,
  TrashIcon,
  PencilIcon,
  Bars3Icon as MenuIcon,
  XMarkIcon as CloseIcon,
  BuildingOfficeIcon,
  MapPinIcon
} from '@heroicons/react/24/outline';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [stats, setStats] = useState({
    totalJobs: 0,
    activeUsers: 0,
    newJobsToday: 0,
    companies: 0
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [usersPagination, setUsersPagination] = useState({
    currentPage: 1,
    pageSize: 10,
    totalItems: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false
  });
  const [jobsPagination, setJobsPagination] = useState({
    currentPage: 1,
    pageSize: 10,
    totalItems: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false
  });

  // Decode token function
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

  const fetchUsers = async (page = 1) => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/users/getall?page=${page}&limit=10`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (response.data.success && response.data.data) {
        setUsers(response.data.data);
        setUsersPagination({
          currentPage: response.data.meta.pagination.currentPage,
          pageSize: response.data.meta.pagination.pageSize,
          totalItems: response.data.meta.pagination.totalItems,
          totalPages: response.data.meta.pagination.totalPages,
          hasNextPage: response.data.meta.pagination.hasNextPage,
          hasPreviousPage: response.data.meta.pagination.hasPreviousPage
        });
        
        setStats(prev => ({
          ...prev,
          activeUsers: response.data.meta.pagination.totalItems
        }));
        
        toast.success('Users fetched successfully.', {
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
      else {
        toast.error('No users found.', {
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
      }
    } 
    catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Error fetching users. Please try again.', {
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
    } 
    finally {
      setLoading(false);
    }
  };

  const fetchJobs = async (page = 1) => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/jobs/sorted?page=${page}&limit=10`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (response.data.success && response.data.data) {
        setJobs(response.data.data);
        setStats(prev => ({
          ...prev,
          totalJobs: response.data.meta.pagination.totalItems,
          companies: [...new Set(response.data.data.map(job => job.company))].length
        }));
        
        setJobsPagination({
          currentPage: response.data.meta.pagination.currentPage,
          pageSize: response.data.meta.pagination.pageSize,
          totalItems: response.data.meta.pagination.totalItems,
          totalPages: response.data.meta.pagination.totalPages,
          hasNextPage: response.data.meta.pagination.hasNextPage,
          hasPreviousPage: response.data.meta.pagination.hasPreviousPage
        });
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
      toast.error('Error fetching jobs. Please try again.', {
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
    }
  };

  useEffect(() => {
    const tokenData = decodeToken();
    if (!tokenData || tokenData.role !== 'ADMIN') {
      navigate('/login');
      return;
    }

    setUser({
      name: tokenData.name || 'Admin',
      email: tokenData.email || 'admin@example.com',
      role: tokenData.role || 'ADMIN'
    });

    fetchUsers();
    fetchJobs();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const filteredUsers = users.filter(user => 
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredJobs = jobs.filter(job => 
    job.position?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const markNotificationAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? {...n, read: true} : n
    ));
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const handleUsersPageChange = (page) => {
    fetchUsers(page);
  };

  const handleJobsPageChange = (page) => {
    fetchJobs(page);
  };

  const showAccessDenied = () => {
    toast.error('Access denied: This action is disabled.', {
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
  };

  if (!user || loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Mobile menu button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? (
          <CloseIcon className="h-6 w-6" />
        ) : (
          <MenuIcon className="h-6 w-6" />
        )}
      </button>

      {/* Sidebar */}
      <div className={`${mobileMenuOpen ? 'block' : 'hidden'} md:flex md:flex-shrink-0 fixed md:relative inset-0 z-40 bg-white dark:bg-gray-800 md:bg-transparent`}>
        <div className="flex flex-col w-64 h-full bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-center h-16 px-4 bg-blue-600 dark:bg-blue-700">
            <Link to={'/home'} onClick={() => setMobileMenuOpen(false)}>
              <h1 className="text-white font-semibold text-lg">CODEJOBSDAILY</h1>
            </Link>
          </div>
          <div className="flex flex-col flex-grow px-4 py-4 overflow-y-auto">
            <nav className="flex-1 space-y-2">
              <button
                onClick={() => { setActiveTab('dashboard'); setMobileMenuOpen(false); }}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg w-full ${activeTab === 'dashboard' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100' : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'}`}
              >
                <ChartBarIcon className="h-5 w-5 mr-3" />
                Dashboard
              </button>
              <button
                onClick={() => { setActiveTab('jobs'); setMobileMenuOpen(false); }}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg w-full ${activeTab === 'jobs' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100' : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'}`}
              >
                <JobsIcon className="h-5 w-5 mr-3" />
                Job Listings
              </button>
              <button
                onClick={() => { setActiveTab('users'); setMobileMenuOpen(false); }}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg w-full ${activeTab === 'users' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100' : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'}`}
              >
                <UsersIcon className="h-5 w-5 mr-3" />
                User Management
              </button>
            </nav>
            <div className="mt-auto pb-4">
              <button
                onClick={handleLogout}
                className="flex items-center px-4 py-3 text-sm font-medium rounded-lg w-full text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                <LogoutIcon className="h-5 w-5 mr-3" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay for mobile menu */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top Navigation */}
        <header className="bg-white dark:bg-gray-800 shadow-sm z-10">
          <div className="flex items-center justify-between h-16 px-4">
            <div className="flex items-center">
              <h1 className="text-lg font-semibold text-gray-800 dark:text-white capitalize">{activeTab}</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                
              </div>
              <div className="relative">
                <div className="flex items-center space-x-2">
                  <UserCircleIcon className="h-8 w-8 text-gray-500 dark:text-gray-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{user.name}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-gray-900">
          {activeTab === 'dashboard' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 md:p-6">
                  <div className="flex items-center">
                    <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
                      <JobsIcon className="h-5 w-5 md:h-6 md:w-6" />
                    </div>
                    <div className="ml-4">
                      <p className="text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400">Total Jobs</p>
                      <p className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-white">{stats.totalJobs}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 md:p-6">
                  <div className="flex items-center">
                    <div className="p-3 rounded-full bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300">
                      <UsersIcon className="h-5 w-5 md:h-6 md:w-6" />
                    </div>
                    <div className="ml-4">
                      <p className="text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400">Total Users</p>
                      <p className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-white">{usersPagination.totalItems}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 md:p-6">
                  <div className="flex items-center">
                    <div className="p-3 rounded-full bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-300">
                      <CalendarIcon className="h-5 w-5 md:h-6 md:w-6" />
                    </div>
                    <div className="ml-4">
                      <p className="text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400">New Jobs Today</p>
                      <p className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-white">+{stats.newJobsToday}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 md:p-6">
                  <div className="flex items-center">
                    <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300">
                      <BuildingOfficeIcon className="h-5 w-5 md:h-6 md:w-6" />
                    </div>
                    <div className="ml-4">
                      <p className="text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400">Companies</p>
                      <p className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-white">{stats.companies}</p>
                    </div>
                  </div>
                </div>
              </div>

            {/* Inside the Dashboard tab section */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 md:p-6 mb-6">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {notifications.length > 0 ? (
                  notifications.map(notification => (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`p-3 rounded-lg ${!notification.read ? 'bg-blue-50 dark:bg-blue-900/30 border-l-4 border-blue-500' : 'bg-gray-50 dark:bg-gray-700'}`}
                      onClick={() => markNotificationAsRead(notification.id)}
                    >
                      <div className="flex items-start">
                        <div className={`flex-shrink-0 h-5 w-5 mt-0.5 ${!notification.read ? 'text-blue-500' : 'text-gray-400'}`}>
                          {notification.type === 'system' ? (
                            <CogIcon className="h-5 w-5" />
                          ) : notification.type === 'user' ? (
                            <UserCircleIcon className="h-5 w-5" />
                          ) : (
                            <BellIcon className="h-5 w-5" />
                          )}
                        </div>
                        <div className="ml-3 flex-1">
                          <div className="flex items-center justify-between">
                            <p className={`text-sm ${!notification.read ? 'font-semibold text-gray-800 dark:text-white' : 'text-gray-600 dark:text-gray-300'}`}>
                              {notification.text}
                            </p>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {notification.time}
                            </span>
                          </div>
                          {notification.subtext && (
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                              {notification.subtext}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center justify-center py-12 px-4 text-center"
                  >
                    <div className="p-4 mb-4 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                      <BellIcon className="h-8 w-8 text-blue-500 dark:text-blue-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-2">
                      No Activity Yet
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 max-w-md text-sm">
                      Your activity feed will appear here when there are updates.
                      Start exploring to generate some activity!
                    </p>
                    <button
                      onClick={() => fetchUsers()} // Or any other action you want
                      className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm"
                    >
                      Refresh Activity
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
            </motion.div>
          )}

          {activeTab === 'jobs' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 md:p-6 mb-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 md:mb-6">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 md:mb-0">Job Listings</h2>
                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon className="h-4 w-4 md:h-5 md:w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        placeholder="Search jobs..."
                        className="pl-9 pr-4 py-2 text-sm md:text-base border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white w-full"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <button 
                      onClick={() => fetchJobs(jobsPagination.currentPage)}
                      className="px-3 py-2 md:px-4 md:py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm md:text-base"
                    >
                      Refresh Jobs
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th scope="col" className="px-4 py-3 md:px-6 md:py-3 text-left text-xs md:text-sm font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Position</th>
                        <th scope="col" className="px-4 py-3 md:px-6 md:py-3 text-left text-xs md:text-sm font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Company</th>
                        <th scope="col" className="px-4 py-3 md:px-6 md:py-3 text-left text-xs md:text-sm font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Location</th>
                        <th scope="col" className="px-4 py-3 md:px-6 md:py-3 text-left text-xs md:text-sm font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Posted</th>
                        <th scope="col" className="px-4 py-3 md:px-6 md:py-3 text-left text-xs md:text-sm font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {filteredJobs.length > 0 ? (
                        filteredJobs.map((job) => (
                          <tr key={job.id}>
                            <td className="px-4 py-3 md:px-6 md:py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                {job.logoUrl && (
                                  <img 
                                    src={job.logoUrl} 
                                    alt={`${job.company} logo`} 
                                    className="h-8 w-8 rounded-full mr-3"
                                    onError={(e) => {
                                      e.target.onerror = null;
                                      e.target.src = 'https://via.placeholder.com/40';
                                    }}
                                  />
                                )}
                                <div className="text-xs md:text-sm font-medium text-gray-900 dark:text-white">{job.position}</div>
                              </div>
                            </td>
                            <td className="px-4 py-3 md:px-6 md:py-4 whitespace-nowrap text-xs md:text-sm text-gray-900 dark:text-white">{job.company}</td>
                            <td className="px-4 py-3 md:px-6 md:py-4 whitespace-nowrap text-xs md:text-sm text-gray-900 dark:text-white">
                              <div className="flex items-center">
                                <MapPinIcon className="h-4 w-4 mr-1 text-gray-500 dark:text-gray-400" />
                                {job.location}
                              </div>
                            </td>
                            <td className="px-4 py-3 md:px-6 md:py-4 whitespace-nowrap text-xs md:text-sm text-gray-500 dark:text-gray-400">
                              {formatDate(job.postedDate)}
                            </td>
                            <td className="px-4 py-3 md:px-6 md:py-4 whitespace-nowrap text-xs md:text-sm font-medium space-x-1 md:space-x-2">
                              <a 
                                href={job.link} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                              >
                                View
                              </a>
                              <button 
                                onClick={showAccessDenied}
                                className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                              >
                                <TrashIcon className="h-3 w-3 md:h-4 md:w-4 inline mr-1" /> Remove
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="px-4 py-4 text-center text-gray-500 dark:text-gray-400">
                            No jobs found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Jobs Pagination */}
                {jobsPagination.totalPages > 1 && (
                  <div className="flex items-center justify-between mt-4">
                    <div className="text-sm text-gray-700 dark:text-gray-300">
                      Showing <span className="font-medium">{(jobsPagination.currentPage - 1) * jobsPagination.pageSize + 1}</span> to{' '}
                      <span className="font-medium">{Math.min(jobsPagination.currentPage * jobsPagination.pageSize, jobsPagination.totalItems)}</span> of{' '}
                      <span className="font-medium">{jobsPagination.totalItems}</span> jobs
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleJobsPageChange(jobsPagination.currentPage - 1)}
                        disabled={!jobsPagination.hasPreviousPage}
                        className={`px-3 py-1 rounded-md ${jobsPagination.hasPreviousPage ? 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' : 'bg-gray-100 dark:bg-gray-800 opacity-50 cursor-not-allowed'} text-sm`}
                      >
                        Previous
                      </button>
                      <div className="flex items-center space-x-1">
                        {Array.from({ length: Math.min(5, jobsPagination.totalPages) }, (_, i) => {
                          let pageNum;
                          if (jobsPagination.totalPages <= 5) {
                            pageNum = i + 1;
                          } else if (jobsPagination.currentPage <= 3) {
                            pageNum = i + 1;
                          } else if (jobsPagination.currentPage >= jobsPagination.totalPages - 2) {
                            pageNum = jobsPagination.totalPages - 4 + i;
                          } else {
                            pageNum = jobsPagination.currentPage - 2 + i;
                          }
                          return (
                            <button
                              key={pageNum}
                              onClick={() => handleJobsPageChange(pageNum)}
                              className={`px-3 py-1 rounded-md ${jobsPagination.currentPage === pageNum ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600'} text-sm`}
                            >
                              {pageNum}
                            </button>
                          );
                        })}
                        {jobsPagination.totalPages > 5 && jobsPagination.currentPage < jobsPagination.totalPages - 2 && (
                          <span className="px-2">...</span>
                        )}
                      </div>
                      <button
                        onClick={() => handleJobsPageChange(jobsPagination.currentPage + 1)}
                        disabled={!jobsPagination.hasNextPage}
                        className={`px-3 py-1 rounded-md ${jobsPagination.hasNextPage ? 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' : 'bg-gray-100 dark:bg-gray-800 opacity-50 cursor-not-allowed'} text-sm`}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'users' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 md:p-6 mb-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 md:mb-6">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 md:mb-0">User Management</h2>
                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon className="h-4 w-4 md:h-5 md:w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        placeholder="Search users..."
                        className="pl-9 pr-4 py-2 text-sm md:text-base border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white w-full"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <button 
                      onClick={showAccessDenied}
                      className="px-3 py-2 md:px-4 md:py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm md:text-base"
                    >
                      Add User
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th scope="col" className="px-4 py-3 md:px-6 md:py-3 text-left text-xs md:text-sm font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Name</th>
                        <th scope="col" className="px-4 py-3 md:px-6 md:py-3 text-left text-xs md:text-sm font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Email</th>
                        <th scope="col" className="px-4 py-3 md:px-6 md:py-3 text-left text-xs md:text-sm font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Role</th>
                        <th scope="col" className="px-4 py-3 md:px-6 md:py-3 text-left text-xs md:text-sm font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Joined</th>
                        <th scope="col" className="px-4 py-3 md:px-6 md:py-3 text-left text-xs md:text-sm font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {filteredUsers.length > 0 ? (
                        filteredUsers.map((user) => (
                          <tr key={user.id}>
                            <td className="px-4 py-3 md:px-6 md:py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <UserCircleIcon className="h-6 w-6 md:h-8 md:w-8 text-gray-400 mr-2 md:mr-3" />
                                <div className="text-xs md:text-sm font-medium text-gray-900 dark:text-white">{user.name}</div>
                              </div>
                            </td>
                            <td className="px-4 py-3 md:px-6 md:py-4 whitespace-nowrap text-xs md:text-sm text-gray-900 dark:text-white">{user.email}</td>
                            <td className="px-4 py-3 md:px-6 md:py-4 whitespace-nowrap">
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                user.role === 'ADMIN' 
                                  ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                                  : user.role === 'EDITOR'
                                  ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                                  : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                              }`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="px-4 py-3 md:px-6 md:py-4 whitespace-nowrap text-xs md:text-sm text-gray-500 dark:text-gray-400">
                              {formatDate(user.createAt)}
                            </td>
                            <td className="px-4 py-3 md:px-6 md:py-4 whitespace-nowrap text-xs md:text-sm font-medium space-x-1 md:space-x-2">
                              <button 
                                onClick={showAccessDenied}
                                className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                              >
                                <PencilIcon className="h-3 w-3 md:h-4 md:w-4 inline mr-1" /> Edit
                              </button>
                              <button 
                                onClick={showAccessDenied}
                                className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                              >
                                <TrashIcon className="h-3 w-3 md:h-4 md:w-4 inline mr-1" /> Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="px-4 py-4 text-center text-gray-500 dark:text-gray-400">
                            No users found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Users Pagination */}
                {usersPagination.totalPages > 1 && (
                  <div className="flex items-center justify-between mt-4">
                    <div className="text-sm text-gray-700 dark:text-gray-300">
                      Showing <span className="font-medium">{(usersPagination.currentPage - 1) * usersPagination.pageSize + 1}</span> to{' '}
                      <span className="font-medium">{Math.min(usersPagination.currentPage * usersPagination.pageSize, usersPagination.totalItems)}</span> of{' '}
                      <span className="font-medium">{usersPagination.totalItems}</span> users
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleUsersPageChange(usersPagination.currentPage - 1)}
                        disabled={!usersPagination.hasPreviousPage}
                        className={`px-3 py-1 rounded-md ${usersPagination.hasPreviousPage ? 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' : 'bg-gray-100 dark:bg-gray-800 opacity-50 cursor-not-allowed'} text-sm`}
                      >
                        Previous
                      </button>
                      <div className="flex items-center space-x-1">
                        {Array.from({ length: Math.min(5, usersPagination.totalPages) }, (_, i) => {
                          let pageNum;
                          if (usersPagination.totalPages <= 5) {
                            pageNum = i + 1;
                          } else if (usersPagination.currentPage <= 3) {
                            pageNum = i + 1;
                          } else if (usersPagination.currentPage >= usersPagination.totalPages - 2) {
                            pageNum = usersPagination.totalPages - 4 + i;
                          } else {
                            pageNum = usersPagination.currentPage - 2 + i;
                          }
                          return (
                            <button
                              key={pageNum}
                              onClick={() => handleUsersPageChange(pageNum)}
                              className={`px-3 py-1 rounded-md ${usersPagination.currentPage === pageNum ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600'} text-sm`}
                            >
                              {pageNum}
                            </button>
                          );
                        })}
                        {usersPagination.totalPages > 5 && usersPagination.currentPage < usersPagination.totalPages - 2 && (
                          <span className="px-2">...</span>
                        )}
                      </div>
                      <button
                        onClick={() => handleUsersPageChange(usersPagination.currentPage + 1)}
                        disabled={!usersPagination.hasNextPage}
                        className={`px-3 py-1 rounded-md ${usersPagination.hasNextPage ? 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' : 'bg-gray-100 dark:bg-gray-800 opacity-50 cursor-not-allowed'} text-sm`}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  )
};

export default AdminDashboard;