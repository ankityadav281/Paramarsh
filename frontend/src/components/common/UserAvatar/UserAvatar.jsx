import React from 'react';
import './UserAvatar.css';

export default function UserAvatar({ size = 38, className = '', avatarUrl = null }) {
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt="User Avatar"
        width={size}
        height={size}
        className={`user-avatar-img ${className}`}
        style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover' }}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`user-avatar-svg ${className}`}
    >
      <circle cx="50" cy="50" r="48" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
      <circle cx="50" cy="42" r="18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
      <path
        d="M32 38C32 26 40 22 50 22C60 22 68 26 68 38C66 32 60 30 50 30C40 30 34 32 32 38Z"
        fill="#0F172A"
      />
      <rect x="39" y="38" width="9" height="7" rx="2" fill="#0F172A" />
      <rect x="52" y="38" width="9" height="7" rx="2" fill="#0F172A" />
      <path d="M48 41H52" stroke="#0F172A" strokeWidth="2" />
      <path d="M46 51C48 53 52 53 54 51" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M26 84C26 68 36 62 50 62C64 62 74 68 74 84"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="2.5"
      />
      <path d="M44 62L50 72L56 62" stroke="#0F172A" strokeWidth="2" fill="#F1F5F9" />
      <path
        d="M40 64C40 72 44 76 50 76C56 76 60 72 60 64"
        stroke="#3B82F6"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="50" cy="76" r="3" fill="#3B82F6" />
    </svg>
  );
}
