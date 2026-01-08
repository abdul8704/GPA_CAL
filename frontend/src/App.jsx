import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import GPACalculator from './pages/GPACalculator';
import CGPACalculator from './pages/CGPACalculator';
import ForgotPassword from './pages/ForgotPassword';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';

const App = () => {
  return (
    <ThemeProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/calculate-gpa" element={<GPACalculator />} />
          <Route path="/calculate-cgpa" element={<CGPACalculator />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
