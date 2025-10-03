import React from 'react';
import { Sidebar } from '../Sidebar/Sidebar';
import { DevToolsPanel } from '../DevToolsPanel/DevToolsPanel';
import './MainLayout.css';

export const MainLayout: React.FC = () => {
  return (
    <div className="main-layout">
      <Sidebar />
      <DevToolsPanel />
    </div>
  );
};
