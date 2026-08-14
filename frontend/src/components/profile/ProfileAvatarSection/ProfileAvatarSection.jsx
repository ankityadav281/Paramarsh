import React from 'react';
import UserAvatar from '../../common/UserAvatar/UserAvatar';
import './ProfileAvatarSection.css';

export default function ProfileAvatarSection({ onAvatarChange }) {
  return (
    <div className="profile-avatar-center">
      <div className="profile-avatar-circle">
        <UserAvatar size={62} />
      </div>
      <button
        type="button"
        className="change-avatar-btn"
        onClick={onAvatarChange}
      >
        Change Avatar
      </button>
    </div>
  );
}
