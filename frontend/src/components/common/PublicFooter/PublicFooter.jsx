import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Stethoscope, 
  ShieldCheck, 
  Heart, 
  Sparkles, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUp, 
  Activity, 
  CheckCircle2,
  Lock,
  Clock
} from 'lucide-react';
import './PublicFooter.css';

export default function PublicFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="public-footer">
      <div className="footer-container">
        {/* Top Pre-Footer Banner */}
        <div className="footer-pre-banner">
          <div className="pre-banner-content">
            <div className="pre-banner-badge">
              <Sparkles size={15} />
              <span>Paramarsh Telehealth Ecosystem</span>
            </div>
            <h3 className="pre-banner-title">Need Immediate Medical Guidance?</h3>
            <p className="pre-banner-desc">
              Ask our clinical AI assistant anytime or connect directly with top certified specialists in just a few clicks.
            </p>
          </div>
          <div className="pre-banner-actions">
            <Link to="/signup" className="footer-cta-btn primary">
              <span>Get Started Free</span>
            </Link>
            <Link to="/login" className="footer-cta-btn secondary">
              <span>Sign In</span>
            </Link>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="footer-grid">
          {/* Brand & Mission Column */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-brand-link" onClick={scrollToTop}>
              <div className="footer-brand-logo">
                <Stethoscope size={22} strokeWidth={2.6} />
              </div>
              <span className="footer-brand-title">Paramarsh</span>
            </Link>

            <p className="footer-mission-text">
              Paramarsh is an intelligent health consultation platform that combines clinical AI triage with licensed doctor telemedicine to provide accessible, reliable healthcare for everyone.
            </p>

            <div className="footer-security-chips">
              <div className="security-chip">
                <ShieldCheck size={15} />
                <span>100% Encrypted Records</span>
              </div>
              <div className="security-chip">
                <Clock size={15} />
                <span>24/7 AI Availability</span>
              </div>
            </div>
          </div>

          {/* Platform Navigation */}
          <div className="footer-col">
            <h4 className="footer-col-title">Platform</h4>
            <ul className="footer-nav-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/assistant">AI Health Assistant</Link></li>
              <li><Link to="/connect">Verified Doctors</Link></li>
              <li><a href="/#features">Key Features</a></li>
            </ul>
          </div>

          {/* Specialties Column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Specialties</h4>
            <ul className="footer-nav-list">
              <li><Link to="/connect">General Physicians</Link></li>
              <li><Link to="/connect">Cardiologists</Link></li>
              <li><Link to="/connect">Dermatologists</Link></li>
              <li><Link to="/connect">Dentists</Link></li>
              <li><Link to="/connect">Pediatricians</Link></li>
            </ul>
          </div>

          {/* Account & Access */}
          <div className="footer-col">
            <h4 className="footer-col-title">Account & Portals</h4>
            <ul className="footer-nav-list">
              <li><Link to="/login">Patient Sign In</Link></li>
              <li><Link to="/signup">Create Patient Account</Link></li>
              <li><Link to="/signup">Join as Verified Doctor</Link></li>
              <li><Link to="/profile">My Health Profile</Link></li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="footer-col contact-col">
            <h4 className="footer-col-title">Contact & Support</h4>
            <div className="footer-contact-items">
              <div className="contact-item">
                <Mail size={16} className="contact-icon" />
                <span>support@paramarsh.health</span>
              </div>
              <div className="contact-item">
                <Phone size={16} className="contact-icon" />
                <span>+91 (800) 555-0199</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} className="contact-icon" />
                <span>Paramarsh Telehealth Inc.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer Card */}
        <div className="footer-disclaimer-box">
          <div className="disclaimer-header">
            <ShieldCheck size={17} className="disclaimer-icon" />
            <strong>Clinical & Medical Disclaimer</strong>
          </div>
          <p>
            Paramarsh is an educational and preliminary clinical triage assistance platform. The AI assistant provides general health guidance and self-care recommendations and is not a substitute for formal diagnostic testing or emergency services. If you are experiencing sudden severe pain, difficulty breathing, or symptoms of a stroke or cardiac event, please contact emergency services (112 / 911) immediately.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-row">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Paramarsh Telehealth Inc. All rights reserved.
          </p>

          <div className="footer-bottom-badges">
            <span className="privacy-pill"><Lock size={12} /> HIPAA-Ready Architecture</span>
            <span className="privacy-pill"><CheckCircle2 size={12} /> Verified Practitioners</span>
          </div>

          <button 
            type="button" 
            className="back-to-top-btn" 
            onClick={scrollToTop}
            aria-label="Scroll back to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
