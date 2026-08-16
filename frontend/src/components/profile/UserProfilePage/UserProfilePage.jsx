import React, { useState, useEffect } from 'react';
import ProfileAvatarSection from '../ProfileAvatarSection/ProfileAvatarSection';
import DoctorProfileToggleFields from '../DoctorProfileToggleFields/DoctorProfileToggleFields';
import './UserProfilePage.css';

export default function UserProfilePage({ currentUser, onUpdateUser }) {
  const isDoctor = currentUser?.role?.toLowerCase() === 'doctor';
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [avatar, setAvatar] = useState(currentUser?.avatar || null);
  const [specialization, setSpecialization] = useState(currentUser?.specialization || '');
  const [isAvailable, setIsAvailable] = useState(
    currentUser?.isAvailable !== undefined ? currentUser.isAvailable : true
  );
  const [savedMessage, setSavedMessage] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || '');
      setEmail(currentUser.email || '');
      setAvatar(currentUser.avatar || null);
      setSpecialization(currentUser.specialization || '');
      if (currentUser.isAvailable !== undefined) {
        setIsAvailable(currentUser.isAvailable);
      }
    }
  }, [currentUser]);

  const handleSave = async (e) => {
    e.preventDefault();
    const prevEmail = currentUser?.email?.toLowerCase().trim();
    const newEmail = email.toLowerCase().trim();

    const updated = {
      ...currentUser,
      name: name.trim(),
      email: newEmail,
      avatar: avatar,
      role: currentUser?.role || (isDoctor ? 'doctor' : 'patient'), // Role is permanent
      specialization: isDoctor ? specialization : null,
      isAvailable: isDoctor ? isAvailable : false,
      status: isAvailable ? 'Available' : 'Unavailable'
    };

    // 1. Update current user session
    localStorage.setItem('paramarsh_user', JSON.stringify(updated));

    // 2. Persist to Global Doctor Registry if doctor
    if (isDoctor) {
      try {
        const savedDocs = localStorage.getItem('paramarsh_registered_doctors');
        let docList = savedDocs ? JSON.parse(savedDocs) : [];
        const docName = updated.name.startsWith('Dr.') ? updated.name : `Dr. ${updated.name}`;

        let found = false;
        docList = docList.map((d) => {
          if (
            (prevEmail && d.email?.toLowerCase() === prevEmail) ||
            (d.id && d.id === currentUser?.id)
          ) {
            found = true;
            return {
              ...d,
              name: docName,
              email: newEmail,
              avatar: updated.avatar || d.avatar,
              specialization: updated.specialization || 'General Physician',
              status: isAvailable ? 'Available' : 'Unavailable'
            };
          }
          return d;
        });

        if (!found) {
          docList.push({
            id: currentUser?.id || Date.now(),
            name: docName,
            email: newEmail,
            avatar: updated.avatar || null,
            specialization: updated.specialization || 'General Physician',
            status: isAvailable ? 'Available' : 'Unavailable',
            fee: '₹499',
            hospital: 'Paramarsh Telehealth'
          });
        }

        localStorage.setItem('paramarsh_registered_doctors', JSON.stringify(docList));
      } catch (err) {
        console.warn('Could not update doctor registry:', err);
      }
    } else {
      // 3. Persist to Global Patient Registry if patient
      try {
        const savedPats = localStorage.getItem('paramarsh_registered_patients');
        let patList = savedPats ? JSON.parse(savedPats) : [];

        let found = false;
        patList = patList.map((p) => {
          if (
            (prevEmail && p.email?.toLowerCase() === prevEmail) ||
            (p.id && p.id === currentUser?.id)
          ) {
            found = true;
            return {
              ...p,
              name: updated.name,
              email: newEmail,
              avatar: updated.avatar || p.avatar
            };
          }
          return p;
        });

        if (!found) {
          patList.push({
            id: currentUser?.id || Date.now(),
            name: updated.name,
            email: newEmail,
            avatar: updated.avatar || null,
            age: 28,
            gender: 'Patient',
            symptom: 'Consultation request'
          });
        }

        localStorage.setItem('paramarsh_registered_patients', JSON.stringify(patList));

        // Also update patient requests
        const savedReqs = localStorage.getItem('paramarsh_patient_requests');
        if (savedReqs) {
          let reqList = JSON.parse(savedReqs).map((r) => {
            if (prevEmail && r.email?.toLowerCase() === prevEmail) {
              return { ...r, name: updated.name, email: newEmail };
            }
            return r;
          });
          localStorage.setItem('paramarsh_patient_requests', JSON.stringify(reqList));
        }
      } catch (err) {
        console.warn('Could not update patient registry:', err);
      }
    }

    // Try backend sync if available
    try {
      await fetch('http://localhost:5000/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
    } catch {}

    if (onUpdateUser) onUpdateUser(updated);

    // Trigger local storage event so all components immediately update their views
    window.dispatchEvent(new Event('storage'));

    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 2500);
  };

  return (
    <div className="profile-page-wrapper">
      <div className="profile-card">
        <ProfileAvatarSection 
          currentAvatar={avatar} 
          onAvatarChange={(newAvatar) => setAvatar(newAvatar)} 
        />

        <form className="profile-form" onSubmit={handleSave}>
          <div className="profile-field-group">
            <label className="profile-label">Name</label>
            <input
              type="text"
              className="profile-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              required
            />
          </div>

          <div className="profile-field-group">
            <label className="profile-label">Email</label>
            <input
              type="email"
              className="profile-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
            />
          </div>

          <DoctorProfileToggleFields
            isDoctor={isDoctor}
            specialization={specialization}
            onSpecializationChange={setSpecialization}
            isAvailable={isAvailable}
            onToggleAvailability={setIsAvailable}
          />

          <button type="submit" className="profile-save-btn">
            {savedMessage ? '✓ Changes Saved!' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
