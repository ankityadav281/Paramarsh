import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Sparkles, 
  Stethoscope, 
  ShieldCheck, 
  MessageSquare, 
  Users, 
  History, 
  ArrowRight, 
  CheckCircle2, 
  Activity, 
  Heart, 
  Clock, 
  Pill, 
  ChevronRight,
  LogIn,
  UserPlus
} from 'lucide-react';
import PublicNavbar from '../../common/PublicNavbar/PublicNavbar';
import PublicFooter from '../../common/PublicFooter/PublicFooter';
import './HomePage.css';

export default function HomePage({ currentUser }) {
  const navigate = useNavigate();
  const [activeSpecialty, setActiveSpecialty] = useState('General Physician');

  const specialties = [
    { name: 'General Physician', desc: 'Fever, cough, flu, fatigue & primary wellness', icon: Stethoscope, count: '18 Doctors' },
    { name: 'Cardiologist', desc: 'Heart health, blood pressure & chest evaluation', icon: Heart, count: '9 Doctors' },
    { name: 'Dermatologist', desc: 'Skin conditions, rashes, allergies & hair care', icon: Activity, count: '12 Doctors' },
    { name: 'Dentist', desc: 'Oral hygiene, tooth pain & dental consultations', icon: Pill, count: '8 Doctors' }
  ];

  const handleStartConsultation = () => {
    if (currentUser) {
      navigate('/assistant');
    } else {
      navigate('/signup');
    }
  };

  return (
    <div className="home-page-root">
      <PublicNavbar currentUser={currentUser} />

      {/* Hero Section */}
      <section className="home-hero-section">
        <div className="bg-hero-orb orb-hero-1" />
        <div className="bg-hero-orb orb-hero-2" />

        <div className="home-container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={16} className="badge-sparkle" />
              <span>Intelligent Healthcare & Telemedicine</span>
            </div>

            <h1 className="hero-title">
              Your Intelligent Health Consultation <span className="gradient-text">Assistant & Telehealth</span> Portal
            </h1>

            <p className="hero-subtitle">
              Get instant, evidence-based health guidance from our AI consultation assistant and connect directly with verified medical specialists in minutes.
            </p>

            {/* Primary Hero CTAs */}
            <div className="hero-cta-group">
              {currentUser ? (
                <button
                  type="button"
                  className="hero-btn-primary"
                  onClick={() => navigate('/assistant')}
                >
                  <Sparkles size={18} />
                  <span>Launch AI Assistant</span>
                  <ArrowRight size={18} />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="hero-btn-primary"
                    onClick={() => navigate('/signup')}
                  >
                    <UserPlus size={18} />
                    <span>Create Free Account</span>
                    <ArrowRight size={18} />
                  </button>
                  <button
                    type="button"
                    className="hero-btn-secondary"
                    onClick={() => navigate('/login')}
                  >
                    <LogIn size={18} />
                    <span>Sign In to Portal</span>
                  </button>
                </>
              )}
              <button
                type="button"
                className="hero-btn-ghost"
                onClick={() => navigate('/about')}
              >
                <span>Learn More About Us</span>
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Trust Points */}
            <div className="hero-trust-bar">
              <div className="trust-item">
                <ShieldCheck size={18} className="trust-icon" />
                <span>100% Encrypted & Private</span>
              </div>
              <div className="trust-item">
                <Clock size={18} className="trust-icon" />
                <span>24/7 AI Availability</span>
              </div>
              <div className="trust-item">
                <Stethoscope size={18} className="trust-icon" />
                <span>Verified Licensed Doctors</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Card / Interactive Preview */}
          <div className="hero-visual-card">
            <div className="preview-chat-card">
              <div className="preview-chat-header">
                <div className="preview-bot-avatar">
                  <Stethoscope size={18} />
                </div>
                <div className="preview-bot-meta">
                  <h4>Paramarsh Assistant</h4>
                  <span><span className="live-dot" /> Online • Ready to help</span>
                </div>
              </div>

              <div className="preview-messages-list">
                <div className="preview-bubble bot">
                  <p>Hi 👋 I'm Paramarsh. How can I help with your health or symptoms today?</p>
                </div>
                <div className="preview-bubble user">
                  <p>I have mild fever and headache since morning. What should I do?</p>
                </div>
                <div className="preview-bubble bot">
                  <p>Stay hydrated, rest in a cool room, and consider paracetamol for relief. If fever exceeds 102°F or lasts &gt;3 days, consult our verified physicians!</p>
                </div>
              </div>

              <div className="preview-prompt-chips">
                <button type="button" className="preview-chip" onClick={handleStartConsultation}>
                  <Activity size={13} />
                  <span>Fever & headache care</span>
                </button>
                <button type="button" className="preview-chip" onClick={handleStartConsultation}>
                  <Pill size={13} />
                  <span>Check dosage</span>
                </button>
                <button type="button" className="preview-chip" onClick={handleStartConsultation}>
                  <Users size={13} />
                  <span>Talk to Doctor</span>
                </button>
              </div>

              <div className="preview-action-banner" onClick={handleStartConsultation}>
                <span>{currentUser ? 'Open Full Assistant' : 'Sign Up to Start Full Consultation'}</span>
                <ArrowRight size={16} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights / Features Grid */}
      <section id="features" className="home-features-section">
        <div className="home-container">
          <div className="section-header">
            <span className="section-eyebrow">Comprehensive Healthcare Platform</span>
            <h2 className="section-title">Everything You Need for Seamless Health Guidance</h2>
            <p className="section-desc">
              Experience the power of intelligent medical assistance paired with verified physician consultations.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrap icon-primary">
                <Sparkles size={24} />
              </div>
              <h3 className="feature-title">AI Health Consultation</h3>
              <p className="feature-text">
                Instant preliminary assessment, evidence-based self-care, medicine safety, and diet guidance tailored to your concerns.
              </p>
              <Link to={currentUser ? '/assistant' : '/login'} className="feature-link">
                <span>Try Health Assistant</span>
                <ChevronRight size={16} />
              </Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap icon-emerald">
                <Users size={24} />
              </div>
              <h3 className="feature-title">Connect with Doctors</h3>
              <p className="feature-text">
                Browse certified specialists across General Medicine, Cardiology, Dermatology, Pediatrics, and book direct consultations.
              </p>
              <Link to={currentUser ? '/connect' : '/login'} className="feature-link">
                <span>View Doctor Directory</span>
                <ChevronRight size={16} />
              </Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap icon-indigo">
                <MessageSquare size={24} />
              </div>
              <h3 className="feature-title">Live Doctor Telehealth</h3>
              <p className="feature-text">
                Seamless real-time chat with doctors, continuous case discussions, and instant clinical feedback right inside the portal.
              </p>
              <Link to={currentUser ? '/chats' : '/login'} className="feature-link">
                <span>Explore Live Consultations</span>
                <ChevronRight size={16} />
              </Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap icon-rose">
                <History size={24} />
              </div>
              <h3 className="feature-title">Encrypted Consultation History</h3>
              <p className="feature-text">
                All your AI conversations and physician consultations are automatically cataloged and securely saved for future reference.
              </p>
              <Link to={currentUser ? '/history' : '/login'} className="feature-link">
                <span>Review History Features</span>
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="home-steps-section">
        <div className="home-container">
          <div className="section-header">
            <span className="section-eyebrow">Simple 3-Step Journey</span>
            <h2 className="section-title">How Paramarsh Works for You</h2>
            <p className="section-desc">Get started in under 2 minutes and experience healthcare simplified.</p>
          </div>

          <div className="steps-row">
            <div className="step-item">
              <div className="step-number">1</div>
              <h4 className="step-title">Sign In or Register</h4>
              <p className="step-desc">
                Create your patient or doctor account with one click to unlock personalized consultations and secure health records.
              </p>
            </div>

            <div className="step-divider" />

            <div className="step-item">
              <div className="step-number">2</div>
              <h4 className="step-title">Ask AI or Check Symptoms</h4>
              <p className="step-desc">
                Describe your symptoms or medication inquiries to receive immediate, structured clinical insights and recommendations.
              </p>
            </div>

            <div className="step-divider" />

            <div className="step-item">
              <div className="step-number">3</div>
              <h4 className="step-title">Consult Verified Doctors</h4>
              <p className="step-desc">
                Connect directly with certified specialists for live chat consultations, tailored diagnoses, and treatment plans.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Showcase */}
      <section className="home-specialties-section">
        <div className="home-container">
          <div className="section-header">
            <span className="section-eyebrow">Medical Specialists</span>
            <h2 className="section-title">Verified Doctors Ready to Assist You</h2>
            <p className="section-desc">Choose from our panel of board-certified practitioners across key disciplines.</p>
          </div>

          <div className="specialties-grid">
            {specialties.map((spec, i) => {
              const IconComp = spec.icon;
              return (
                <div
                  key={i}
                  className={`specialty-card ${activeSpecialty === spec.name ? 'selected' : ''}`}
                  onClick={() => setActiveSpecialty(spec.name)}
                >
                  <div className="spec-icon-wrap">
                    <IconComp size={22} />
                  </div>
                  <div className="spec-content">
                    <div className="spec-header">
                      <h4 className="spec-name">{spec.name}</h4>
                      <span className="spec-count">{spec.count}</span>
                    </div>
                    <p className="spec-desc">{spec.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="specialties-cta">
            <button
              type="button"
              className="btn-explore-docs"
              onClick={() => navigate(currentUser ? '/connect' : '/login')}
            >
              <span>Connect with a Specialist Now</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Final Call to Action Banner */}
      <section className="home-cta-banner-section">
        <div className="home-container">
          <div className="cta-card">
            <div className="cta-badge">
              <Sparkles size={16} />
              <span>Join the Future of Telemedicine</span>
            </div>
            <h2 className="cta-heading">Ready to Take Control of Your Health?</h2>
            <p className="cta-subheading">
              Sign in to your account or register today to experience 24/7 AI health guidance and virtual consultations with top doctors.
            </p>

            <div className="cta-button-group">
              {currentUser ? (
                <button
                  type="button"
                  className="cta-btn-main"
                  onClick={() => navigate('/assistant')}
                >
                  <span>Go to AI Assistant</span>
                  <ArrowRight size={18} />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="cta-btn-main"
                    onClick={() => navigate('/signup')}
                  >
                    <UserPlus size={18} />
                    <span>Create Free Account</span>
                  </button>
                  <button
                    type="button"
                    className="cta-btn-alt"
                    onClick={() => navigate('/login')}
                  >
                    <LogIn size={18} />
                    <span>Sign In</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
