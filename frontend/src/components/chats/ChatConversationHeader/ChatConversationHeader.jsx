import React from 'react';
import UserAvatar from '../../common/UserAvatar/UserAvatar';
import './ChatConversationHeader.css';

export default function ChatConversationHeader({ name, status }) {
  return (
    <div className="chat-header">
      <div className="chat-header-avatar">
        <UserAvatar size={36} />
      </div>
      <div>
        <h3 className="chat-header-name">{name}</h3>
        <p className="chat-header-status">{status}</p>
      </div>
    </div>
  );
}
