import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, BrowserRouter } from 'react-router-dom';
import Login from './Components/Login';
import Signup from './Components/Signup';
import './App.css';
import HomePage from './Components/HomePage';
import Navbar from './Components/Navbar';

function App() {
  return (
    <Router>
      <div className="App">
        
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<Navbar />}>
            <Route path="" element={<Navigate to="/login" />} />
            <Route path="home" element={<HomePage />} />
          </Route>
          {/* Redirect to login page by default */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>

  );
}

export default App;
