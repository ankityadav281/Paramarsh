import React, { useState } from 'react';
import { Plus, Calendar, HeartPulse, Trash2 } from 'lucide-react';
import './FloatingActionButton.css';

export default function FloatingActionButton({ onBookDoctor, onSymptomChecker, onClearChat }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fab-container">
      {open && (
        <div className="fab-menu">
          {onBookDoctor && (
            <button
              type="button"
              className="fab-menu-item"
              onClick={() => {
                setOpen(false);
                onBookDoctor();
              }}
            >
              <div className="fab-item-icon"><Calendar size={16} /></div>
              <span>Book Doctor</span>
            </button>
          )}

          {onSymptomChecker && (
            <button
              type="button"
              className="fab-menu-item"
              onClick={() => {
                setOpen(false);
                onSymptomChecker();
              }}
            >
              <div className="fab-item-icon"><HeartPulse size={16} /></div>
              <span>Symptom Checker</span>
            </button>
          )}

          {onClearChat && (
            <button
              type="button"
              className="fab-menu-item"
              onClick={() => {
                setOpen(false);
                onClearChat();
              }}
            >
              <div className="fab-item-icon"><Trash2 size={16} /></div>
              <span>Clear Chat</span>
            </button>
          )}
        </div>
      )}

      <button
        type="button"
        className={`fab-btn ${open ? 'open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="Quick Actions"
      >
        <Plus size={28} strokeWidth={2.4} />
      </button>
    </div>
  );
}
