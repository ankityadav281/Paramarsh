import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import NavigationBar from './components/common/NavigationBar/NavigationBar';
import HomePage from './components/home/HomePage/HomePage';
import AboutPage from './components/about/AboutPage/AboutPage';
import HealthAssistantPage from './components/assistant/HealthAssistantPage/HealthAssistantPage';
import DoctorChatsPage from './components/chats/DoctorChatsPage/DoctorChatsPage';
import ConnectDoctorsPage from './components/connect/ConnectDoctorsPage/ConnectDoctorsPage';
import ConsultationHistoryPage from './components/history/ConsultationHistoryPage/ConsultationHistoryPage';
import UserProfilePage from './components/profile/UserProfilePage/UserProfilePage';
import AuthenticationPage from './components/authentication/AuthenticationPage/AuthenticationPage';

// Scroll to top automatically whenever the route changes
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

// Protected Route Wrapper
function ProtectedLayout({ currentUser, onLogout, children }) {
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <NavigationBar 
        currentUser={currentUser}
        onLogout={onLogout}
      />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {children}
      </main>
    </div>
  );
}

function App() {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('paramarsh_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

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

  // Callback when account is created or user logs in -> Redirect directly to Assistant
  const handleAuthSuccess = (userObj) => {
    setCurrentUser(userObj);
    navigate('/assistant', { replace: true });
  };

  const handleLogout = () => {
    localStorage.removeItem('paramarsh_user');
    setCurrentUser(null);
    setSelectedChatTarget(null);
    setSelectedHistorySession(null);
    navigate('/login', { replace: true });
  };

  const handleUpdateUser = (updated) => {
    setCurrentUser(updated);
  };

  const handleStartChatWith = (target) => {
    setSelectedChatTarget(target);
    navigate('/chats');
  };

  const handleSelectHistorySession = (session) => {
    setSelectedHistorySession(session);
    navigate('/assistant');
  };

  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public Landing & Informational Pages */}
        <Route 
          path="/" 
          element={<HomePage currentUser={currentUser} />} 
        />
      <Route 
        path="/about" 
        element={<AboutPage currentUser={currentUser} />} 
      />

      {/* Auth Routes */}
      <Route 
        path="/login" 
        element={
          currentUser ? (
            <Navigate to="/assistant" replace />
          ) : (
            <AuthenticationPage initialMode="login" onAuthSuccess={handleAuthSuccess} />
          )
        } 
      />
      <Route 
        path="/signup" 
        element={
          currentUser ? (
            <Navigate to="/assistant" replace />
          ) : (
            <AuthenticationPage initialMode="signup" onAuthSuccess={handleAuthSuccess} />
          )
        } 
      />
      <Route 
        path="/register" 
        element={<Navigate to="/signup" replace />} 
      />

      {/* Protected Main Application Routes with Proper URL Paths */}
      <Route 
        path="/assistant" 
        element={
          <ProtectedLayout currentUser={currentUser} onLogout={handleLogout}>
            <HealthAssistantPage
              currentUser={currentUser}
              initialSession={selectedHistorySession}
              onNavigateTab={(tab) => navigate(`/${tab}`)}
            />
          </ProtectedLayout>
        } 
      />

      <Route 
        path="/chats" 
        element={
          <ProtectedLayout currentUser={currentUser} onLogout={handleLogout}>
            <DoctorChatsPage
              currentUser={currentUser}
              activeDoctorTarget={selectedChatTarget}
            />
          </ProtectedLayout>
        } 
      />

      <Route 
        path="/connect" 
        element={
          <ProtectedLayout currentUser={currentUser} onLogout={handleLogout}>
            <ConnectDoctorsPage
              currentUser={currentUser}
              onStartChat={handleStartChatWith}
            />
          </ProtectedLayout>
        } 
      />

      <Route 
        path="/history" 
        element={
          <ProtectedLayout currentUser={currentUser} onLogout={handleLogout}>
            <ConsultationHistoryPage
              currentUser={currentUser}
              onSelectConversation={handleSelectHistorySession}
            />
          </ProtectedLayout>
        } 
      />

      <Route 
        path="/profile" 
        element={
          <ProtectedLayout currentUser={currentUser} onLogout={handleLogout}>
            <UserProfilePage
              currentUser={currentUser}
              onUpdateUser={handleUpdateUser}
            />
          </ProtectedLayout>
        } 
      />

      {/* Fallback 404 Route */}
      <Route 
        path="*" 
        element={<Navigate to="/" replace />} 
      />
    </Routes>
  </>
  );
}

export default App;

