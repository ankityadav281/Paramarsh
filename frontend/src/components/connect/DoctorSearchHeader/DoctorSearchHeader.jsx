import React from 'react';
import { Search } from 'lucide-react';
import './DoctorSearchHeader.css';

export default function DoctorSearchHeader({
  searchTerm,
  onSearchChange,
  title = 'Connect with Doctors',
  searchPlaceholder = 'Search doctor or specialty...',
  specializations = [],
  selectedSpecialization = 'All',
  onSelectSpecialization
}) {
  return (
    <div className="connect-header-container">
      <div className="connect-header-row">
        <div>
          <h1 className="connect-page-title">{title}</h1>
          <p className="connect-page-subtitle">Consult verified specialists for clinical diagnosis and prescriptions</p>
        </div>
        <div className="connect-search-box">
          <Search size={16} className="connect-search-icon" />
          <input
            type="text"
            className="connect-search-input"
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      {specializations && specializations.length > 0 && onSelectSpecialization && (
        <div className="specialization-filter-bar" role="tablist">
          {specializations.map((spec) => {
            const isActive = selectedSpecialization === spec;
            return (
              <button
                key={spec}
                type="button"
                className={`spec-filter-pill ${isActive ? 'active' : ''}`}
                onClick={() => onSelectSpecialization(spec)}
              >
                {spec}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
