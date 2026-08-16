import React from 'react';
import { Search, History } from 'lucide-react';
import './HistorySearchHeader.css';

export default function HistorySearchHeader({ searchQuery, onSearchChange }) {
  return (
    <div className="history-header-box">
      <div className="history-header-meta">
        <div className="history-title-row">
          <History size={24} className="history-header-icon" />
          <h1 className="history-title">Consultation History</h1>
        </div>
        <p className="history-subtitle">Review, resume, or archive your previous AI health consultation sessions</p>
      </div>

      <div className="history-search-wrap">
        <Search size={16} className="history-search-icon" />
        <input
          type="text"
          className="history-search-input"
          placeholder="Search consultations by symptom or topic..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </div>
  );
}
