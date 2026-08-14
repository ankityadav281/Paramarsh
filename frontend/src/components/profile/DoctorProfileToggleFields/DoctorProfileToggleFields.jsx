import React from 'react';
import './DoctorProfileToggleFields.css';

export default function DoctorProfileToggleFields({
  isDoctor,
  specialization,
  onSpecializationChange,
  isAvailable,
  onToggleAvailability
}) {
  if (!isDoctor) return null;

  return (
    <div className="doctor-profile-expand">
      <div className="profile-field-group">
        <label className="profile-label">Specialization</label>
        <input
          type="text"
          className="profile-input"
          value={specialization}
          onChange={(e) => onSpecializationChange(e.target.value)}
          placeholder="e.g. Dentist"
          required
        />
      </div>

      <div className="profile-toggle-row">
        <span className="profile-toggle-label">Available</span>
        <label className="switch-control" title="Toggle your consultation availability">
          <input
            type="checkbox"
            checked={isAvailable}
            onChange={(e) => onToggleAvailability(e.target.checked)}
          />
          <span className="switch-slider" />
        </label>
      </div>
    </div>
  );
}
