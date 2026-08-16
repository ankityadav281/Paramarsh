import React from 'react';
import { Send } from 'lucide-react';
import './ChatMessageInputBar.css';

export default function ChatMessageInputBar({ inputText, onInputChange, onSend }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      onSend();
    }
  };

  return (
    <form className="chat-footer" onSubmit={handleSubmit}>
      <input
        type="text"
        className="chat-input"
        placeholder="Type a clinical question or message..."
        value={inputText}
        onChange={(e) => onInputChange(e.target.value)}
      />
      <button
        type="submit"
        className="chat-send-btn"
        disabled={!inputText.trim()}
        aria-label="Send Message"
      >
        <span>Send</span>
        <Send size={15} />
      </button>
    </form>
  );
}
