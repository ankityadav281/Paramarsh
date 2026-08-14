import React, { useState, useEffect } from 'react';
import NavigationBar from './components/common/NavigationBar/NavigationBar';
import HealthAssistantPage from './components/assistant/HealthAssistantPage/HealthAssistantPage';
import DoctorChatsPage from './components/chats/DoctorChatsPage/DoctorChatsPage';
import ConnectDoctorsPage from './components/connect/ConnectDoctorsPage/ConnectDoctorsPage';
import ConsultationHistoryPage from './components/history/ConsultationHistoryPage/ConsultationHistoryPage';
import UserProfilePage from './components/profile/UserProfilePage/UserProfilePage';
import AuthenticationPage from './components/authentication/AuthenticationPage/AuthenticationPage';

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('paramarsh_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // If user is logged in, show dashboard ('app'), otherwise show auth ('auth')
  const [viewMode, setViewMode] = useState(() => {
    const saved = localStorage.getItem('paramarsh_user');
    return saved ? 'app' : 'auth';
  });

  const [activeTab, setActiveTab] = useState('assistant');
  const [selectedChatTarget, setSelectedChatTarget] = useState(null);
  const [selectedHistorySession, setSelectedHistorySession] = useState(null);

  // Clean legacy mock items on startup
  useEffect(() => {
    try {
      const savedReqs = localStorage.getItem('paramarsh_patient_requests');
      if (savedReqs) {
        const reqs = JSON.parse(savedReqs).filter(
          (r) => !r.name?.toLowerCase().includes('rahul') && !r.name?.toLowerCase().includes('meera')
        );
        localStorage.setItem('paramarsh_patient_requests', JSON.stringify(reqs));
      }
    } catch (e) {
      console.warn('Storage cleanup error:', e);
    }
  }, []);

  // Callback when account is created or user logs in -> Redirect directly to Dashboard
  const handleAuthSuccess = (userObj) => {
    setCurrentUser(userObj);
    setViewMode('app');
    setActiveTab('assistant');
  };

  const handleLogout = () => {
    localStorage.removeItem('paramarsh_user');
    setCurrentUser(null);
    setSelectedChatTarget(null);
    setSelectedHistorySession(null);
    setViewMode('auth');
  };

  const handleUpdateUser = (updated) => {
    setCurrentUser(updated);
  };

  const handleStartChatWith = (target) => {
    setSelectedChatTarget(target);
    setActiveTab('chats');
  };

  const handleSelectHistorySession = (session) => {
    setSelectedHistorySession(session);
    setActiveTab('assistant');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {viewMode === 'auth' ? (
        <AuthenticationPage initialMode="login" onAuthSuccess={handleAuthSuccess} />
      ) : (
        <>
          <NavigationBar 
            activeTab={activeTab} 
            onTabChange={setActiveTab} 
            currentUser={currentUser}
            onLogout={handleLogout}
          />

          <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {activeTab === 'assistant' && (
              <HealthAssistantPage
                currentUser={currentUser}
                initialSession={selectedHistorySession}
                onNavigateTab={setActiveTab}
              />
            )}
            {activeTab === 'chats' && (
              <DoctorChatsPage
                currentUser={currentUser}
                activeDoctorTarget={selectedChatTarget}
              />
            )}
            {activeTab === 'connect' && (
              <ConnectDoctorsPage
                currentUser={currentUser}
                onStartChat={handleStartChatWith}
              />
            )}
            {activeTab === 'history' && (
              <ConsultationHistoryPage
                currentUser={currentUser}
                onSelectConversation={handleSelectHistorySession}
              />
            )}
            {activeTab === 'profile' && (
              <UserProfilePage
                currentUser={currentUser}
                onUpdateUser={handleUpdateUser}
              />
            )}
          </main>
        </>
      )}
    </div>
  );
}

export default App;
