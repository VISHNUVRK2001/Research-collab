import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './Routes/AppRoutes'; // Import your new routes file
import './App.css';
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <Router>
      <div className="App">
        <AppRoutes />
        <ToastContainer />

      </div>
    </Router>
  );
}

export default App;