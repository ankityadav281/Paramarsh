import React from 'react';
import './ChatMessageBubble.css';

export default function ChatMessageBubble({ message, currentUser }) {
  const currentRole = currentUser?.role?.toLowerCase();
  const currentName = currentUser?.name?.toLowerCase().trim();

  let isOutgoing = false;

  if (message.senderRole) {
    isOutgoing = message.senderRole.toLowerCase() === currentRole || 
                 (message.senderName && message.senderName.toLowerCase().trim() === currentName);
  } else if (message.sender) {
    isOutgoing = message.sender === 'outgoing';
  }

  return (
    <div className={`chat-msg-row ${isOutgoing ? 'outgoing' : 'incoming'}`}>
      <div className={isOutgoing ? 'outgoing-bubble' : 'incoming-bubble'}>
        <p>{message.text}</p>
        <span className="msg-time">{message.time}</span>
      </div>
    </div>
  );
}
