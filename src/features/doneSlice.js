import { createSlice } from '@reduxjs/toolkit';

// Читаем из localStorage или начинаем с пустого массива
const initialState = JSON.parse(localStorage.getItem('done')) || [];

const doneSlice = createSlice({
  name: 'done',
  initialState,
  reducers: {
    addDone(state, action) {
      state.push(action.payload);
      localStorage.setItem('done', JSON.stringify(state)); // Сохраняем в localStorage
    },
    removeDone(state, action) {
      const filtered = state.filter(item => item.id !== action.payload);
      localStorage.setItem('done', JSON.stringify(filtered));
      return filtered;
    },
  },
});

export const { addDone, removeDone } = doneSlice.actions;
export default doneSlice.reducer;
