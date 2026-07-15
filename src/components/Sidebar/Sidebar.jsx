// Sidebar component — left navigation matching Figma design

import { NavLink } from 'react-router-dom';
import { Home, Calendar, Upload, Shield } from 'lucide-react';
import './Sidebar.css';

const SIDEBAR_LINKS = [
  { label: 'Home', to: '/', icon: Home, end: true },
  { label: 'Appointments', to: '/appointments', icon: Calendar },
  { label: 'Upload Documents', to: '/upload', icon: Upload },
];

/**
 * Left sidebar navigation with active link highlighting and security badge
 * @param {boolean} isOpen - mobile open state
 * @param {function} onClose - close sidebar on mobile
 */
export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`sidebar-overlay ${isOpen ? 'visible' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`sidebar ${isOpen ? 'open' : ''}`}
        aria-label="Sidebar navigation"
      >
        <nav className="sidebar-nav" role="navigation">
          {SIDEBAR_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `sidebar-link${isActive ? ' active' : ''}`
                }
                onClick={onClose}
              >
                <span className="sidebar-link-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={2} />
                </span>
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Security Badge */}
        <div className="sidebar-security" role="complementary" aria-label="Security information">
          <div className="sidebar-security-header">
            <Shield size={16} color="#0039ff" fill="rgba(0,57,255,0.15)" />
            <span className="sidebar-security-title">Your Data is Safe</span>
          </div>
          <p className="sidebar-security-text">
            We use advanced encryption to keep your documents secure and private.
          </p>
        </div>
      </aside>
    </>
  );
}
