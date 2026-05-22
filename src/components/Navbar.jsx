import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useBookings } from '../context/BookingContext';
import { Sun, Moon, Bell, User, Menu, X, ChevronDown, LogOut } from 'lucide-react';
import '../styles/components.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { notifications, markAllNotificationsRead, clearNotifications } = useBookings();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  
  const navigate = useNavigate();
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  return (
    <nav className="nav-bar-container">
      <div className="container nav-content">
        {/* Logo */}
        <Link to="/" className="logo-link" onClick={() => setMobileMenuOpen(false)}>
          <span className="logo-icon">🎉</span>
          <span className="logo-text">Event<span className="text-gradient">Hive</span></span>
        </Link>

        {/* Desktop Menu */}
        <div className="desktop-nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/categories" className="nav-link">Categories</Link>
          <Link to="/services" className="nav-link">Services</Link>
          <Link to="/managers" className="nav-link">Managers</Link>
          <Link to="/booking" className="nav-link booking-cta-nav">Plan Event</Link>
        </div>

        {/* Icons & Account Section */}
        <div className="nav-actions">
          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="icon-btn" aria-label="Toggle Theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Notifications */}
          <div className="notif-wrapper">
            <button onClick={() => setNotifDropdownOpen(!notifDropdownOpen)} className="icon-btn relative">
              <Bell size={20} />
              {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
            </button>

            {notifDropdownOpen && (
              <div className="notif-dropdown">
                <div className="notif-header">
                  <h4>Notifications</h4>
                  <div className="notif-actions-links">
                    <button onClick={markAllNotificationsRead} className="text-btn">Mark read</button>
                    <button onClick={clearNotifications} className="text-btn text-danger-btn">Clear</button>
                  </div>
                </div>
                <div className="notif-body">
                  {notifications.length === 0 ? (
                    <p className="no-notifs">No notifications</p>
                  ) : (
                    notifications.map(n => (
                      <div key={n.id} className={`notif-item ${!n.read ? 'unread' : ''}`}>
                        <p>{n.text}</p>
                        <span>{n.date}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Account */}
          {user ? (
            <div className="user-dropdown-wrapper">
              <button onClick={() => setUserDropdownOpen(!userDropdownOpen)} className="user-profile-btn">
                <div className="avatar-circle">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="username-text">{user.name}</span>
                <ChevronDown size={14} />
              </button>
              
              {userDropdownOpen && (
                <div className="user-dropdown">
                  <Link to="/dashboard" onClick={() => setUserDropdownOpen(false)} className="dropdown-item">
                    My Dashboard
                  </Link>
                  <button onClick={handleLogout} className="dropdown-item dropdown-logout-btn">
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary login-nav-btn">Login</Link>
          )}

          {/* Mobile Hamburguer */}
          <button className="mobile-toggle-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer animate-fade-in">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Home</Link>
          <Link to="/categories" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Categories</Link>
          <Link to="/services" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Services</Link>
          <Link to="/managers" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Managers</Link>
          <Link to="/booking" onClick={() => setMobileMenuOpen(false)} className="mobile-link mobile-booking-cta">Plan Event</Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Dashboard</Link>
              <button onClick={handleLogout} className="mobile-link mobile-logout-btn">Logout</button>
            </>
          ) : (
            <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="mobile-link mobile-login-btn">Login</Link>
          )}
        </div>
      )}
    </nav>
  );
}
