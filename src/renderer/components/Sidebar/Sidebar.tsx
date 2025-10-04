import React, { useState } from 'react';
import { SidebarHeader } from './SidebarHeader';
import { ConnectionsList } from './ConnectionsList';
import { AddConnectionModal } from '../AddConnectionModal';
import './Sidebar.css';

interface SidebarProps {
  onConnectionSelect: (url: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onConnectionSelect }) => {
  const [connections, setConnections] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeConnection, setActiveConnection] = useState<string | null>(null);

  const handleAddConnection = () => {
    setIsModalOpen(true);
  };

  const handleSelectConnection = (url: string) => {
    setActiveConnection(url);
    onConnectionSelect(url);
  };

  const handleConnect = async (url: string) => {
    console.log('Conectando a:', url);
    
    try {
      // GET usa query parameters, no body
      // const response = await fetch(`http://localhost:3000/devtools-app?ws=${encodeURIComponent(url)}`, {
      //   method: 'GET',
      //   headers: { 'Content-Type': 'application/json' }
      // });
      
      const response = await fetch(`http://localhost:3000/devtools-app?ws=${encodeURIComponent(url)}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      
      console.log('Respuesta del servidor:', response);
      
      // Añadir a la lista de conexiones
      setConnections([...connections, url]);
      
      // Seleccionar esta conexión automáticamente
      setActiveConnection(url);
      onConnectionSelect(url);
      
      console.log('Conexión exitosa');
    } catch (error) {
      console.error('Error al conectar:', error);
    }
  };

  return (
    <aside className="sidebar">
      <SidebarHeader onAddConnection={handleAddConnection} />
      <ConnectionsList 
        connections={connections}
        activeConnection={activeConnection}
        onSelectConnection={handleSelectConnection}
      />
      
      <AddConnectionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConnect={handleConnect}
      />
    </aside>
  );
};
