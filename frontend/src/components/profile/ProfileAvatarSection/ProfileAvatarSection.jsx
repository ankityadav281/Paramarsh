import React, { useRef } from 'react';
import { Camera, RefreshCw, Check } from 'lucide-react';
import UserAvatar from '../../common/UserAvatar/UserAvatar';
import './ProfileAvatarSection.css';

// Preset avatar options
const PRESET_AVATARS = [
  {
    id: 'doc-male',
    label: 'Male Doctor',
    url: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'doc-female',
    label: 'Female Doctor',
    url: 'https://images.unsplash.com/photo-1594824813591-15452173540c?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'doc-specialist',
    label: 'Senior Specialist',
    url: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'patient-avatar',
    label: 'Patient Profile',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  }
];

export default function ProfileAvatarSection({ currentAvatar, onAvatarChange }) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const rawDataUrl = uploadEvent.target?.result;
        if (!rawDataUrl) return;

        // Resize and compress image using HTML Canvas
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const maxDim = 200;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > maxDim) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            }
          } else {
            if (height > maxDim) {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          // Compress to lightweight JPEG (~12KB) to guarantee smooth localStorage storage
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);
          if (onAvatarChange) {
            onAvatarChange(compressedDataUrl);
          }
        };
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectPreset = (url) => {
    if (onAvatarChange) {
      onAvatarChange(url);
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
        title="Click to upload profile photo"
      >
        <UserAvatar size={80} avatarUrl={currentAvatar} />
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
          Upload Custom Photo
        </button>
        {currentAvatar && (
          <button
            type="button"
            className="reset-avatar-btn"
            onClick={handleReset}
          >
            Reset to Default
          </button>
        )}
      </div>

      {/* Preset Quick Avatars */}
      <div className="preset-avatars-row">
        <span className="preset-label">Or choose preset:</span>
        <div className="preset-items">
          {PRESET_AVATARS.map((preset) => {
            const isSelected = currentAvatar === preset.url;
            return (
              <button
                key={preset.id}
                type="button"
                className={`preset-avatar-btn ${isSelected ? 'active' : ''}`}
                onClick={() => handleSelectPreset(preset.url)}
                title={preset.label}
              >
                <img src={preset.url} alt={preset.label} className="preset-thumb" />
                {isSelected && <span className="preset-check"><Check size={10} strokeWidth={3} /></span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
