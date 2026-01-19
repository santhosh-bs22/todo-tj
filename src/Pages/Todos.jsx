import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import TodoList from "../components/todo/TodoList";
import AddTodoForm from "../components/todo/AddTodoForm";
import FilterButtons from "../components/todo/FilterButtons";
import { logout } from "../features/auth/authSlice";
import {
  addTodo, 
  updateTodo, 
  cancelEdit, 
  setFilter, 
  setSelectedDate,  
  clearCompleted, 
  clearAll, 
  editTodo, 
  toggleTodo, 
  deleteTodo 
} from "../features/todo/todoSlice";
import { FaChartBar, FaSignOutAlt, FaUser, FaHome, FaBars, FaTimes } from "react-icons/fa";

function Todos() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
   const { items: todos, filter, editingTodo, selectedDate } = useSelector((state) => state.todos);
  const { user } = useSelector((state) => state.auth);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleAddTodo = (todoData) => {
    dispatch(addTodo(todoData));
  };
  const handleUpdateTodo = (id, text, priority, dueDate) => {
    dispatch(updateTodo({ id, text, priority, dueDate }));
  };
  const handleEditTodo = (id) => {
    dispatch(editTodo(id));
  };
  const handleDeleteTodo = (id) => {
    dispatch(deleteTodo(id));
  };
  const handleCancelTodo = () => {
    dispatch(cancelEdit());
  };
  const handleClearCompleted = () => {
    dispatch(clearCompleted());
  };
  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear all todos?")) {
      dispatch(clearAll());
    }
  };
  const handleToggleTodo = (id) => {
    dispatch(toggleTodo(id));
  };
  const handleSetFilter = (newFilter) => {
    dispatch(setFilter(newFilter));
  };
  
   const handleSetSelectedDate = (date) => {
    dispatch(setSelectedDate(date));
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };
  const goToDashboard = () => {
    navigate("/dashboard");
  };
  const goToHome = () => {
    navigate("/");
  };
  const goTodoDate = () => {
    navigate("/todosdate");
  };

  return (
    <div className="min-h-screen font-sans bg-gradient-to-br from-gray-50 to-indigo-50">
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
                  onClick={goToDashboard}
                  className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300 transform hover:-translate-y-0.5 text-sm"
                >
                  <FaChartBar />
                  <span className="hidden sm:inline">Dashboard</span>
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
          <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isMobileMenuOpen ? 'max-h-64 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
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
                    goToDashboard();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300 text-sm font-medium"
                >
                  <FaChartBar />
                  <span>Dashboard</span>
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
      <main className="container mx-auto max-w-6xl p-4 md:p-6">
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 mb-6 md:mb-8">
          <div className="mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-1 md:mb-2">
              {editingTodo ? "✏️ Edit Todo" : "➕ Add New Todo"}
            </h2>
            <p className="text-gray-600 mb-3 md:mb-4 text-sm md:text-base">
              {editingTodo
                ? "Modify your todo item below"
                : "Add a new task with priority and due date"}
            </p>
            <AddTodoForm
              addTodo={handleAddTodo}
              editingTodo={editingTodo}
              updateTodo={handleUpdateTodo}
              cancelEdit={handleCancelTodo}
            />
          </div>
          <div className="mb-6 md:mb-8">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search todos..."
                className="w-full px-4 py-3 pl-12 rounded-xl border border-gray-300 
                         focus:outline-none focus:ring-2 focus:ring-indigo-500 
                         focus:border-transparent shadow-sm text-sm md:text-base"
              />
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

            </div>

          </div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-8 gap-4">
            
             <FilterButtons 
              filter={filter} 
              setFilter={handleSetFilter} 
              selectedDate={selectedDate}
              setSelectedDate={handleSetSelectedDate}
            />

            <div className="flex gap-2 md:gap-3 w-full md:w-auto">
              {todos.some((todo) => todo.completed) && (
                <button
                  onClick={handleClearCompleted}
                  className="flex-1 md:flex-none px-4 py-2.5 md:px-5 bg-gradient-to-r from-red-500 to-pink-500 text-white 
                           font-medium rounded-xl hover:shadow-lg hover:shadow-red-200 
                           transition-all duration-300 transform hover:-translate-y-0.5 text-sm md:text-base"
                >
                  🗑️ Clear Completed
                </button>
              )}
              {todos.length > 0 && (
                <button
                  onClick={handleClearAll}
                  className="flex-1 md:flex-none px-4 py-2.5 md:px-5 bg-gradient-to-r from-gray-500 to-gray-600 text-white 
                           font-medium rounded-xl hover:shadow-lg hover:shadow-gray-200 
                           transition-all duration-300 transform hover:-translate-y-0.5 text-sm md:text-base"
                >
                  🗑️ Clear All
                </button>
              )}
            </div>
          </div>
          
           <TodoList
            todos={todos}
            toggleTodo={handleToggleTodo}
            deleteTodo={handleDeleteTodo}
            editTodo={handleEditTodo}
            filter={filter}
            searchQuery={searchQuery}
            selectedDate={selectedDate}
          />
        </div>
      </main>
    </div>
  );
}
export default Todos;