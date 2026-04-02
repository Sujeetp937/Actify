import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import '../styles/Sidebar.css';

/**
 * Sidebar navigation.
 * Uses React Router NavLink for active-state highlighting.
 * Collapsible groups (Account, Contact, Lead, Deal).
 * On mobile renders as a slide-in drawer.
 */

const NAV = [
  {
    icon: '⊞',
    label: 'Dashboard',
    to: '/dashboard',
  },
  {
    icon: '👤',
    label: 'Account',
    children: [
      { label: 'Accounts',        to: '/accounts' },
      { label: 'Account Report',  to: '/account-report' },
      { label: 'Account Upload',  to: '/account-upload' },
    ],
  },
  {
    icon: '👤',
    label: 'Profile',
    to: '/profile',
  },
  {
    icon: '📋',
    label: 'Contact',
    children: [
      { label: 'All Contacts', to: '/contact' },
    ],
  },
  {
    icon: '🔗',
    label: 'Lead',
    children: [
      { label: 'All Leads', to: '/lead' },
    ],
  },
  {
    icon: '💼',
    label: 'Deal',
    children: [
      { label: 'All Deals', to: '/deal' },
    ],
  },
  {
    icon: '💬',
    label: 'Feedback',
    to: '/feedback',
  },
];

function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  // Determine which groups start open based on current path
  const initialOpen = NAV.reduce((acc, item) => {
    if (item.children) {
      const active = item.children.some((c) => location.pathname.startsWith(c.to));
      acc[item.label] = active;
    }
    return acc;
  }, {});

  const [openGroups, setOpenGroups] = useState(initialOpen);

  const toggle = (label) =>
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="brand-dots">
          <span /><span /><span /><span />
        </div>
        <div className="brand-text">
          <strong>Actify</strong>
          <small>BUSINESS</small>
        </div>
        <button className="sidebar-close" onClick={onClose} aria-label="Close sidebar">✕</button>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {NAV.map((item) => {
          /* --- Simple link (no children) --- */
          if (!item.children) {
            return (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  'nav-item' + (isActive ? ' nav-item--active' : '')
                }
                onClick={onClose}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            );
          }

          /* --- Collapsible group --- */
          const isGroupActive = item.children.some((c) =>
            location.pathname.startsWith(c.to)
          );
          const isOpen = openGroups[item.label] ?? isGroupActive;

          return (
            <div key={item.label} className="nav-section">
              <div
                className={'nav-item' + (isGroupActive ? ' nav-item--active' : '')}
                onClick={() => toggle(item.label)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && toggle(item.label)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
                <span className="nav-chevron">{isOpen ? '∨' : '∧'}</span>
              </div>

              {isOpen && (
                <div className="nav-children">
                  {item.children.map((child) => (
                    <NavLink
                      key={child.label}
                      to={child.to}
                      className={({ isActive }) =>
                        'nav-child' + (isActive ? ' nav-child--active' : '')
                      }
                      onClick={onClose}
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
