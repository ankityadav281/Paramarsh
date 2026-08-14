import React from 'react';
import './AssistantTypingIndicator.css';

export default function AssistantTypingIndicator() {
  return (
    <div className="chat-message-row bot">
      <div className="typing-indicator-box">
        <div className="typing-dot-circle" />
        <div className="typing-dot-circle" />
        <div className="typing-dot-circle" />
      </div>
    </div>
  );
}
