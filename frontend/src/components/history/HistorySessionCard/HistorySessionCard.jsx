import React, { useState } from 'react';
import { Pencil, Trash2, Check } from 'lucide-react';
import './HistorySessionCard.css';

export default function HistorySessionCard({ item, onSelect, onUpdateTitle, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [titleText, setTitleText] = useState(item.title);

  const handleSave = (e) => {
    e.stopPropagation();
    onUpdateTitle(item.id, titleText);
    setIsEditing(false);
  };

  const handleStartEdit = (e) => {
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(item.id);
  };

  return (
    <div className="history-card" onClick={() => onSelect(item)}>
      <div className="history-card-left">
        {isEditing ? (
          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
            <input
              type="text"
              value={titleText}
              onChange={(e) => setTitleText(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="history-item-edit-input"
              autoFocus
            />
            <button
              onClick={handleSave}
              style={{
                background: '#10b981',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                padding: '4px 8px',
                cursor: 'pointer'
              }}
            >
              <Check size={14} />
            </button>
          </div>
        ) : (
          <h3 className="history-item-title">{item.title}</h3>
        )}
        <p className="history-item-preview">{item.preview}</p>
        <span className="history-item-time">{item.time}</span>
      </div>

      <div className="history-card-actions">
        <button
          type="button"
          className="history-action-btn edit"
          onClick={handleStartEdit}
          aria-label="Edit title"
        >
          <Pencil size={18} />
        </button>

        <button
          type="button"
          className="history-action-btn delete"
          onClick={handleDelete}
          aria-label="Delete chat"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
