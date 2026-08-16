import React, { useState, useRef, useEffect } from 'react';
import ConversationsSidebar from '../ConversationsSidebar/ConversationsSidebar';
import ChatConversationHeader from '../ChatConversationHeader/ChatConversationHeader';
import ChatMessageBubble from '../ChatMessageBubble/ChatMessageBubble';
import ChatMessageInputBar from '../ChatMessageInputBar/ChatMessageInputBar';
import './DoctorChatsPage.css';

export default function DoctorChatsPage({ currentUser, activeDoctorTarget }) {
  const isDoctor = currentUser?.role?.toLowerCase() === 'doctor';
  const currentUserName = currentUser?.name || (isDoctor ? 'Doctor' : 'Patient');
  const currentUserEmail = currentUser?.email?.toLowerCase().trim() || '';

  // Load all live consultation threads
  const loadThreads = () => {
    try {
      const saved = localStorage.getItem('paramarsh_live_consultations');
      const allThreads = saved ? JSON.parse(saved) : [];

      // Filter threads relevant to this user
      return allThreads.filter((t) => {
        if (isDoctor) {
          return (
            (t.doctorEmail && t.doctorEmail.toLowerCase() === currentUserEmail) ||
            (t.doctorName && t.doctorName.toLowerCase().includes(currentUserName.toLowerCase())) ||
            t.participants?.includes(currentUserName)
          );
        } else {
          return (
            (t.patientEmail && t.patientEmail.toLowerCase() === currentUserEmail) ||
            (t.patientName && t.patientName.toLowerCase().includes(currentUserName.toLowerCase())) ||
            t.participants?.includes(currentUserName)
          );
        }
      });
    } catch {
      return [];
    }
  };

  const [threads, setThreads] = useState(loadThreads);
  const [activeThreadId, setActiveThreadId] = useState(null);
  const [inputText, setInputText] = useState('');
  const chatBottomRef = useRef(null);

  // Real-time synchronization across tabs/windows using BroadcastChannel & storage events
  useEffect(() => {
    let bc;
    try {
      bc = new BroadcastChannel('paramarsh_live_chat_channel');
      bc.onmessage = (event) => {
        if (event.data?.type === 'CHAT_UPDATED') {
          setThreads(loadThreads());
        }
      };
    } catch (e) {
      console.warn('BroadcastChannel not supported:', e);
    }

    const handleStorageChange = (e) => {
      if (e.key === 'paramarsh_live_consultations') {
        setThreads(loadThreads());
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      if (bc) bc.close();
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [currentUserEmail, currentUserName, isDoctor]);

  // Handle incoming target from Connect tab
  useEffect(() => {
    if (activeDoctorTarget && activeDoctorTarget.name) {
      const partnerName = activeDoctorTarget.name;
      const partnerEmail = activeDoctorTarget.email || '';

      try {
        const saved = localStorage.getItem('paramarsh_live_consultations');
        let allThreads = saved ? JSON.parse(saved) : [];

        let existing = allThreads.find((t) => {
          if (isDoctor) {
            return t.patientName?.toLowerCase() === partnerName.toLowerCase();
          } else {
            return t.doctorName?.toLowerCase() === partnerName.toLowerCase();
          }
        });

        if (!existing) {
          const newThreadId = `thread_${Date.now()}`;
          existing = {
            id: newThreadId,
            doctorName: isDoctor ? currentUserName : partnerName,
            doctorEmail: isDoctor ? currentUserEmail : partnerEmail,
            patientName: isDoctor ? partnerName : currentUserName,
            patientEmail: isDoctor ? partnerEmail : currentUserEmail,
            participants: [currentUserName, partnerName],
            status: 'Online',
            lastMessage: 'Consultation initiated',
            messages: []
          };
          allThreads.unshift(existing);
          localStorage.setItem('paramarsh_live_consultations', JSON.stringify(allThreads));

          // Broadcast thread creation
          try {
            const bc = new BroadcastChannel('paramarsh_live_chat_channel');
            bc.postMessage({ type: 'CHAT_UPDATED' });
            bc.close();
          } catch {}
        }

        setThreads(loadThreads());
        setActiveThreadId(existing.id);
      } catch (e) {
        console.warn('Error initiating chat thread:', e);
      }
    }
  }, [activeDoctorTarget, currentUserName, currentUserEmail, isDoctor]);

  // Set default active thread
  useEffect(() => {
    if (threads.length > 0 && (!activeThreadId || !threads.some((t) => t.id === activeThreadId))) {
      setActiveThreadId(threads[0].id);
    }
  }, [threads, activeThreadId]);

  const activeThread = threads.find((t) => t.id === activeThreadId);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages]);

  // Transform threads for sidebar display
  const sidebarConversations = threads.map((t) => {
    const displayName = isDoctor ? t.patientName : t.doctorName;
    const lastMsg = t.messages && t.messages.length > 0
      ? t.messages[t.messages.length - 1].text
      : (t.lastMessage || 'No messages yet');

    return {
      id: t.id,
      name: displayName || 'User',
      preview: lastMsg,
      status: t.status || 'Available',
      avatar: t.avatar || t.partnerAvatar || null
    };
  });

  const partnerDisplayName = activeThread
    ? (isDoctor ? activeThread.patientName : activeThread.doctorName)
    : '';

  const handleSendMessage = () => {
    if (!inputText.trim() || !activeThreadId) return;

    const messageText = inputText.trim();
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newMsg = {
      id: Date.now(),
      senderRole: isDoctor ? 'doctor' : 'patient',
      senderName: currentUserName,
      text: messageText,
      time: timeString
    };

    try {
      const saved = localStorage.getItem('paramarsh_live_consultations');
      let allThreads = saved ? JSON.parse(saved) : [];

      allThreads = allThreads.map((t) => {
        if (t.id === activeThreadId) {
          return {
            ...t,
            lastMessage: messageText,
            messages: [...(t.messages || []), newMsg]
          };
        }
        return t;
      });

      localStorage.setItem('paramarsh_live_consultations', JSON.stringify(allThreads));
      setThreads(loadThreads());
      setInputText('');

      // Broadcast live update to all tabs/windows
      try {
        const bc = new BroadcastChannel('paramarsh_live_chat_channel');
        bc.postMessage({ type: 'CHAT_UPDATED', threadId: activeThreadId });
        bc.close();
      } catch {}
    } catch (e) {
      console.error('Error sending message:', e);
    }
  };

  return (
    <div className="chats-page-container">
      {threads.length > 0 && activeThread ? (
        <div className="chats-main-card">
          <ConversationsSidebar
            conversations={sidebarConversations}
            activeId={activeThreadId}
            onSelectConversation={setActiveThreadId}
          />

          <section className="chat-window">
            <ChatConversationHeader
              name={partnerDisplayName}
              status={activeThread.status || 'Online'}
              avatarUrl={activeThread.avatar || activeThread.partnerAvatar}
            />

            <div className="chat-body">
              {activeThread.messages && activeThread.messages.length > 0 ? (
                activeThread.messages.map((msg) => (
                  <ChatMessageBubble
                    key={msg.id}
                    message={msg}
                    currentUser={currentUser}
                  />
                ))
              ) : (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  color: '#94a3b8',
                  fontSize: '0.92rem'
                }}>
                  No messages yet. Send a message to start the consultation.
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            <ChatMessageInputBar
              inputText={inputText}
              onInputChange={setInputText}
              onSend={handleSendMessage}
            />
          </section>
        </div>
      ) : (
        <div style={{
          width: '100%',
          minHeight: '420px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(16px)',
          borderRadius: '28px',
          border: '1px solid rgba(255, 255, 255, 0.85)',
          boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.05)',
          padding: '3rem 1.5rem',
          textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>
            No Active Consultations
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#64748b', maxWidth: '440px' }}>
            {isDoctor
              ? 'Go to the Connect tab to accept pending patient consultation requests.'
              : 'Go to the Connect tab to connect with verified doctors and start a live consultation.'}
          </p>
        </div>
      )}
    </div>
  );
}
