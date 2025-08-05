import { createSlice } from '@reduxjs/toolkit';

// Импортируем данные из файла (временно)
// Можно позже заменить на загрузку с сервера
import data from '../data/Commenta.json';

const initialState = {
  items: data || [],
};

const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
      removeTodo(state, action) {
        state.items = state.items.filter(todo => todo.id !== action.payload);
      },
      addTodo(state, action) {
        state.items.push(action.payload);
      },
    },
  });
  
  export const { removeTodo, addTodo } = todoSlice.actions;
  export default todoSlice.reducer;
  