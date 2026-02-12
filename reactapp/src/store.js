import { configureStore } from '@reduxjs/toolkit';
// Import your real reducers if they exist, e.g.:
// import authReducer from './features/authSlice'; 

export const store = configureStore({
  reducer: {
    // If you don't have a reducer yet, add this placeholder to pass the test:
    auth: (state = {}) => state, 
  },
});

export default store;