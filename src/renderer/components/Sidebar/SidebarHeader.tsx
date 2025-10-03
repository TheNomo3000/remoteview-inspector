import React from 'react';
import './SidebarHeader.css';

export const SidebarHeader: React.FC = () => {
  return (
    <div className="sidebar-header">
      <div className="header-content">
        <h1 className="app-title">🔍 RemoteView</h1>
        <p className="app-subtitle">Inspector</p>
      </div>
      <button className="new-connection-btn" title="Nueva conexión">
        <span className="plus-icon">+</span>
      </button>
    </div>
  );
};
