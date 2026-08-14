import React from 'react';
import { Send, Sparkles } from 'lucide-react';
import './AssistantInputBar.css';

export default function AssistantInputBar({ inputValue, onInputChange, onSend, isTyping }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSend();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="assistant-input-wrapper">
      <form className="assistant-input-box" onSubmit={handleSubmit}>
        <div className="assistant-input-icon">
          <Sparkles size={18} />
        </div>
        <input
          type="text"
          className="assistant-input"
          placeholder="Ask a health symptom, dosage, or medical question..."
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          type="submit"
          className="send-btn"
          disabled={!inputValue.trim() || isTyping}
          aria-label="Send query"
        >
          <span>Send</span>
          <Send size={15} />
        </button>
      </form>
    </div>
  );
}
