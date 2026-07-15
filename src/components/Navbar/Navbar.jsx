// Navbar component — top navigation bar matching Figma design

import { NavLink } from 'react-router-dom';
import { Phone, ChevronDown } from 'lucide-react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', to: '/patients' },
  { label: 'Appointments', to: '/appointments' },
  { label: 'Upload Documents', to: '/upload' },
];

/**
 * Top navigation bar with logo, nav links, emergency helpline, and user info
 */
export default function Navbar() {
  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      {/* Logo */}
      <NavLink to="/" className="navbar-logo" aria-label="Beyond Horizon Home">
        <div className="navbar-logo-icon" aria-hidden="true">b</div>
        <span className="navbar-logo-text">Beyond Horizon</span>
      </NavLink>

      {/* Navigation Links */}
      <div className="navbar-nav">
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `navbar-link${isActive ? ' active' : ''}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>

      {/* Right Section */}
      <div className="navbar-right">
        {/* Emergency Helpline */}
        <div className="navbar-helpline" aria-label="Emergency helpline">
          <Phone size={16} color="#0039ff" strokeWidth={2.5} />
          <div>
            <div className="navbar-helpline-label">Emergency Helpline</div>
            <div className="navbar-helpline-number">+1 234 567 8900</div>
          </div>
        </div>

        {/* User */}
        <div className="navbar-user" role="button" aria-label="User menu" tabIndex={0}>
          <div className="navbar-avatar" aria-hidden="true">
            T
          </div>
          <div className="navbar-user-info">
            <span className="navbar-user-name">Hi, Tom</span>
            <span className="navbar-user-role">Patient</span>
          </div>
          <ChevronDown size={14} color="#6b7280" />
        </div>
      </div>
    </nav>
  );
}
