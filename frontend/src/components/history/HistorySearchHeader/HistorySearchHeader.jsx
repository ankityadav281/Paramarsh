import React from 'react';
import './HistorySearchHeader.css';

export default function HistorySearchHeader({ searchQuery, onSearchChange }) {
  return (
    <>
      <div className="history-header">
        <h1 className="history-title">AI History</h1>
        <p className="history-subtitle">Previous assistant conversations</p>
      </div>

      <div className="history-search-wrap">
        <input
          type="text"
          className="history-search-input"
          placeholder="Search history..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </>
  );
}
