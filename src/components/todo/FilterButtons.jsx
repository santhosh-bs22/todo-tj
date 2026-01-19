import React from "react";
import { FaList, FaRunning, FaCheck, FaCalendar, FaFilter } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";

function FilterButtons({ filter, setFilter, selectedDate, setSelectedDate }) {
  const filters = [
    { key: "all", label: "All", icon: <FaList /> },
    { key: "active", label: "Active", icon: <FaRunning /> },
    { key: "completed", label: "Completed", icon: <FaCheck /> },
    { key: "date", label: "By Date", icon: <FaCalendar /> },
  ];

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <FaFilter className="text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Filter by:</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
           <div className="flex flex-wrap gap-2 bg-gray-100 p-1.5 rounded-2xl relative">
            {filters.map((item) => {
              const isActive = filter === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setFilter(item.key)}
                  className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-300 flex items-center gap-2 z-10 outline-none ${
                    isActive ? "text-white" : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                   {isActive && (
                    <motion.div
                      layoutId="activeFilterBackground"
                      className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-md -z-10"
                   
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  <span className="flex items-center gap-2">
                    {item.icon}
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

           <AnimatePresence>
            {filter === "date" && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <DatePicker
                  label="Select Filter Date"
                  value={selectedDate ? dayjs(selectedDate, "DD-MM-YYYY") : null}
                  onChange={(newValue) => {
                    const formatted = newValue ? newValue.format("DD-MM-YYYY") : null;
                    setSelectedDate(formatted);
                  }}
                  format="DD/MM/YYYY"
                  slotProps={{
                    textField: {
                      size: "small",
                      className: "bg-white shadow-sm rounded-lg",
                      sx: { 
                        width: 200,
                        '& .MuiOutlinedInput-root': { borderRadius: '10px' } 
                      }
                    },
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </LocalizationProvider>
  );
}

export default FilterButtons;