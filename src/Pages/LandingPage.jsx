import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaCheck, FaRocket, FaCalendar, FaBell, FaUsers, FaBars, FaTimes } from "react-icons/fa";
function LandingPage() {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const features = [
    {
      icon: <FaCalendar className="text-4xl" />,
      title: "Smart Scheduling",
      description: "Set due dates and get reminded before deadlines",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FaBell className="text-4xl" />,
      title: "Priority Alerts",
      description: "Never miss important tasks with priority-based notifications",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: <FaCheck className="text-4xl" />,
      title: "Progress Tracking",
      description: "Monitor your completion rate with visual analytics",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: "Team Ready",
      description: "Perfect for personal use or team collaboration",
      color: "from-purple-500 to-indigo-500"
    }
  ];
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 font-sans">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      <header className="relative z-20 py-4 px-4 md:px-8">
        <div className="container mx-auto">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <FaRocket className="text-2xl md:text-3xl text-indigo-600 animate-bounce" />
              <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                Smart To-Do List
              </span>
            </div>
            <nav className="hidden md:flex space-x-4">
              <Link 
                to="/login" 
                className="px-4 py-2 text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-300"
              >
                Login
              </Link>
              <Link 
                to="/register"
                className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-medium rounded-full hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            </nav>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-700 hover:text-indigo-600 p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
          <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
            isMobileMenuOpen ? 'max-h-48 opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}>
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-4">
              <div className="flex flex-col space-y-3">
                <Link 
                  to="/login" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-300 text-center rounded-lg hover:bg-indigo-50"
                >
                  Login
                </Link>
                <Link 
                  to="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-medium rounded-full hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300 text-center"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="relative z-10 container mx-auto px-4 md:px-8 py-8 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent animate-gradient">
                Smart Task Management,
              </span>
              <br />
              <span className="text-gray-800"> Made Easy</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8 md:mb-10 px-4">
              The ultimate todo app that helps you prioritize, schedule, and accomplish what matters most. 
              Beautifully designed and incredibly powerful.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
              <Link 
                to="/register"
                className="group relative px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-semibold rounded-2xl hover:shadow-xl hover:shadow-indigo-200 transition-all duration-500 transform hover:-translate-y-1"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Start Free Trial
                  <FaRocket className="ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Link>
              <Link 
                to="/login"
                className="px-6 md:px-8 py-3 md:py-4 border-2 border-indigo-200 text-indigo-600 font-semibold rounded-2xl hover:bg-indigo-50 hover:border-indigo-300 transition-all duration-300 text-center"
              >
                Sign In
              </Link>
            </div>
          </div>
          <div className="mb-12 md:mb-20 px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8 md:mb-12">
              Why Choose <span className="text-indigo-600">Smart To-Do List</span>?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className={`relative p-4 md:p-6 rounded-2xl bg-white/70 backdrop-blur-sm border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
                    currentFeature === index ? 'ring-2 ring-indigo-300 scale-105' : ''
                  }`}
                  onMouseEnter={() => setCurrentFeature(index)}
                >
                  <div className={`mb-3 md:mb-4 w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white`}>
                    {React.cloneElement(feature.icon, { className: "text-2xl md:text-4xl" })}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">{feature.title}</h3>
                  <p className="text-sm md:text-base text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-3xl p-6 md:p-8 lg:p-12 text-white mb-12 md:mb-16 mx-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">10K+</div>
                <div className="text-indigo-100 text-sm md:text-base">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">98%</div>
                <div className="text-indigo-100 text-sm md:text-base">Task Completion Rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">4.9★</div>
                <div className="text-indigo-100 text-sm md:text-base">User Rating</div>
              </div>
            </div>
          </div>
          <div className="text-center px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 md:mb-6">
              Ready to transform your productivity?
            </h2>
            <p className="text-gray-600 mb-6 md:mb-8 max-w-2xl mx-auto text-sm md:text-base">
              Join thousands of users who have already improved their workflow with Smart To-Do List. 
              No credit card required for the free trial.
            </p>
            <Link 
              to="/register"
              className="inline-flex items-center px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold rounded-2xl hover:shadow-xl hover:shadow-emerald-200 transition-all duration-500 transform hover:scale-105 animate-pulse hover:animate-none"
            >
              <FaCheck className="mr-2 md:mr-3" />
              <span className="text-sm md:text-base">Get Started for Free</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
export default LandingPage;