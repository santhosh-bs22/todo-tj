import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: JSON.parse(localStorage.getItem('todos')) || [],
  filter: localStorage.getItem('todoFilter') || 'all',
  editingTodo: null,
  selectedDate: null, 
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const { text, priority = 'Medium', dueDate } = action.payload;
      const newTodo = {
        id: Date.now(),
        text,
        priority,
        dueDate,
        completed: false,
        date: new Date().toISOString(),
      };
      state.items.push(newTodo);
      localStorage.setItem('todos', JSON.stringify(state.items));
    },
    
    toggleTodo: (state, action) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
        localStorage.setItem('todos', JSON.stringify(state.items));
      }
    },
    
    deleteTodo: (state, action) => {
      state.items = state.items.filter(todo => todo.id !== action.payload);
      if (state.editingTodo?.id === action.payload) {
        state.editingTodo = null;
      }
      localStorage.setItem('todos', JSON.stringify(state.items));
    },
    
    editTodo: (state, action) => {
      const todoToEdit = state.items.find(todo => todo.id === action.payload);
      state.editingTodo = todoToEdit;
    },
    
    updateTodo: (state, action) => {
      const { id, text, priority, dueDate } = action.payload;
      const todo = state.items.find(t => t.id === id);
      if (todo) {
        todo.text = text;
        todo.priority = priority;
        todo.dueDate = dueDate;
        localStorage.setItem('todos', JSON.stringify(state.items));
      }
      state.editingTodo = null;
    },
    
    cancelEdit: (state) => {
      state.editingTodo = null;
    },
    
    setFilter: (state, action) => {
      state.filter = action.payload;
      localStorage.setItem('todoFilter', action.payload);
    },

     setSelectedDate: (state, action) => {
      state.selectedDate = action.payload;
    },
    
    clearCompleted: (state) => {
      state.items = state.items.filter(todo => !todo.completed);
      localStorage.setItem('todos', JSON.stringify(state.items));
    },
    
    clearAll: (state) => {
      state.items = [];
      state.editingTodo = null;
      localStorage.setItem('todos', JSON.stringify(state.items));
    },
  },
});

export const {
  addTodo,
  toggleTodo,
  deleteTodo,
  editTodo,
  updateTodo,
  cancelEdit,
  setFilter,
  setSelectedDate,  
  clearCompleted,
  clearAll,
} = todoSlice.actions;

export default todoSlice.reducer;