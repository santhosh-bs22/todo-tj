import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const { user } = useSelector((state) => state.auth);
    return (
    <header className="py-6 px-4">
      <div className="container mx-auto max-w-6xl flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-lg"></div>
          <span className="font-bold text-xl bg-gradient-to-r from-indigo-500 to-cyan-400 bg-clip-text text-transparent">
            Smart To-do List
          </span>
        </Link>
        {user && (
          <div className="flex items-center gap-4">
            <span className="text-gray-600">Welcome, {user.name}</span>
            <Link 
              to="/dashboard"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Dashboard
            </Link>
          </div> 
        )}
      </div>
    </header>
  );
}
export default Header;