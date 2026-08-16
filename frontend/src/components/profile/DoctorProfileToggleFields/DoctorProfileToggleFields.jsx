import React, { useState, useEffect } from 'react';
import './DoctorProfileToggleFields.css';

export const SPECIALIZATION_OPTIONS = [
  'General Physician',
  'Cardiologist',
  'Dermatologist',
  'Dentist',
  'Pediatrician',
  'Neurologist',
  'Orthopedic Specialist',
  'Gynecologist & Obstetrician',
  'Psychiatrist',
  'ENT Specialist',
  'Ophthalmologist',
  'Gastroenterologist',
  'Pulmonologist',
  'Endocrinologist',
  'Oncologist',
  'Urologist',
  'Other'
];

export default function DoctorProfileToggleFields({
  isDoctor,
  specialization,
  onSpecializationChange,
  isAvailable,
  onToggleAvailability
}) {
  if (!isDoctor) return null;

  const isPredefined = SPECIALIZATION_OPTIONS.includes(specialization);
  const [selectedOption, setSelectedOption] = useState(() => {
    if (!specialization) return 'General Physician';
    return isPredefined ? specialization : 'Other';
  });
  const [customSpec, setCustomSpec] = useState(() => {
    return isPredefined ? '' : (specialization || '');
  });

  useEffect(() => {
    if (specialization) {
      if (SPECIALIZATION_OPTIONS.includes(specialization)) {
        setSelectedOption(specialization);
      } else {
        setSelectedOption('Other');
        setCustomSpec(specialization);
      }
    }
  }, [specialization]);

  const handleSelectChange = (e) => {
    const val = e.target.value;
    setSelectedOption(val);
    if (val === 'Other') {
      onSpecializationChange(customSpec.trim() || 'Specialist');
    } else {
      onSpecializationChange(val);
    }
  };

  const handleCustomChange = (e) => {
    const val = e.target.value;
    setCustomSpec(val);
    onSpecializationChange(val);
  };

  return (
    <div className="doctor-profile-expand">
      <div className="profile-field-group">
        <label className="profile-label">Specialization</label>
        <div className="select-dropdown-wrapper">
          <select
            className="profile-select-input"
            value={selectedOption}
            onChange={handleSelectChange}
            required
          >
            {SPECIALIZATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {selectedOption === 'Other' && (
          <input
            type="text"
            className="profile-input custom-spec-input"
            value={customSpec}
            onChange={handleCustomChange}
            placeholder="Specify your medical specialty..."
            required
          />
        )}
      </div>

      <div className="profile-toggle-row">
        <span className="profile-toggle-label">Available for Consultations</span>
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
