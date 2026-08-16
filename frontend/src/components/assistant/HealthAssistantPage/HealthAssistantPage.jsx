import React, { useState, useRef, useEffect } from 'react';
import AssistantMessageBubble from '../AssistantMessageBubble/AssistantMessageBubble';
import AssistantSuggestedPrompts from '../AssistantSuggestedPrompts/AssistantSuggestedPrompts';
import AssistantTypingIndicator from '../AssistantTypingIndicator/AssistantTypingIndicator';
import AssistantInputBar from '../AssistantInputBar/AssistantInputBar';
import FloatingActionButton from '../../common/FloatingActionButton/FloatingActionButton';
import './HealthAssistantPage.css';

export default function HealthAssistantPage({ currentUser, initialSession, onNavigateTab }) {
  const userEmail = currentUser?.email?.toLowerCase().trim() || 'guest';
  const storageKey = `paramarsh_chat_history_${userEmail}`;

  const [sessionId, setSessionId] = useState(() => initialSession?.id || Date.now());
  const [messages, setMessages] = useState(() => {
    if (initialSession?.messages && initialSession.messages.length > 0) {
      return initialSession.messages;
    }
    return [
      {
        id: 1,
        sender: 'bot',
        text: "Hi 🤞 I'm Paramarsh — Your Intelligent Health Consultation Assistant. Ask me anything about your health or symptoms.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (initialSession?.id) {
      setSessionId(initialSession.id);
      if (initialSession.messages) {
        setMessages(initialSession.messages);
      }
    }
  }, [initialSession]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const syncToHistory = (lastQuery, allMsgs) => {
    try {
      const saved = localStorage.getItem(storageKey);
      let history = saved ? JSON.parse(saved) : [];
      const existingIdx = history.findIndex((h) => h.id === sessionId);

      const title = lastQuery.length > 30 ? lastQuery.substring(0, 30) + '...' : lastQuery;
      const preview = allMsgs[allMsgs.length - 1]?.text || 'No messages';

      const entry = {
        id: sessionId,
        title: title || 'Health Consultation',
        preview: preview.length > 60 ? preview.substring(0, 60) + '...' : preview,
        time: new Date().toLocaleString(),
        messages: allMsgs,
        userEmail: userEmail
      };

      if (existingIdx >= 0) {
        history[existingIdx] = entry;
      } else {
        history.unshift(entry);
      }

      localStorage.setItem(storageKey, JSON.stringify(history));
    } catch (e) {
      console.warn('Could not save history:', e);
    }
  };

  const handleSend = (textToSend) => {
    const query = textToSend || inputValue;
    if (!query.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query.trim(),
      time: getCurrentTime()
    };

    const updatedWithUser = [...messages, userMsg];
    setMessages(updatedWithUser);
    setInputValue('');
    setIsTyping(true);

    setTimeout(async () => {
      let botResponseText;

      try {
        const response = await fetch('http://localhost:5000/api/assistant/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: updatedWithUser })
        });
        const data = await response.json();
        if (!response.ok || !data.success) {
          throw new Error(data.message || 'The AI service could not respond.');
        }
        botResponseText = data.reply;
      } catch (error) {
        console.warn('AI assistant request failed:', error);
        botResponseText = 'I could not reach the AI assistant right now. Please check that the backend is running and the AI key is configured, then try again.';
      }

      const lower = query.toLowerCase();

      if (!botResponseText && (lower.includes('fever') || lower.includes('headache') || lower.includes('pain'))) {
        botResponseText = "For mild fever and headache, stay well-hydrated, rest in a cool room, and monitor your temperature. If fever exceeds 102°F (38.9°C), persists beyond 3 days, or is accompanied by a stiff neck, consult a physician promptly.";
      } else if (!botResponseText && (lower.includes('diet') || lower.includes('food') || lower.includes('nutrition') || lower.includes('acidity'))) {
        botResponseText = "A balanced diet rich in leafy greens, whole grains, and lean proteins helps reduce acidity and digestive inflammation. Avoid spicy or fried meals late at night, and drink 2.5–3 liters of water daily.";
      } else if (!botResponseText && (lower.includes('doctor') || lower.includes('consult') || lower.includes('appointment'))) {
        botResponseText = "You can consult verified specialists directly from the 'Connect' tab. Would you like me to guide you to our General Physicians or Dentists?";
      } else if (!botResponseText && (lower.includes('medicine') || lower.includes('tablet') || lower.includes('antibiotic') || lower.includes('paracetamol'))) {
        botResponseText = "Paracetamol (Acetaminophen) is commonly taken for mild to moderate pain and fever. Standard adult dosage is 500mg to 650mg every 4 to 6 hours as needed, not exceeding 3000mg–4000mg per day. Avoid taking it with other paracetamol-containing products or alcohol.";
      } else if (!botResponseText) {
        botResponseText = `Thank you for sharing your concern regarding "${query.trim()}". As your Paramarsh health assistant, I recommend monitoring your symptoms closely, staying hydrated, and booking a consultation with one of our certified doctors if symptoms persist.`;
      }

      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: botResponseText,
        time: getCurrentTime()
      };

      const finalMsgs = [...updatedWithUser, botMsg];
      setMessages(finalMsgs);
      setIsTyping(false);
      syncToHistory(query.trim(), finalMsgs);
    }, 1000);
  };

  const clearChat = () => {
    const newId = Date.now();
    setSessionId(newId);
    setMessages([
      {
        id: newId,
        sender: 'bot',
        text: "Hi 🤞 I'm Paramarsh — Your Intelligent Health Consultation Assistant. Ask me anything about your health or symptoms.",
        time: getCurrentTime()
      }
    ]);
  };

  return (
    <div className="assistant-container">
      <section className="assistant-card">
        <div className="chat-messages-stream">
          {messages.map((msg) => (
            <AssistantMessageBubble key={msg.id} message={msg} />
          ))}
          {isTyping && <AssistantTypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        {messages.length <= 1 && (
          <AssistantSuggestedPrompts onSelectPrompt={handleSend} />
        )}
      </section>

      <AssistantInputBar
        inputValue={inputValue}
        onInputChange={setInputValue}
        onSend={handleSend}
        isTyping={isTyping}
      />

      <FloatingActionButton
        onBookDoctor={() => onNavigateTab && onNavigateTab('connect')}
        onSymptomChecker={() => handleSend("Please analyze my symptoms step by step")}
        onClearChat={clearChat}
      />
    </div>
  );
}
