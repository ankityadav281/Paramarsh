import React, { useState, useEffect } from 'react';
import { MessageSquare, Clock } from 'lucide-react';
import DoctorSearchHeader from '../DoctorSearchHeader/DoctorSearchHeader';
import DoctorDirectoryCard from '../DoctorDirectoryCard/DoctorDirectoryCard';
import './ConnectDoctorsPage.css';

const DEFAULT_SPECIALIZATIONS = [
  'All',
  'General Physician',
  'Dentist',
  'Cardiologist',
  'Dermatologist',
  'Pediatrician',
  'Neurologist',
  'Orthopedic'
];

export default function ConnectDoctorsPage({ currentUser, onStartChat }) {
  const isDoctor = currentUser?.role?.toLowerCase() === 'doctor';
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('All');
  const [doctorsList, setDoctorsList] = useState([]);
  const [patientRequests, setPatientRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);

    if (!isDoctor) {
      // Patient View: Fetch registered doctors from backend API & dynamic local store
      let fetchedDocs = [];

      try {
        const res = await fetch('http://localhost:5000/api/auth/doctors');
        if (res.ok) {
          const data = await res.json();
          if (data.doctors && Array.isArray(data.doctors)) {
            fetchedDocs = data.doctors;
          }
        }
      } catch {
        // Backend offline or unreachable
      }

      try {
        const saved = localStorage.getItem('paramarsh_registered_doctors');
        const localDocs = saved ? JSON.parse(saved) : [];
        
        localDocs.forEach((d) => {
          const matchIdx = fetchedDocs.findIndex(
            (existing) => (existing.email && d.email && existing.email.toLowerCase() === d.email.toLowerCase()) || 
                          (existing.id && existing.id === d.id) ||
                          (existing.name && d.name && existing.name.toLowerCase() === d.name.toLowerCase())
          );

          if (matchIdx !== -1) {
            fetchedDocs[matchIdx] = {
              ...fetchedDocs[matchIdx],
              ...d,
              avatar: d.avatar || fetchedDocs[matchIdx].avatar
            };
          } else {
            fetchedDocs.push(d);
          }
        });

        // Also check if current logged in user is a doctor and has an avatar
        if (currentUser?.role?.toLowerCase() === 'doctor') {
          const currentDocIdx = fetchedDocs.findIndex(
            (doc) => (currentUser.email && doc.email && doc.email.toLowerCase() === currentUser.email.toLowerCase()) ||
                     (currentUser.id && doc.id === currentUser.id) ||
                     (currentUser.name && doc.name && (doc.name.includes(currentUser.name) || currentUser.name.includes(doc.name)))
          );
          if (currentDocIdx !== -1) {
            fetchedDocs[currentDocIdx] = {
              ...fetchedDocs[currentDocIdx],
              avatar: currentUser.avatar || fetchedDocs[currentDocIdx].avatar,
              specialization: currentUser.specialization || fetchedDocs[currentDocIdx].specialization
            };
          }
        }
      } catch (e) {
        console.warn('Could not load local doctors:', e);
      }

      setDoctorsList([...fetchedDocs]);
    } else {
      // Doctor View: Load real patient inquiries and registered patients
      try {
        const saved = localStorage.getItem('paramarsh_patient_requests');
        let requests = saved ? JSON.parse(saved) : [];
        
        const savedPats = localStorage.getItem('paramarsh_registered_patients');
        const pats = savedPats ? JSON.parse(savedPats) : [];
        
        pats.forEach((p) => {
          if (!requests.some((r) => r.email === p.email || (r.name === p.name && p.name))) {
            requests.push(p);
          }
        });

        setPatientRequests(requests);
      } catch {
        setPatientRequests([]);
      }
    }

    setLoading(false);
  };

  useEffect(() => {
    loadData();

    // Re-check on focus / storage update
    window.addEventListener('focus', loadData);
    window.addEventListener('storage', loadData);
    return () => {
      window.removeEventListener('focus', loadData);
      window.removeEventListener('storage', loadData);
    };
  }, [isDoctor, currentUser]);

  // Extract unique specializations list dynamically from registered doctors
  const availableSpecializations = React.useMemo(() => {
    const specs = new Set(DEFAULT_SPECIALIZATIONS);
    doctorsList.forEach((d) => {
      if (d.specialization) specs.add(d.specialization);
    });
    return Array.from(specs);
  }, [doctorsList]);

  // Patient view filtering by Search + Specialization
  const filteredDoctors = doctorsList.filter((doc) => {
    const matchesSearch =
      doc.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.specialization?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSpecialization =
      selectedSpecialization === 'All' ||
      doc.specialization?.toLowerCase() === selectedSpecialization.toLowerCase();

    return matchesSearch && matchesSpecialization;
  });

  // Doctor view filtering
  const filteredPatients = patientRequests.filter(
    (pat) =>
      pat.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pat.symptom?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAcceptPatient = (patient) => {
    const chatTarget = {
      name: patient.name,
      status: 'Online',
      specialization: 'Patient'
    };
    if (onStartChat) onStartChat(chatTarget);
  };

  return (
    <div className="connect-container">
      {/* Role-Specific Header with Specialization Filter */}
      <DoctorSearchHeader
        title={isDoctor ? 'Patient Consultation Inquiries' : 'Connect with Doctors'}
        searchPlaceholder={isDoctor ? 'Search patient inquiries...' : 'Search doctor...'}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        specializations={!isDoctor ? availableSpecializations : []}
        selectedSpecialization={selectedSpecialization}
        onSelectSpecialization={setSelectedSpecialization}
      />

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3.5rem', color: '#94a3b8' }}>
          Loading...
        </div>
      ) : !isDoctor ? (
        /* PATIENT VIEW: Shows registered doctors with live star rating */
        filteredDoctors.length > 0 ? (
          <div className="doctors-grid">
            {filteredDoctors.map((doc) => (
              <DoctorDirectoryCard
                key={doc.id || doc.email}
                doctor={doc}
                onConnect={(selectedDoctor) => onStartChat && onStartChat(selectedDoctor)}
              />
            ))}
          </div>
        ) : (
          <div className="connect-empty-card">
            <h3 className="connect-empty-title">
              {searchTerm || selectedSpecialization !== 'All'
                ? `No doctors found matching filters`
                : 'No Doctors Registered Yet'}
            </h3>
            <p className="connect-empty-desc">
              {searchTerm || selectedSpecialization !== 'All'
                ? 'Try selecting "All" or searching with another keyword.'
                : 'When a doctor creates an account, they will automatically appear here.'}
            </p>
          </div>
        )
      ) : (
        /* DOCTOR VIEW: Shows incoming patient inquiries (zero predefined data) */
        filteredPatients.length > 0 ? (
          <div className="doctors-grid">
            {filteredPatients.map((pat) => (
              <div key={pat.id} className="doctor-card">
                <div className="doctor-card-top">
                  <div style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #e0e7ff, #c7d2fe)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#4338ca',
                    fontWeight: 700,
                    fontSize: '1.1rem'
                  }}>
                    {pat.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="doctor-card-name">{pat.name}</h3>
                    <p className="doctor-card-spec" style={{ color: '#64748b', fontWeight: 500 }}>
                      {pat.gender ? `${pat.gender}, ` : ''}{pat.age ? `${pat.age} yrs` : 'Patient'}
                    </p>
                    {pat.requestedAt && (
                      <span style={{ fontSize: '0.75rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <Clock size={12} /> {pat.requestedAt}
                      </span>
                    )}
                  </div>
                </div>

                {pat.symptom && (
                  <div style={{
                    background: '#f8fafc',
                    padding: '0.75rem',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    fontSize: '0.82rem',
                    color: '#334155'
                  }}>
                    <strong style={{ color: '#0f172a' }}>Concern:</strong> {pat.symptom}
                  </div>
                )}

                <button
                  type="button"
                  className="connect-action-btn"
                  onClick={() => handleAcceptPatient(pat)}
                  style={{ background: '#10b981' }}
                >
                  <MessageSquare size={16} /> Accept & Start Consultation
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="connect-empty-card">
            <h3 className="connect-empty-title">
              No Pending Patient Inquiries
            </h3>
            <p className="connect-empty-desc">
              When patients request a consultation, their inquiries will appear here in real-time.
            </p>
          </div>
        )
      )}
    </div>
  );
}
