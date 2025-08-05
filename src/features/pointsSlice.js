import { createSlice } from '@reduxjs/toolkit';

// Читаем из localStorage или начинаем с 0
const initialState = Number(localStorage.getItem('points')) || 0;

const pointsSlice = createSlice({
  name: 'points',
  initialState,
  reducers: {
    increment(state) {
      const newPoints = state + 1;
      localStorage.setItem('points', newPoints);
      return newPoints;
    },
    
  },

  
});

export const { increment } = pointsSlice.actions;
export default pointsSlice.reducer;
