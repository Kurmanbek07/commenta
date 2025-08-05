import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../features/todoSlice.js';
import doneReducer from '../features/doneSlice.js';
import pointsReducer from '../features/pointsSlice.js';
 
export const store = configureStore({
  reducer: {
    todo: todoReducer,
    done: doneReducer,
    points: pointsReducer,
  },
});

export default store;
