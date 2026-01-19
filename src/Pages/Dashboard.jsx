  import React, { useState, useEffect } from "react";
  import { useSelector } from "react-redux";
  import { useNavigate } from "react-router-dom";
  import { logout } from "../features/auth/authSlice";
  import { FaCheckCircle, FaClock, FaExclamationTriangle, FaListAlt, FaChartLine, FaArrowRight, FaHome, FaSignOutAlt, FaUser, FaBars, FaTimes } from "react-icons/fa";
  import { useDispatch } from "react-redux";
  function Dashboard() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { items: todos } = useSelector((state) => state.todos);
    const { user } = useSelector((state) => state.auth);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const totalTodos = todos.length;
    const completedTodos = todos.filter(todo => todo.completed).length;
    const pendingTodos = todos.filter(todo => !todo.completed).length;
    const highPriorityTodos = todos.filter(todo => todo.priority === "High" && !todo.completed).length;
    const overdueTodos = todos.filter(todo => {
      if (!todo.dueDate || todo.completed) return false;
      return new Date(todo.dueDate) < new Date();
    }).length;
    const completionRate = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;
    const handleLogout = () => {
      dispatch(logout());
      navigate("/login");
    };
    const goToTodos = () => {
      navigate("/todos");
    };
    const goToHome = () => {
      navigate("/");
    };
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
      <div className="min-h-screen font-sans bg-gradient-to-br from-gray-50 to-blue-50">
        <header className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 md:px-6 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
                <button
                  onClick={goToHome}
                  className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700"
                >
                  <FaHome className="text-lg md:text-xl" />
                  <span className="font-bold text-base md:text-lg">Smart To-Do List</span>
                </button>
                <button 
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="md:hidden text-gray-700 hover:text-indigo-600 p-2"
                  aria-label="Toggle menu"
                >
                  {isMobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
                </button>
              </div>
              <div className="hidden md:flex items-center gap-4">
                <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <FaUser className="text-white text-sm" />
                  </div>
                  <div className="hidden lg:block">
                    <p className="text-sm font-medium text-gray-800">{user?.name || "User"}</p>
                    <p className="text-xs text-gray-500">{user?.email || "user@example.com"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={goToTodos}
                    className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300 transform hover:-translate-y-0.5 text-sm"
                  >
                    <FaListAlt />
                    <span className="hidden sm:inline">Go to Todos</span>
                  </button>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:shadow-lg hover:shadow-red-200 transition-all duration-300 transform hover:-translate-y-0.5 text-sm"
                  >
                    <FaSignOutAlt />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              </div>
            </div>
            <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
              isMobileMenuOpen ? 'max-h-64 opacity-100 mt-4' : 'max-h-0 opacity-0'
            }`}>
              <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4">
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <FaUser className="text-white text-base" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{user?.name || "User"}</p>
                    <p className="text-xs text-gray-500">{user?.email || "user@example.com"}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      goToTodos();
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300 text-sm font-medium"
                  >
                    <FaListAlt />
                    <span>Todos</span>
                  </button>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-red-200 transition-all duration-300 text-sm font-medium"
                  >
                    <FaSignOutAlt />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>
        <main className="container mx-auto max-w-7xl p-4 md:p-6">
          <div className="mb-6 md:mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
              Dashboard Overview 📊
            </h1>
            <p className="text-gray-600 text-sm md:text-base">
              Welcome back, {user?.name || "User"}! Here's your productivity summary.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-5 md:p-6 text-white shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-blue-100 text-xs md:text-sm mb-1">Total Tasks</p>
                  <p className="text-2xl md:text-3xl font-bold">{totalTodos}</p>
                </div>
                <FaListAlt className="text-xl md:text-2xl opacity-80" />
              </div>
              <div className="mt-3 md:mt-4">
                <button 
                  onClick={goToTodos}
                  className="text-blue-100 hover:text-white text-xs md:text-sm font-medium flex items-center gap-2"
                >
                  View all tasks
                  <FaArrowRight className="text-xs md:text-sm" />
                </button>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-5 md:p-6 text-white shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-green-100 text-xs md:text-sm mb-1">Completed</p>
                  <p className="text-2xl md:text-3xl font-bold">{completedTodos}</p>
                  <p className="text-green-100 text-xs md:text-sm mt-1">{completionRate}% completion rate</p>
                </div>
                <FaCheckCircle className="text-xl md:text-2xl opacity-80" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-yellow-500 to-amber-500 rounded-2xl p-5 md:p-6 text-white shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-yellow-100 text-xs md:text-sm mb-1">Pending</p>
                  <p className="text-2xl md:text-3xl font-bold">{pendingTodos}</p>
                </div>
                <FaClock className="text-xl md:text-2xl opacity-80" />
              </div>
              <div className="mt-3 md:mt-4">
                <button 
                  onClick={goToTodos}
                  className="text-yellow-100 hover:text-white text-xs md:text-sm font-medium flex items-center gap-2"
                >
                  {pendingTodos > 0 ? "Complete tasks" : "All caught up!"}
                  <FaArrowRight className="text-xs md:text-sm" />
                </button>
              </div>
            </div>
            <div className="bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl p-5 md:p-6 text-white shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-red-100 text-xs md:text-sm mb-1">High Priority</p>
                  <p className="text-2xl md:text-3xl font-bold">{highPriorityTodos}</p>
                  <p className="text-red-100 text-xs md:text-sm mt-1">
                    {overdueTodos > 0 ? `${overdueTodos} overdue` : "No overdue tasks"}
                  </p>
                </div>
                <FaExclamationTriangle className="text-xl md:text-2xl opacity-80" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6">
              <div className="flex justify-between items-center mb-4 md:mb-6">
                <h2 className="text-lg md:text-xl font-bold text-gray-800">Progress Overview</h2>
                <FaChartLine className="text-gray-400 text-lg md:text-xl" />
              </div>
              <div className="mb-4 md:mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-700">Completion Rate</span>
                  <span className="font-semibold text-green-600">{completionRate}%</span>
                </div>
                <div className="h-2 md:h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-1000"
                    style={{ width: `${completionRate}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-3 md:mb-4">
                  <span className="text-gray-700">Task Distribution</span>
                  <span className="font-semibold text-blue-600">{totalTodos} total</span>
                </div>
                <div className="flex h-4 md:h-6 rounded-full overflow-hidden mb-2">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-1000"
                    style={{ width: `${totalTodos > 0 ? (completedTodos / totalTodos) * 100 : 0}%` }}
                    title={`Completed: ${completedTodos}`}
                  ></div>
                  <div 
                    className="bg-gradient-to-r from-yellow-500 to-amber-500 transition-all duration-1000"
                    style={{ width: `${totalTodos > 0 ? (pendingTodos / totalTodos) * 100 : 0}%` }}
                    title={`Pending: ${pendingTodos}`}
                  ></div>
                  <div 
                    className="bg-gradient-to-r from-red-500 to-pink-500 transition-all duration-1000"
                    style={{ width: `${totalTodos > 0 ? (highPriorityTodos / totalTodos) * 100 : 0}%` }}
                    title={`High Priority: ${highPriorityTodos}`}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span className="text-center">Completed</span>
                  <span className="text-center">Pending</span>
                  <span className="text-center">High Priority</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6">
              <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4 md:mb-6">Quick Actions</h2>
              <div className="space-y-3 md:space-y-4">
                <button
                  onClick={goToTodos}
                  className="w-full flex items-center justify-between p-3 md:p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl hover:shadow-md transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <FaListAlt className="text-blue-600 text-sm md:text-base" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-gray-800 text-sm md:text-base">Manage Todos</p>
                      <p className="text-xs md:text-sm text-gray-600">Add, edit, or delete tasks</p>
                    </div>
                  </div>
                  <FaArrowRight className="text-gray-400 group-hover:text-blue-600 transition-colors text-sm md:text-base" />
                </button>
                <button
                  onClick={goToTodos}
                  className="w-full flex items-center justify-between p-3 md:p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl hover:shadow-md transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <FaCheckCircle className="text-green-600 text-sm md:text-base" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-gray-800 text-sm md:text-base">Mark Complete</p>
                      <p className="text-xs md:text-sm text-gray-600">Complete pending tasks</p>
                    </div>
                  </div>
                  <FaArrowRight className="text-gray-400 group-hover:text-green-600 transition-colors text-sm md:text-base" />
                </button>
                <div className="p-3 md:p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                  <p className="font-medium text-gray-800 mb-1 md:mb-2 text-sm md:text-base">Productivity Tip 💡</p>
                  <p className="text-xs md:text-sm text-gray-600">
                    {pendingTodos > 0 
                      ? `Focus on completing ${highPriorityTodos > 0 ? 'high priority' : 'one'} task first to build momentum!`
                      : "Great job! All tasks completed. Consider setting new goals."}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6">
            <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4 md:mb-6">Recent Activity</h2>
            {todos.length > 0 ? (
              <div className="space-y-3 md:space-y-4">
                {todos.slice(0, 5).map((todo, index) => (
                  <div 
                    key={todo.id} 
                    className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 md:p-4 rounded-xl gap-3 ${
                      todo.completed ? 'bg-green-50' : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className={`w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center ${
                        todo.completed ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                      } text-sm md:text-base font-medium`}>
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className={`font-medium text-sm md:text-base ${
                          todo.completed ? 'line-through text-gray-500' : 'text-gray-800'
                        }`}>
                          {todo.text.length > 30 ? todo.text.substring(0, 30) + '...' : todo.text}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 mt-1">
                          <span className="text-xs text-gray-500">
                            Added: {new Date(todo.date).toLocaleDateString()}
                          </span>
                          {todo.dueDate && (
                            <span className={`text-xs ${
                              new Date(todo.dueDate) < new Date() && !todo.completed 
                                ? 'text-red-600 font-semibold' 
                                : 'text-gray-500'
                            }`}>
                              Due: {new Date(todo.dueDate).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3 mt-2 sm:mt-0">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full whitespace-nowrap ${
                        todo.priority === 'High' ? 'bg-red-100 text-red-800' :
                        todo.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {todo.priority}
                      </span>
                      {todo.completed ? (
                        <span className="text-green-600 text-xs sm:text-sm">✓ Completed</span>
                      ) : (
                        <span className="text-blue-600 text-xs sm:text-sm">⏳ Pending</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 md:py-8">
                <p className="text-gray-500 mb-3 md:mb-4 text-sm md:text-base">No todos yet. Start by creating your first task!</p>
                <button
                  onClick={goToTodos}
                  className="px-5 py-2.5 md:px-6 md:py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 text-sm md:text-base"
                >
                  Create Your First Todo  
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    );
  }

  export default Dashboard;
  