import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Stethoscope, 
  Sparkles, 
  MessageSquare, 
  Users, 
  History, 
  User, 
  LogOut 
} from 'lucide-react';
import UserAvatar from '../UserAvatar/UserAvatar';
import './NavigationBar.css';

export default function NavigationBar({ activeTab, onTabChange, currentUser, onLogout }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isDoctor = currentUser?.role?.toLowerCase() === 'doctor';

  const navigationTabs = [
    { id: 'assistant', path: '/assistant', label: 'Assistant', icon: Sparkles },
    { id: 'chats', path: '/chats', label: 'Chats', icon: MessageSquare },
    { id: 'connect', path: '/connect', label: 'Connect', icon: Users },
    { id: 'history', path: '/history', label: 'History', icon: History },
    { id: 'profile', path: '/profile', label: 'Profile', icon: User }
  ];

  // Determine current active tab from URL path or activeTab prop
  const currentPath = location.pathname;
  const computedActiveTab = navigationTabs.find(t => t.path === currentPath)?.id || activeTab || 'assistant';

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  const handleTabClick = (tab) => {
    navigate(tab.path);
    if (onTabChange) {
      onTabChange(tab.id);
    }
  };

  return (
    <header className="app-navbar-container">
      <nav className="app-navbar">
        {/* Brand */}
        <div className="nav-brand" onClick={() => navigate('/assistant')}>
          <div className="nav-brand-logo">
            <Stethoscope size={20} strokeWidth={2.6} />
          </div>
          <span className="nav-brand-name">Paramarsh</span>
        </div>

        {/* Segmented Pill Tabs */}
        <div className="nav-tabs" role="tablist">
          {navigationTabs.map((tab) => {
            const isActive = computedActiveTab === tab.id;
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                className={`nav-tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => handleTabClick(tab)}
              >
                <IconComponent size={15} strokeWidth={isActive ? 2.4 : 2} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* User Profile Actions */}
        <div className="nav-user-actions" ref={dropdownRef}>
          <button 
            className="nav-avatar-btn"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            aria-label="User Menu"
          >
            <UserAvatar size={36} avatarUrl={currentUser?.avatar} />
          </button>

          {dropdownOpen && (
            <div className="user-dropdown-menu">
              <div className="user-dropdown-header">
                <div className="dropdown-user-name">
                  <span>{currentUser?.name || 'User'}</span>
                  <span className={`dropdown-role-tag ${isDoctor ? 'doctor' : 'patient'}`}>
                    {isDoctor ? 'Doctor' : 'Patient'}
                  </span>
                </div>
                <p className="dropdown-user-email">{currentUser?.email || 'user@paramarsh.com'}</p>
              </div>

              <button 
                className="dropdown-item danger"
                onClick={() => {
                  setDropdownOpen(false);
                  onLogout();
                }}
              >
                <LogOut size={16} /> Log Out
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

