import React from 'react';
import ConversationListItem from '../ConversationListItem/ConversationListItem';
import './ConversationsSidebar.css';

export default function ConversationsSidebar({ conversations, activeId, onSelectConversation }) {
  return (
    <aside className="chats-sidebar">
      <h2 className="chats-sidebar-title">Conversations</h2>
      <div className="conversation-list">
        {conversations.map((conv) => (
          <ConversationListItem
            key={conv.id}
            conversation={conv}
            isActive={conv.id === activeId}
            onSelect={onSelectConversation}
          />
        ))}
      </div>
    </aside>
  );
}
