import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Stethoscope, ArrowRight, User, LogIn, Sparkles, Menu, X } from 'lucide-react';
import './PublicNavbar.css';

export default function PublicNavbar({ currentUser }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFeaturesClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const featEl = document.getElementById('features');
      if (featEl) {
        featEl.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/');
      setTimeout(() => {
        const featEl = document.getElementById('features');
        if (featEl) {
          featEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const isActive = (path) => location.pathname === path;

  const isLoginPage = location.pathname === '/login';
  const isSignupPage = location.pathname === '/signup' || location.pathname === '/register';

  return (
    <header className={`public-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="public-nav-container">
        {/* Brand Logo */}
        <Link to="/" className="public-brand" onClick={() => setMobileMenuOpen(false)}>
          <div className="brand-icon">
            <Stethoscope size={22} strokeWidth={2.5} />
          </div>
          <span className="brand-name">Paramarsh</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="public-nav-links">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            Home
          </Link>
          <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>
            About
          </Link>
          {currentUser ? (
            <>
              <Link to="/assistant" className={`nav-link ${isActive('/assistant') ? 'active' : ''}`}>
                AI Assistant
              </Link>
              <Link to="/connect" className={`nav-link ${isActive('/connect') ? 'active' : ''}`}>
                Doctors
              </Link>
            </>
          ) : (
            <a href="#features" onClick={handleFeaturesClick} className="nav-link">
              Features
            </a>
          )}
        </nav>

        {/* CTA Buttons */}
        <div className="public-nav-actions">
          {currentUser ? (
            <button
              type="button"
              className="btn-dashboard"
              onClick={() => navigate('/assistant')}
            >
              <Sparkles size={16} />
              <span>Go to Assistant</span>
              <ArrowRight size={16} />
            </button>
          ) : (
            <>
              {!isLoginPage && (
                <Link to="/login" className="btn-signin">
                  <LogIn size={16} />
                  <span>Sign In</span>
                </Link>
              )}
              {!isSignupPage && (
                <Link to="/signup" className="btn-signup">
                  <User size={16} />
                  <span>Create Account</span>
                </Link>
              )}
            </>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer">
          <Link
            to="/"
            className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`mobile-nav-link ${isActive('/about') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </Link>
          {currentUser ? (
            <>
              <Link
                to="/assistant"
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                AI Assistant
              </Link>
              <Link
                to="/connect"
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Doctors
              </Link>
              <button
                type="button"
                className="mobile-cta-btn primary"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/assistant');
                }}
              >
                Go to Assistant
              </button>
            </>
          ) : (
            <div className="mobile-auth-buttons">
              {!isLoginPage && (
                <Link
                  to="/login"
                  className="mobile-cta-btn secondary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
              )}
              {!isSignupPage && (
                <Link
                  to="/signup"
                  className="mobile-cta-btn primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Create Account
                </Link>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
