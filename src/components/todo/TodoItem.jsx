import React from "react";
import { FaTrash, FaCheck, FaEdit, FaCalendar } from "react-icons/fa";
import { motion } from "framer-motion";

function TodoItem({ todo, toggleTodo, deleteTodo, editTodo }) {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High": return "bg-red-100 text-red-800 border-red-300";
      case "Medium": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "Low": return "bg-green-100 text-green-800 border-green-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const parseDate = (dateString) => {
    if (!dateString) return null;
    try {
      if (dateString.includes('T')) return new Date(dateString);
      if (dateString.includes('-')) {
        const parts = dateString.split('-');
        if (parts.length === 3) return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`); // Fix for DD-MM-YYYY
      }
      return new Date(dateString);
    } catch (error) {
      return null;
    }
  };

  const isOverdue = () => {
    if (!todo.dueDate || todo.completed) return false;
    const dueDate = parseDate(todo.dueDate);
    if (!dueDate) return false;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const dueDateOnly = new Date(dueDate.getFullYear(), dueDate.getMonth(), dueDate.getDate());
    return dueDateOnly < today;
  };

  const formatDate = (dateString) => {
    const date = parseDate(dateString);
    if (!date || isNaN(date.getTime())) return "Invalid date";
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const overdue = isOverdue();

  // Animation Variants
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, x: -50, transition: { duration: 0.2 } }
  };

  return (
    <motion.div
      layout
      variants={variants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{ scale: 1.01 }}
      className={`relative flex items-center justify-between p-4 mb-3 rounded-lg shadow-sm transition-shadow ${
        todo.completed
          ? "bg-green-50 border-l-4 border-green-500"
          : overdue
          ? "bg-red-50 border-l-4 border-red-500"
          : "bg-white border-l-4 border-blue-500"
      }`}
    >
      <div className="flex items-center space-x-3 flex-1">
        {/* Priority Bar */}
        <div className={`w-1.5 h-12 rounded-full ${
            todo.priority === "High" ? "bg-red-500" : 
            todo.priority === "Medium" ? "bg-yellow-500" : "bg-green-500"
          }`}
        ></div>
        
        {/* Animated Checkbox */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={() => toggleTodo(todo.id)}
          className={`w-7 h-7 rounded-full flex items-center justify-center border-2 ${
            todo.completed ? "bg-green-500 border-green-500" : "bg-white border-gray-300"
          }`}
        >
          {todo.completed && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
              <FaCheck className="text-white text-xs" />
            </motion.div>
          )}
        </motion.button>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className={`text-lg font-medium truncate ${
                todo.completed ? "line-through text-gray-400" : "text-gray-800"
              } ${overdue && !todo.completed ? "text-red-600" : ""}`}
            >
              {todo.text}
            </span>
            <span className={`px-2 py-0.5 text-xs font-semibold rounded-full border ${getPriorityColor(todo.priority)}`}>
              {todo.priority}
            </span>
          </div>
          
          <div className="flex flex-wrap gap-4 text-xs sm:text-sm">
            {todo.dueDate && (
              <p className={`flex items-center gap-1 ${overdue ? "text-red-600 font-semibold" : "text-gray-500"}`}>
                <FaCalendar className={overdue ? "text-red-500" : "text-gray-400"} />
                {overdue ? "Overdue: " : "Due: "} {formatDate(todo.dueDate)}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex space-x-2 ml-3">
        <motion.button
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => editTodo(todo.id)}
          className="p-2 text-blue-500 hover:bg-blue-50 rounded-full transition-colors"
        >
          <FaEdit />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1, rotate: -5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => deleteTodo(todo.id)}
          className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
        >
          <FaTrash />
        </motion.button>
      </div>
    </motion.div>
  );
}

export default TodoItem;