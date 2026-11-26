import React, { useState, useRef, useEffect } from 'react';
import AssistantMessageBubble from '../AssistantMessageBubble/AssistantMessageBubble';
import AssistantSuggestedPrompts from '../AssistantSuggestedPrompts/AssistantSuggestedPrompts';
import AssistantTypingIndicator from '../AssistantTypingIndicator/AssistantTypingIndicator';
import AssistantInputBar from '../AssistantInputBar/AssistantInputBar';
import FloatingActionButton from '../../common/FloatingActionButton/FloatingActionButton';
import { apiUrl } from '../../../utils/api';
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

    const generateLocalHealthGuidance = (text) => {
      const lower = (text || '').toLowerCase();

      if (lower.includes('fever') || lower.includes('temperature') || lower.includes('headache') || lower.includes('migraine')) {
        return `Here is helpful guidance for fever and headache:

• **Immediate Relief:** Rest in a quiet, dark, and well-ventilated room. Apply a cool, damp cloth to your forehead.
• **Hydration:** Drink plenty of fluids (water, ORS, herbal teas, clear broths) to prevent dehydration.
• **Over-the-Counter Care:** Paracetamol (Acetaminophen) can help reduce fever and headache when taken according to package directions (e.g., 500mg every 4–6 hours, max 3000mg/day).
• **Red Flags:** Seek emergency medical care if fever exceeds 103°F (39.4°C), lasts more than 3 days, or is accompanied by a stiff neck, confusion, shortness of breath, or sudden severe headache.

Would you like help connecting with a General Physician on Paramarsh?`;
      }

      if (lower.includes('cold') || lower.includes('cough') || lower.includes('sore throat') || lower.includes('flu') || lower.includes('congestion')) {
        return `For cold, cough, and throat irritation:

• **Throat Care:** Warm salt-water gargles (1/2 tsp salt in warm water) 3–4 times daily can significantly soothe throat inflammation.
• **Steam Inhalation:** Inhaling steam with a few drops of eucalyptus or plain water helps clear nasal congestion and mucus.
• **Fluids & Honey:** Drink warm honey-lemon water (for adults and children over 1 year) to ease cough reflexes and soothe airways.
• **When to Consult:** If your cough persists for more than 2 weeks, produces blood, or is accompanied by wheezing and high fever, please consult an ENT or General Physician.`;
      }

      if (lower.includes('stomach') || lower.includes('acidity') || lower.includes('acid') || lower.includes('gerd') || lower.includes('gas') || lower.includes('nausea') || lower.includes('vomit') || lower.includes('diarrhea') || lower.includes('gut')) {
        return `For digestive discomfort, acidity, and gut health:

• **Acidity & Heartburn:** Drink cold milk, coconut water, or chew on fennel seeds. Avoid spicy, oily, deep-fried foods and caffeinated or carbonated beverages.
• **Meal Timing:** Eat smaller, more frequent meals, and avoid lying down for at least 2 hours after eating.
• **For Loose Motion / Nausea:** Stay hydrated with Oral Rehydration Solution (ORS), coconut water, and a bland BRAT diet (Bananas, Rice, Applesauce, Toast).
• **Warning Signs:** Severe localized abdominal pain, black/bloody stools, continuous vomiting, or high fever require immediate medical evaluation.`;
      }

      if (lower.includes('dosage') || lower.includes('medicine') || lower.includes('tablet') || lower.includes('antibiotic') || lower.includes('paracetamol') || lower.includes('drug') || lower.includes('pill')) {
        return `Important guidance on medications and dosage:

• **Paracetamol (Acetaminophen):** Commonly 500mg–650mg every 4–6 hours as needed for pain/fever. Do not exceed 3000mg–4000mg in 24 hours. Avoid combining with other medications containing paracetamol.
• **Antibiotics:** Must only be taken under a certified doctor's prescription. Always complete the full prescribed course even if symptoms resolve earlier.
• **Safety Rules:** Always take pain relievers (like Ibuprofen) with food to prevent gastric irritation. Never take expired medications.
• **Consultation:** Would you like to consult a specialist on Paramarsh to review your prescription or dosage?`;
      }

      if (lower.includes('diet') || lower.includes('food') || lower.includes('nutrition') || lower.includes('weight') || lower.includes('eat')) {
        return `Nutrition & Healthy Lifestyle Guidance:

• **Balanced Plate:** Fill 50% of your plate with vegetables and salads, 25% with whole grains, and 25% with lean protein (lentils, paneer, eggs, or fish).
• **Hydration:** Aim for 2.5 to 3.5 liters of clean water daily to support metabolism and kidney function.
• **Gut Health:** Include natural probiotics like plain yogurt, curd, or fermented foods to strengthen gut flora.
• **Limit:** Minimize refined sugars, ultra-processed snacks, and high-sodium packaged foods.`;
      }

      if (lower.includes('doctor') || lower.includes('consult') || lower.includes('appointment') || lower.includes('specialist') || lower.includes('book')) {
        return `You can connect with verified specialists on Paramarsh:

• **General Physician:** For fever, colds, general weakness, and common infections.
• **Cardiologist:** For heart health, chest tightness, palpitations, or BP management.
• **Dermatologist:** For skin conditions, rashes, hair fall, and allergies.
• **Pediatrician / Gynecologist / ENT:** For specialized medical consultations.

Click on the **Connect** tab in the top navigation bar to choose a doctor and book an instant consultation!`;
      }

      if (lower.includes('symptom') || lower.includes('step by step') || lower.includes('analyze') || lower.includes('check')) {
        return `Let's analyze your symptoms step by step:

1. **Primary Symptom:** What is the main symptom bothering you (e.g., fever, pain, fatigue, cough)?
2. **Duration:** How many days or hours have you experienced this?
3. **Severity:** On a scale of 1 to 10, how severe is it?
4. **Associated Symptoms:** Any nausea, dizziness, chills, or shortness of breath?

Please share these details, and I will provide tailored educational guidance!`;
      }

      if (lower.includes('stress') || lower.includes('anxiety') || lower.includes('sleep') || lower.includes('insomnia') || lower.includes('mental') || lower.includes('depress')) {
        return `Mind & Wellness Guidance:

• **Deep Breathing:** Practice the 4-7-8 breathing technique (inhale for 4s, hold for 7s, exhale for 8s) to calm your nervous system.
• **Sleep Hygiene:** Avoid screens for 1 hour before bedtime, maintain a cool, dark sleeping room, and stick to a consistent sleep schedule.
• **Physical Activity:** A 20–30 minute daily walk significantly reduces cortisol (stress hormone) levels.
• **Professional Support:** If feelings of anxiety or low mood persist, speaking with a licensed counselor or psychologist is highly recommended.`;
      }

      return `Thank you for sharing your concern regarding "${query.trim()}".

As your Paramarsh health assistant, here are key recommendations:
• **Monitor Symptoms:** Keep a record of symptom onset, intensity, and any triggers.
• **Hydration & Rest:** Ensure adequate rest and fluid intake to support your body's immune response.
• **Safe Self-Care:** Avoid self-medicating with prescription drugs without doctor guidance.
• **Next Step:** If your symptoms persist or cause discomfort, please visit the **Connect** tab to book a consultation with our verified doctors.

How else can I assist you today?`;
    };

    setTimeout(async () => {
      let botResponseText = '';

      try {
        const response = await fetch(apiUrl('/api/assistant/chat'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: updatedWithUser })
        });
        const data = await response.json();
        if (response.ok && data.success && data.reply) {
          botResponseText = data.reply;
        } else {
          botResponseText = generateLocalHealthGuidance(query);
        }
      } catch (error) {
        console.warn('AI assistant backend request failed, using intelligent local engine:', error);
        botResponseText = generateLocalHealthGuidance(query);
      }

      if (!botResponseText) {
        botResponseText = generateLocalHealthGuidance(query);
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
    }, 800);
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
        {/* Assistant Header */}
        <div className="assistant-card-header">
          <div className="assistant-header-identity">
            <div className="assistant-header-avatar">
              <span className="bot-avatar-icon">🩺</span>
            </div>
            <div className="assistant-header-info">
              <h2 className="assistant-header-title">Paramarsh Clinical AI</h2>
              <span className="assistant-header-status">
                <span className="status-live-dot" />
                <span>24/7 AI Triage • Evidence-Based Health Guidance</span>
              </span>
            </div>
          </div>

          <div className="assistant-header-actions">
            <button
              type="button"
              className="assistant-hdr-btn"
              onClick={clearChat}
              title="Reset conversation"
              aria-label="Clear chat session"
            >
              <span>New Session</span>
            </button>
            <button
              type="button"
              className="assistant-hdr-btn primary"
              onClick={() => onNavigateTab && onNavigateTab('connect')}
              title="Connect with Doctor"
            >
              <span>Consult Doctor</span>
            </button>
          </div>
        </div>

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
