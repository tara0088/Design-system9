/**
 * Job Notification Tracker - Main App Component
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Toast from './components/Toast';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Saved from './pages/Saved';
import Digest from './pages/Digest';
import { useToast } from './hooks/useToast';
import './styles.css';

function App() {
  const { toasts, showToast, removeToast } = useToast();

  const handleStatusChange = (jobId, newStatus, previousStatus) => {
    // Show toast notification when status changes to Applied, Rejected, or Selected
    if (newStatus !== 'Not Applied') {
      showToast(`Status updated: ${newStatus}`, 'success', 3000);
    }
  };

  return (
    <Router>
      <div className="app">
        <Navigation />
        <main className="app__main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/dashboard" 
              element={<Dashboard onStatusChange={handleStatusChange} />} 
            />
            <Route 
              path="/saved" 
              element={<Saved onStatusChange={handleStatusChange} />} 
            />
            <Route path="/digest" element={<Digest />} />
          </Routes>
        </main>
        <Toast toasts={toasts} onRemove={removeToast} />
      </div>
    </Router>
  );
}

export default App;
