import React, { useState } from 'react';
import { SidebarHeader } from './SidebarHeader';
import { ConnectionsList } from './ConnectionsList';
import { AddConnectionModal } from '../AddConnectionModal';
import { ChromeConnection, ChromeTarget } from '../../../types/chrome-devtools';
import './Sidebar.css';

interface SidebarProps {
  onTargetSelect: (webSocketUrl: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onTargetSelect }) => {
  const [connections, setConnections] = useState<ChromeConnection[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeWebSocketUrl, setActiveWebSocketUrl] = useState<string | null>(null);

  const handleAddConnection = () => {
    setIsModalOpen(true);
  };

  const handleConnect = async (baseUrl: string) => {
    try {
      console.log('🔗 Conectando a:', baseUrl);
      
      // Extraer host y port de la baseUrl
      const url = new URL(baseUrl);
      const host = url.hostname;
      const port = url.port || '9222';
      
      // Llamar a nuestro backend que hace de proxy
      const response = await fetch(`http://localhost:3000/api/devtools/targets?host=${host}&port=${port}`);
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: No se pudo conectar a Chrome DevTools`);
      }
      
      const data = await response.json();
      const targets: ChromeTarget[] = data.targets;
      
      console.log('✅ Targets obtenidos:', targets);
      
      // Crear la nueva conexión
      const newConnection: ChromeConnection = {
        baseUrl,
        targets: targets.filter(t => t.type === 'page' || t.type === 'iframe'), // Solo páginas
      };
      
      // Añadir a la lista de conexiones
      setConnections([...connections, newConnection]);
      
      console.log('✅ Conexión añadida exitosamente');
    } catch (error) {
      console.error('❌ Error al conectar:', error);
      throw error; // Re-lanzar para que el modal lo maneje
    }
  };

  const handleTargetSelect = (target: ChromeTarget) => {
    console.log('🎯 Target seleccionado:', target.title, target.webSocketDebuggerUrl);
    setActiveWebSocketUrl(target.webSocketDebuggerUrl);
    onTargetSelect(target.webSocketDebuggerUrl);
  };

  // Aplanar todos los targets de todas las conexiones
  const allTargets = connections.flatMap(conn => 
    conn.targets.map(target => ({
      ...target,
      baseUrl: conn.baseUrl,
    }))
  );

  return (
    <aside className="sidebar">
      <SidebarHeader onAddConnection={handleAddConnection} />
      <ConnectionsList 
        targets={allTargets}
        activeWebSocketUrl={activeWebSocketUrl}
        onSelectTarget={handleTargetSelect}
      />
      
      <AddConnectionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConnect={handleConnect}
      />
    </aside>
  );
};
