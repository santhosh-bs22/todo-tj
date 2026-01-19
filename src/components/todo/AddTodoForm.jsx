import React, { useState, useEffect } from "react";
import { FaPlus, FaFlag } from "react-icons/fa";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";

function AddTodoForm({ addTodo, editingTodo, updateTodo, cancelEdit }) {
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState(null);

  useEffect(() => {
    if (editingTodo) {
      setInput(editingTodo.text);
      setPriority(editingTodo.priority || "Medium");
      setDueDate(editingTodo.dueDate ? dayjs(editingTodo.dueDate) : null);
    } else {
      setInput("");
      setPriority("Medium");
      setDueDate(null);
    }
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const formattedDate = dueDate ? dueDate.format("DD-MM-YYYY") : null;

    if (editingTodo) {
      updateTodo(editingTodo.id, input, priority, formattedDate);
    } else {
      addTodo({ text: input, priority, dueDate: formattedDate });
    }

    setInput("");
    setPriority("Medium");
    setDueDate(null);
  };

  const getPriorityColor = (p) => {
    switch (p) {
      case "High":
        return "border-red-500 bg-red-50 text-red-700";
      case "Medium":
        return "border-yellow-500 bg-yellow-50 text-yellow-700";
      case "Low":
        return "border-green-500 bg-green-50 text-green-700";
      default:
        return "border-gray-300 bg-gray-50 text-gray-700";
    }
  };

  const priorityOptions = [
    { value: "High", label: "High", icon: "🚨", color: "text-red-500" },
    { value: "Medium", label: "Medium", icon: "⚡", color: "text-yellow-500" },
    { value: "Low", label: "Low", icon: "✅", color: "text-green-500" },
  ];

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 md:p-6 rounded-xl mb-6">
          <div className="flex flex-col gap-4 mb-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                editingTodo ? "Edit your todo..." : "What needs to be done?"
              }
              className="w-full px-4 py-3 rounded-lg border border-gray-300 
                         focus:outline-none focus:ring-2 focus:ring-cyan-500 
                         focus:border-transparent shadow-sm"
            />

            <div className="flex flex-col md:flex-row gap-4">
              <div className="hidden md:block relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaFlag
                    className={`${
                      priority === "High"
                        ? "text-red-500"
                        : priority === "Medium"
                          ? "text-yellow-500"
                          : "text-green-500"
                    }`}
                  />
                </div>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border ${getPriorityColor(priority)}
                             focus:outline-none focus:ring-2 focus:ring-cyan-500 
                             focus:border-transparent appearance-none shadow-sm`}
                >
                  {priorityOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.icon} {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:hidden">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority
                </label>
                <div className="flex gap-2">
                  {priorityOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setPriority(option.value)}
                      className={`flex-1 flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all duration-200 ${
                        priority === option.value
                          ? getPriorityColor(option.value)
                          : "border-gray-200 bg-white hover:bg-gray-50"
                      }`}
                    >
                      <span className="text-xl mb-1">{option.icon}</span>
                      <span className="text-xs font-medium">
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1">
                <DatePicker
                  label="Select Date"
                  value={dueDate}
                  onChange={(newValue) => setDueDate(newValue)}
                  minDate={dayjs()}
                  format="DD/MM/YYYY"
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      size: "",

                      className: "bg-white ",
                    },
                  }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <button
              type="submit"
              className="bg-[linear-gradient(to_right,#1FA2FF_0%,#12D8FA_51%,#1FA2FF_100%)]
                       bg-[length:200%_auto] hover:bg-[position:right_center] transition-all duration-500
                       text-white font-medium py-3 px-6 rounded-lg flex items-center 
                       justify-center ease-in-out hover:-translate-y-0.5 hover:scale-105
                       w-full sm:w-auto"
            >
              <FaPlus className="mr-2" />
              {editingTodo ? "Update Todo" : "Add Todo"}
            </button>

            {editingTodo && (
              <button
                type="button"
                onClick={cancelEdit}
                className="bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700
                         text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 shadow-md
                         w-full sm:w-auto"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </div>
      </form>
    </LocalizationProvider>
  );
}

export default AddTodoForm;