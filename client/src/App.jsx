import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Landing from './pages/Landing';
import EventDetail from './pages/EventDetail';
import AdminDashboard from './pages/AdminDashboard';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <div className="min-h-screen relative overflow-x-hidden">
        <div className="noise-overlay" />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/event/:id" element={<EventDetail />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <ToastContainer 
          position="bottom-right"
          theme="dark"
          toastClassName="bg-glass border border-glass-border backdrop-blur-xl rounded-2xl"
        />
      </div>
    </Router>
  );
}

export default App;
