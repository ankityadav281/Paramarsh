import React, { useMemo } from 'react';
import './PasswordStrengthIndicator.css';

export default function PasswordStrengthIndicator({ password }) {
  const strength = useMemo(() => {
    if (!password) return { label: '', color: '#e2e8f0', width: '0%' };
    
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 2) {
      return { label: 'Weak', color: '#ef4444', width: '33%' };
    } else if (score <= 4) {
      return { label: 'Medium', color: '#f59e0b', width: '66%' };
    } else {
      return { label: 'Strong', color: '#10b981', width: '100%' };
    }
  }, [password]);

  if (!password) return null;

  return (
    <div className="strength-wrap">
      <div className="strength-track">
        <div
          className="strength-fill"
          style={{ width: strength.width, backgroundColor: strength.color }}
        />
      </div>
      <div className="strength-info">
        <span>Strength</span>
        <span style={{ color: strength.color, fontWeight: 600 }}>
          {strength.label}
        </span>
      </div>
    </div>
  );
}
