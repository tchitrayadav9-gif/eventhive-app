import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import '../styles/components.css';

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <Link to="/" className="logo-link">
              <span className="logo-icon">🎉</span>
              <span className="logo-text">Event<span className="text-gradient">Hive</span></span>
            </Link>
            <p className="footer-desc">
              Your premium, all-in-one celebration partner. We connect you with top-tier event planners and workers to bring your dream celebrations to life.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-circle-link" title="Instagram" style={{ display: 'flex' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="social-circle-link" title="Facebook" style={{ display: 'flex' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="social-circle-link" title="Twitter" style={{ display: 'flex' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" className="social-circle-link" title="YouTube" style={{ display: 'flex' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-title">Explore</h4>
            <ul className="footer-links-list">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/categories" className="footer-link">Event Categories</Link></li>
              <li><Link to="/services" className="footer-link">Specialist Services</Link></li>
              <li><Link to="/managers" className="footer-link">Event Managers</Link></li>
              <li><Link to="/booking" className="footer-link">Start Planning</Link></li>
            </ul>
          </div>

          {/* Core Categories */}
          <div>
            <h4 className="footer-title">Occasions</h4>
            <ul className="footer-links-list">
              <li><Link to="/categories?select=wedding" className="footer-link">Weddings</Link></li>
              <li><Link to="/categories?select=birthday" className="footer-link">Birthdays</Link></li>
              <li><Link to="/categories?select=corporate" className="footer-link">Corporate Events</Link></li>
              <li><Link to="/categories?select=anniversary" className="footer-link">Anniversaries</Link></li>
              <li><Link to="/categories?select=babyshower" className="footer-link">Baby Showers</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="footer-title">Contact Us</h4>
            <div className="footer-contact-info">
              <div className="card-meta-item">
                <Mail size={16} className="text-gradient" />
                <a href="mailto:support@eventhive.com">support@eventhive.com</a>
              </div>
              <div className="card-meta-item">
                <Phone size={16} className="text-gradient" />
                <span>+91-12345 67890</span>
              </div>
              <div className="card-meta-item">
                <MapPin size={16} className="text-gradient" />
                <span>Ramoji Film City, Hyderabad, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} EventHive Inc. All rights reserved.</p>
          <div className="d-flex" style={{ gap: '20px' }}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
