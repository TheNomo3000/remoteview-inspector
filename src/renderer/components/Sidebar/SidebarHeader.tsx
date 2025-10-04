import React from 'react';
import './SidebarHeader.css';

interface SidebarHeaderProps {
  onAddConnection: () => void;
}

export const SidebarHeader: React.FC<SidebarHeaderProps> = ({ onAddConnection }) => {
  return (
    <div className="sidebar-header">
      <div className="header-content">
        <h1 className="app-title">🔍 RemoteView</h1>
        <p className="app-subtitle">Inspector</p>
      </div>
      <button 
        className="new-connection-btn" 
        title="Nueva conexión"
        onClick={onAddConnection}
      >
        <span className="plus-icon">+</span>
      </button>
    </div>
  );
};
