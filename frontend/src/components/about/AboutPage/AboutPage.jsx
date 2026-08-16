import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Stethoscope, 
  ShieldCheck, 
  Sparkles, 
  HeartHandshake, 
  Lock, 
  Users, 
  CheckCircle, 
  ArrowRight, 
  Activity, 
  Award,
  LogIn,
  UserPlus
} from 'lucide-react';
import PublicNavbar from '../../common/PublicNavbar/PublicNavbar';
import PublicFooter from '../../common/PublicFooter/PublicFooter';
import './AboutPage.css';

export default function AboutPage({ currentUser }) {
  const navigate = useNavigate();

  const values = [
    {
      icon: ShieldCheck,
      title: 'Patient Privacy & Confidentiality',
      desc: 'All consultation histories, inquiries, and health data are strictly encrypted and private. We adhere to high industry standards for healthcare data protection.'
    },
    {
      icon: Stethoscope,
      title: 'Verified Medical Network',
      desc: 'Every doctor and specialist registered on Paramarsh is rigorously verified with active medical council licenses and accredited hospital affiliations.'
    },
    {
      icon: Sparkles,
      title: 'Ethical & Safe AI Intelligence',
      desc: 'Our AI model is tuned to provide educational health guidance, symptom triage, and lifestyle recommendations while strictly avoiding unsafe automated prescribing.'
    },
    {
      icon: HeartHandshake,
      title: 'Universal 24/7 Accessibility',
      desc: 'Healthcare questions don’t wait for clinic hours. Paramarsh is always awake to guide you, triage your symptoms, and connect you with available doctors.'
    }
  ];

  const stats = [
    { value: '24 / 7', label: 'AI Availability & Triage' },
    { value: '50+', label: 'Verified Specialists' },
    { value: '< 2 min', label: 'Average Response Time' },
    { value: '100%', label: 'Encrypted Telehealth' }
  ];

  return (
    <div className="about-page-root">
      <PublicNavbar currentUser={currentUser} />

      {/* Hero Header */}
      <section className="about-hero-section">
        <div className="about-container">
          <div className="about-hero-content">
            <div className="about-eyebrow-badge">
              <Sparkles size={15} />
              <span>About Paramarsh</span>
            </div>
            <h1 className="about-hero-title">
              Empowering Healthcare with <span className="gradient-text">Intelligent Triage & Trusted Doctors</span>
            </h1>
            <p className="about-hero-subtitle">
              Paramarsh was founded with a unified mission: to democratize instant, reliable health guidance and make certified medical consultations universally accessible to everyone.
            </p>

            <div className="about-hero-actions">
              {currentUser ? (
                <button
                  type="button"
                  className="about-btn-primary"
                  onClick={() => navigate('/assistant')}
                >
                  <Sparkles size={17} />
                  <span>Go to Health Assistant</span>
                  <ArrowRight size={17} />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="about-btn-primary"
                    onClick={() => navigate('/signup')}
                  >
                    <UserPlus size={17} />
                    <span>Create Free Account</span>
                    <ArrowRight size={17} />
                  </button>
                  <button
                    type="button"
                    className="about-btn-secondary"
                    onClick={() => navigate('/login')}
                  >
                    <LogIn size={17} />
                    <span>Sign In to Account</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="about-stats-section">
        <div className="about-container">
          <div className="stats-grid">
            {stats.map((s, idx) => (
              <div key={idx} className="stat-card">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-mission-section">
        <div className="about-container">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon-wrap">
                <Award size={24} />
              </div>
              <h3 className="mission-title">Our Vision</h3>
              <p className="mission-text">
                To create a seamless bridge where every individual can instantly understand their health symptoms, receive safe preliminary advice, and consult top medical specialists without geographic or financial barriers.
              </p>
            </div>

            <div className="mission-card">
              <div className="mission-icon-wrap">
                <Users size={24} />
              </div>
              <h3 className="mission-title">Our Doctors</h3>
              <p className="mission-text">
                Paramarsh connects patients with verified General Physicians, Cardiologists, Dermatologists, Dentists, and Pediatricians dedicated to providing compassionate, timely virtual care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="about-values-section">
        <div className="about-container">
          <div className="section-header">
            <span className="section-eyebrow">Our Guiding Principles</span>
            <h2 className="section-title">Built on Trust, Safety & Clinical Excellence</h2>
            <p className="section-desc">
              How we protect your health data and ensure ethical, reliable medical assistance.
            </p>
          </div>

          <div className="values-grid">
            {values.map((v, i) => {
              const IconComponent = v.icon;
              return (
                <div key={i} className="value-card">
                  <div className="value-icon-wrap">
                    <IconComponent size={24} />
                  </div>
                  <h3 className="value-title">{v.title}</h3>
                  <p className="value-desc">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Safety & Protocol Banner */}
      <section className="about-safety-section">
        <div className="about-container">
          <div className="safety-card">
            <div className="safety-badge">
              <ShieldCheck size={18} />
              <span>Safety & Clinical Triage Protocol</span>
            </div>
            <h3 className="safety-title">How Paramarsh Ensures Patient Safety</h3>
            <div className="safety-checklist">
              <div className="safety-item">
                <CheckCircle size={20} className="check-icon" />
                <div>
                  <strong>Preliminary Triage:</strong> The AI assistant categorizes symptoms and prompts red-flag warnings for acute symptoms (chest pain, severe breathlessness, high persistent fever).
                </div>
              </div>
              <div className="safety-item">
                <CheckCircle size={20} className="check-icon" />
                <div>
                  <strong>No Unsafe Prescribing:</strong> Paramarsh provides general educational medicine guidelines and directs patients to certified physicians for prescription medications.
                </div>
              </div>
              <div className="safety-item">
                <CheckCircle size={20} className="check-icon" />
                <div>
                  <strong>Doctor Review:</strong> Registered medical practitioners have full autonomy to review symptoms, conduct live chat consultations, and recommend clinical next steps.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta-section">
        <div className="about-container">
          <div className="about-cta-box">
            <h2>Ready to Begin Your Consultation?</h2>
            <p>
              Join thousands of users who trust Paramarsh for their everyday health questions and doctor consultations.
            </p>
            <div className="about-cta-buttons">
              {currentUser ? (
                <button
                  type="button"
                  className="btn-cta-white"
                  onClick={() => navigate('/assistant')}
                >
                  <span>Open AI Assistant</span>
                  <ArrowRight size={18} />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn-cta-white"
                    onClick={() => navigate('/signup')}
                  >
                    <UserPlus size={18} />
                    <span>Create Account</span>
                  </button>
                  <button
                    type="button"
                    className="btn-cta-trans"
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
