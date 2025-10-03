import React, { useState } from 'react';
import { SidebarHeader } from './SidebarHeader';
import { ConnectionsList } from './ConnectionsList';
import './Sidebar.css';

export const Sidebar: React.FC = () => {
  const [connections] = useState<string[]>([]);

  return (
    <aside className="sidebar">
      <SidebarHeader />
      <ConnectionsList connections={connections} />
    </aside>
  );
};
