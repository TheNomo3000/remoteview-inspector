import React, { useState } from 'react';
import { Sidebar } from '../Sidebar/Sidebar';
import { DevToolsPanel } from '../DevToolsPanel/DevToolsPanel';
import './MainLayout.css';

export const MainLayout: React.FC = () => {
  const [activeWebSocketUrl, setActiveWebSocketUrl] = useState<string | undefined>(undefined);

  const handleTargetSelect = (webSocketUrl: string) => {
    console.log('🎯 MainLayout: Target seleccionado:', webSocketUrl);
    setActiveWebSocketUrl(webSocketUrl);
  };

  return (
    <div className="main-layout">
      <Sidebar onTargetSelect={handleTargetSelect} />
      <DevToolsPanel webSocketUrl={activeWebSocketUrl} />
    </div>
  );
};
