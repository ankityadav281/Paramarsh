import React from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, ArrowUp, ShieldCheck, Heart } from 'lucide-react';
import './PublicFooter.css';

export default function PublicFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="public-footer">
      <div className="footer-container">
        {/* Top Row: Brand & Inline Nav */}
        <div className="footer-main-row">
          <div className="footer-brand-side">
            <Link to="/" className="footer-brand-link" onClick={scrollToTop}>
              <div className="footer-brand-logo">
                <Stethoscope size={18} strokeWidth={2.5} />
              </div>
              <span className="footer-brand-title">Paramarsh</span>
            </Link>
            <p className="footer-tagline">
              Intelligent AI health triage & certified doctor telemedicine platform.
            </p>
          </div>

          <div className="footer-nav-groups">
            <div className="footer-nav-col">
              <span className="footer-group-title">Explore</span>
              <div className="footer-links-inline">
                <Link to="/">Home</Link>
                <Link to="/about">About Us</Link>
                <Link to="/assistant">AI Assistant</Link>
                <Link to="/connect">Verified Doctors</Link>
                <a href="/#features">Features</a>
              </div>
            </div>

            <div className="footer-nav-col">
              <span className="footer-group-title">Account</span>
              <div className="footer-links-inline">
                <Link to="/login">Sign In</Link>
                <Link to="/signup">Create Account</Link>
                <Link to="/signup">Doctor Portal</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Medical Disclaimer Banner */}
        <div className="footer-disclaimer-compact">
          <ShieldCheck size={14} className="disclaimer-mini-icon" />
          <span>
            <strong>Medical Notice:</strong> Paramarsh provides preliminary health insights & triage support. In medical emergencies, please dial your local emergency services immediately.
          </span>
        </div>

        {/* Slim Bottom Bar */}
        <div className="footer-bottom-row">
          <span className="footer-copyright">
            © {new Date().getFullYear()} Paramarsh Telehealth Inc. All rights reserved.
          </span>

          <div className="footer-bottom-center">
            <span>Built with</span> <Heart size={12} className="heart-icon" /> <span>for accessible healthcare</span>
          </div>

          <button 
            type="button" 
            className="back-to-top-btn" 
            onClick={scrollToTop}
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
