import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { AdminDashboard } from './pages/AdminDashboard';
import { TransaksiPage } from './pages/TransaksiPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/transaksi" element={<TransaksiPage />} />
          </Routes>
        </main>
        <footer className="bg-white border-t border-gray-100 py-6 text-center text-xs text-gray-500">
          <p>© 2026 Eco-Point Digital Waste Bank System • Project Lead: Rafi Khairan</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
