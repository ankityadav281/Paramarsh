import React from 'react';
import { Pill, Activity, Apple, Sparkles, Stethoscope } from 'lucide-react';
import './AssistantSuggestedPrompts.css';

const DEFAULT_PROMPTS = [
  { text: "Fever & headache guidance", icon: Activity },
  { text: "Check drug interactions & dosage", icon: Pill },
  { text: "Diet plan for acidity & gut health", icon: Apple },
  { text: "When should I consult a Doctor?", icon: Stethoscope }
];

export default function AssistantSuggestedPrompts({ onSelectPrompt, prompts = DEFAULT_PROMPTS }) {
  return (
    <div className="quick-prompts-container">
      <span className="quick-prompts-label">Suggested Inquiries</span>
      <div className="quick-prompts-row">
        {prompts.map((item, idx) => {
          const promptText = typeof item === 'string' ? item : item.text;
          const IconComp = typeof item === 'object' && item.icon ? item.icon : Sparkles;
          return (
            <button
              key={idx}
              type="button"
              className="prompt-chip"
              onClick={() => onSelectPrompt(promptText)}
            >
              {IconComp && <IconComp size={14} className="prompt-chip-icon" />}
              <span>{promptText}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
