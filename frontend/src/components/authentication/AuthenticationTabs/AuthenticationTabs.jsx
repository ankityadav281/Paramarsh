import React from 'react';
import './AuthenticationTabs.css';

export default function AuthenticationTabs({ mode, onTabChange }) {
  return (
    <div className="auth-tab-switcher" role="tablist">
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'login'}
        aria-controls="auth-form"
        className={`auth-tab-btn ${mode === 'login' ? 'active' : ''}`}
        onClick={() => onTabChange('login')}
      >
        Login
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'signup'}
        aria-controls="auth-form"
        className={`auth-tab-btn ${mode === 'signup' ? 'active' : ''}`}
        onClick={() => onTabChange('signup')}
      >
        Signup
      </button>
    </div>
  );
}
