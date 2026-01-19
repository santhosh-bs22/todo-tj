import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import TodoItem from "./TodoItem";

function TodoList({ todos, toggleTodo, deleteTodo, editTodo, filter, searchQuery, selectedDate }) {
  
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    if (filter === "date") {
      if (!selectedDate) return true;
      return todo.dueDate === selectedDate;
    }
    return true;
  });

  const searchedTodos = filteredTodos.filter((todo) => {
    if (!searchQuery.trim()) return true;
    return todo.text.toLowerCase().includes(searchQuery.toLowerCase());
  });

  // Empty State Animation
  if (searchedTodos.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-100 border-dashed"
      >
        <motion.div 
          animate={{ rotate: [0, 10, -10, 0] }} 
          transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
          className="text-7xl mb-6 inline-block"
        >
          📝
        </motion.div>
        <h3 className="text-2xl font-semibold text-gray-600 mb-3">
          {searchQuery ? "No matching todos" : 
           filter === "date" && selectedDate ? `Nothing on ${selectedDate}` :
           filter === "all" ? "Your list is empty" : 
           filter === "active" ? "All caught up! 🎉" : 
           "No completed tasks"}
        </h3>
        <p className="text-gray-400">
          {filter === "date" ? "Select a different date or add a new task." : "Time to get productive!"}
        </p>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Header Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
        <div>
          <h2 className="text-xl font-bold text-gray-800">
            Your Todos <span className="text-indigo-500">({searchedTodos.length})</span>
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            {filter === 'date' && selectedDate 
              ? `Tasks for ${selectedDate}` 
              : filter !== 'all' ? `${filter} tasks` : 'All tasks'}
          </p>
        </div>
        <div className="mt-2 md:mt-0">
          <span className="inline-flex items-center px-4 py-2 bg-white rounded-full shadow-sm text-sm border border-blue-100">
            <span className="text-green-600 font-bold mr-1">{todos.filter((t) => t.completed).length}</span>
            <span className="text-gray-400 mx-1">/</span>
            <span className="text-gray-800 font-semibold ml-1">{todos.length}</span>
            <span className="ml-2 text-gray-500">Done</span>
          </span>
        </div>
      </div>
      
      {/* Priority Stats Grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {['High', 'Medium', 'Low'].map((p) => {
          const count = searchedTodos.filter(t => t.priority === p).length;
          const colors = {
            High: 'bg-red-50 text-red-700 border-red-200',
            Medium: 'bg-yellow-50 text-yellow-700 border-yellow-200',
            Low: 'bg-green-50 text-green-700 border-green-200'
          };
          const badgeColors = {
            High: 'bg-red-500', Medium: 'bg-yellow-500', Low: 'bg-green-500'
          };
          
          return (
            <div key={p} className={`${colors[p]} border rounded-lg p-2 flex flex-col items-center justify-center sm:flex-row sm:justify-between sm:px-4`}>
              <span className="font-medium text-xs sm:text-sm">{p}</span>
              <span className={`${badgeColors[p]} text-white text-xs font-bold px-2 py-0.5 rounded-full mt-1 sm:mt-0`}>
                {count}
              </span>
            </div>
          );
        })}
      </div>

      {/* Animated List */}
      <motion.div layout className="space-y-3">
        <AnimatePresence mode="popLayout">
          {searchedTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
              editTodo={editTodo}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default TodoList;