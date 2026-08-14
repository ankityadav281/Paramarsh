import React, { useState } from 'react';
import { Mail, KeyRound, X } from 'lucide-react';
import './ForgotPasswordModal.css';

export default function ForgotPasswordModal({ isOpen, onClose, onSendResetLink }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSendResetLink(email);
      setEmail('');
      onClose();
    }, 1200);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ padding: '6px', background: '#eef2ff', borderRadius: '8px', color: '#4f46e5' }}>
              <KeyRound size={18} />
            </div>
            <h3 className="modal-title">Reset Password</h3>
          </div>
          <button
            type="button"
            className="close-modal-btn"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1.25rem' }}>
          Enter your registered email address and we will send you instructions to reset your password.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="input-container">
            <Mail size={18} className="input-icon" />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="auth-input"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="auth-submit-btn"
            style={{ marginTop: '0.25rem' }}
          >
            {loading ? 'Sending link...' : 'Send Reset Link'}
          </button>
        </form>
      </div>
    </div>
  );
}
