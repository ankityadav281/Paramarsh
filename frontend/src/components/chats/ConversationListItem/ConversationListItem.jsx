import React from 'react';
import UserAvatar from '../../common/UserAvatar/UserAvatar';
import './ConversationListItem.css';

export default function ConversationListItem({ conversation, isActive, onSelect }) {
  return (
    <div
      className={`conversation-item ${isActive ? 'active' : ''}`}
      onClick={() => onSelect(conversation.id)}
    >
      <div className="conv-avatar-wrap">
        <UserAvatar size={34} avatarUrl={conversation.avatar} />
      </div>
      <div className="conv-info">
        <span className="conv-name">{conversation.name}</span>
        <span className="conv-preview">{conversation.preview}</span>
      </div>
    </div>
  );
}
