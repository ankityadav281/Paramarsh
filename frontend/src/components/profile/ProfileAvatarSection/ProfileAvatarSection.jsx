import React, { useRef } from 'react';
import { Camera, RefreshCw } from 'lucide-react';
import UserAvatar from '../../common/UserAvatar/UserAvatar';
import './ProfileAvatarSection.css';

export default function ProfileAvatarSection({ currentAvatar, onAvatarChange }) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (onAvatarChange && uploadEvent.target?.result) {
          onAvatarChange(uploadEvent.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReset = (e) => {
    e.stopPropagation();
    if (onAvatarChange) {
      onAvatarChange(null);
    }
  };

  return (
    <div className="profile-avatar-center">
      <div 
        className="profile-avatar-circle" 
        onClick={() => fileInputRef.current?.click()}
        title="Click to change profile picture"
      >
        <UserAvatar size={74} avatarUrl={currentAvatar} />
        <div className="avatar-camera-badge" title="Upload Photo">
          <Camera size={15} />
        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        style={{ display: 'none' }}
      />

      <div className="avatar-action-links">
        <button
          type="button"
          className="change-avatar-btn"
          onClick={() => fileInputRef.current?.click()}
        >
          Upload Photo
        </button>
        {currentAvatar && (
          <button
            type="button"
            className="reset-avatar-btn"
            onClick={handleReset}
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
