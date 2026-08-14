import React, { useState, useEffect } from 'react';
import HistorySearchHeader from '../HistorySearchHeader/HistorySearchHeader';
import HistorySessionCard from '../HistorySessionCard/HistorySessionCard';
import './ConsultationHistoryPage.css';

export default function ConsultationHistoryPage({ currentUser, onSelectConversation }) {
  const userEmail = currentUser?.email?.toLowerCase().trim() || 'guest';
  const storageKey = `paramarsh_chat_history_${userEmail}`;

  const loadUserHistory = () => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  };

  const [historyItems, setHistoryItems] = useState(loadUserHistory);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setHistoryItems(loadUserHistory());
  }, [userEmail]);

  const saveHistoryToStorage = (items) => {
    setHistoryItems(items);
    localStorage.setItem(storageKey, JSON.stringify(items));
  };

  const filteredItems = historyItems.filter((item) =>
    item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.preview?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUpdateTitle = (id, newTitle) => {
    const updated = historyItems.map((item) =>
      item.id === id ? { ...item, title: newTitle } : item
    );
    saveHistoryToStorage(updated);
  };

  const handleDelete = (id) => {
    const updated = historyItems.filter((item) => item.id !== id);
    saveHistoryToStorage(updated);
  };

  return (
    <div className="history-page-container">
      <HistorySearchHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="history-list">
        {filteredItems.map((item) => (
          <HistorySessionCard
            key={item.id}
            item={item}
            onSelect={(selectedItem) => onSelectConversation && onSelectConversation(selectedItem)}
            onUpdateTitle={handleUpdateTitle}
            onDelete={handleDelete}
          />
        ))}

        {filteredItems.length === 0 && (
          <div className="history-empty-state">
            {historyItems.length === 0
              ? 'No previous assistant conversations found for your account.'
              : 'No matching conversations found.'}
          </div>
        )}
      </div>
    </div>
  );
}
