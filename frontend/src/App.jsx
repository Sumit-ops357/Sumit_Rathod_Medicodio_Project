import { Routes, Route, NavLink } from 'react-router-dom';
import { useState } from 'react';
import DashboardPage from './components/DashboardPage';
import CasesPage from './components/CasesPage';
import DocumentsPage from './components/DocumentsPage';
import TasksPage from './components/TasksPage';
import DeadlinesPage from './components/DeadlinesPage';
import './App.css';

const navItems = [
  { path: '/',          label: 'Dashboard', icon: '⊞' },
  { path: '/cases',     label: 'Cases',     icon: '⚖' },
  { path: '/documents', label: 'Documents', icon: '📄' },
  { path: '/tasks',     label: 'Tasks',     icon: '✓'  },
  { path: '/deadlines', label: 'Deadlines', icon: '⏰' },
];

export default function App() {
  const [open, setOpen] = useState(true);

  return (
    <div className="app-layout">
      <aside className={`sidebar ${open ? '' : 'collapsed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">⚖</div>
            {open && (
              <div>
                <div className="logo-text">LexDash</div>
                <div className="logo-sub">Legal Management</div>
              </div>
            )}
          </div>
          <button className="toggle-btn" onClick={() => setOpen(!open)}>
            {open ? '◀' : '▶'}
          </button>
        </div>

        <nav className="sidebar-nav">
          {open && <div className="sidebar-section-label">Navigation</div>}
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {open && <span className="nav-label">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-card">
            <div className="user-avatar">SM</div>
            {open && (
              <div>
                <div className="user-name">
                  <span className="user-dot" />
                  Sarah Mitchell
                </div>
                <div className="user-role">Senior Attorney</div>
              </div>
            )}
          </div>
        </div>
      </aside>

      <main className="main-content">
        <Routes>
          <Route path="/"          element={<DashboardPage />} />
          <Route path="/cases"     element={<CasesPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/tasks"     element={<TasksPage />} />
          <Route path="/deadlines" element={<DeadlinesPage />} />
        </Routes>
      </main>
    </div>
  );
}
