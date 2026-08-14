import React from 'react';
import './AssistantMessageBubble.css';

export default function AssistantMessageBubble({ message }) {
  const isBot = message.sender === 'bot';

  return (
    <div className={`chat-message-row ${isBot ? 'bot' : 'user'}`}>
      <div className={`chat-bubble ${isBot ? 'bot-bubble' : 'user-bubble'}`}>
        <p>{message.text}</p>
        <span className="bubble-timestamp">{message.time}</span>
      </div>
    </div>
  );
}
