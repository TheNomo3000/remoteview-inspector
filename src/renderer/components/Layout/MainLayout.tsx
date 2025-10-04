import React, { useState } from 'react';
import { Sidebar } from '../Sidebar/Sidebar';
import { DevToolsPanel } from '../DevToolsPanel/DevToolsPanel';
import './MainLayout.css';

export const MainLayout: React.FC = () => {
  const [activeWebSocketUrl, setActiveWebSocketUrl] = useState<string | undefined>(undefined);

  const handleConnectionSelect = (url: string) => {
    setActiveWebSocketUrl(url);
  };

  return (
    <div className="main-layout">
      <Sidebar onConnectionSelect={handleConnectionSelect} />
      <DevToolsPanel webSocketUrl={activeWebSocketUrl} />
    </div>
  );
};
