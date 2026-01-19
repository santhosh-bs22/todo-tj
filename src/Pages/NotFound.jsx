import React from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaSearch,
  FaExclamationTriangle,
  FaRocket,
  FaArrowLeft,
} from "react-icons/fa";

function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50 font-sans flex flex-col items-center justify-center p-6">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent animate-pulse">
            404
          </h1>
          <div className="inline-flex items-center justify-center gap-3 mt-4 mb-6">
            <FaExclamationTriangle className="text-3xl text-yellow-500" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Page Not Found
            </h2>
            <FaExclamationTriangle className="text-3xl text-yellow-500" />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            to="/"
            className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-semibold rounded-2xl hover:shadow-xl hover:shadow-indigo-200 transition-all duration-500 transform hover:-translate-y-1 flex items-center justify-center gap-3"
          >
            <FaHome className="group-hover:scale-110 transition-transform" />
            <span>Back to Home</span>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="px-8 py-4 border-2 border-indigo-200 text-indigo-600 font-semibold rounded-2xl hover:bg-indigo-50 hover:border-indigo-300 transition-all duration-300 flex items-center justify-center gap-3"
          >
            {" "}
            <FaArrowLeft  className="group-hover:scale-110 transition-transform"  />
            <span>Go Back</span>
          </button>
        </div>
      </div>
    </div>
  );
}
export default NotFound;
