import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import AccountsPage from './pages/AccountsPage';
import ProfilePage from './pages/ProfilePage';
import './styles/App.css';

function PlaceholderPage({ title }) {
  return (
    <div style={{ padding: '32px 24px' }}>
      <h1 style={{ fontSize: 20, fontWeight: 500, marginBottom: 8 }}>{title}</h1>
      <p style={{ color: 'var(--text-secondary)' }}>This page is under construction.</p>
    </div>
  );
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="app-shell">
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <div className="topbar">
          <button className="hamburger" onClick={() => setSidebarOpen(true)} aria-label="Open menu">☰</button>
          <span className="topbar-title">Actify Business</span>
        </div>
        <Routes>
          <Route path="/" element={<Navigate to="/accounts" replace />} />
          <Route path="/accounts" element={<AccountsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/inbox" element={<PlaceholderPage title="Inbox" />} />
          <Route path="/my-jobs" element={<PlaceholderPage title="My Jobs" />} />
          <Route path="/test-results" element={<PlaceholderPage title="Test Results" />} />
          <Route path="/dashboard" element={<PlaceholderPage title="Dashboard" />} />
          <Route path="/contact" element={<PlaceholderPage title="Contact" />} />
          <Route path="/lead" element={<PlaceholderPage title="Lead" />} />
          <Route path="/deal" element={<PlaceholderPage title="Deal" />} />
          <Route path="/feedback" element={<PlaceholderPage title="Feedback" />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
