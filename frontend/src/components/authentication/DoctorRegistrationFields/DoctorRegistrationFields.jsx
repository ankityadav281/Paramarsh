import React from 'react';
import { Stethoscope, Building2 } from 'lucide-react';
import './DoctorRegistrationFields.css';

const SPECIALIZATIONS = [
  'General Physician',
  'Dentist',
  'Cardiologist',
  'Dermatologist',
  'Pediatrician',
  'Neurologist',
  'Orthopedic Surgeon',
  'Gynecologist',
  'Psychiatrist',
  'ENT Specialist',
  'Ophthalmologist',
  'Other'
];

export default function DoctorRegistrationFields({
  isDoctor,
  specialization,
  customSpecialization,
  licenseNumber,
  onChange
}) {
  return (
    <>
      <label className={`doctor-toggle-box ${isDoctor ? 'active' : ''}`}>
        <div className="doctor-toggle-left">
          <Stethoscope size={18} color={isDoctor ? '#4f46e5' : '#64748b'} />
          <span>Register as Doctor</span>
        </div>
        <input
          type="checkbox"
          name="isDoctor"
          checked={isDoctor}
          onChange={onChange}
          className="doctor-checkbox"
        />
      </label>

      {isDoctor && (
        <div className="doctor-fields-expand">
          <div className="field-group">
            <label className="field-label">Specialization</label>
            <div className="input-container">
              <Building2 size={18} className="input-icon" />
              <select
                name="specialization"
                value={specialization}
                onChange={onChange}
                className="custom-spec-select"
              >
                {SPECIALIZATIONS.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {specialization === 'Other' && (
            <div className="field-group">
              <input
                type="text"
                name="customSpecialization"
                placeholder="Enter your specialization"
                value={customSpecialization}
                onChange={onChange}
                className="auth-input"
                style={{ paddingLeft: '1rem' }}
                required
              />
            </div>
          )}

          <div className="field-group">
            <label className="field-label">Medical Registration No. (Optional)</label>
            <input
              type="text"
              name="licenseNumber"
              placeholder="e.g. MCI-2023-89472"
              value={licenseNumber}
              onChange={onChange}
              className="auth-input"
              style={{ paddingLeft: '1rem' }}
            />
          </div>
        </div>
      )}
    </>
  );
}
