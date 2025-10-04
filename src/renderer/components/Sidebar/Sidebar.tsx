import React, { useState, useEffect } from 'react';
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

  // Debug: observar cambios en connections
  useEffect(() => {
    console.log('📊 Estado connections actualizado:', connections.length, 'conexiones');
    console.log('📊 Detalle:', connections);
  }, [connections]);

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
      console.log('📊 Total targets recibidos:', targets.length);
      
      // Filtrar solo páginas
      const filteredTargets = targets.filter(t => t.type === 'page' || t.type === 'iframe');
      console.log('📊 Targets filtrados (páginas):', filteredTargets.length, filteredTargets);
      
      // Crear la nueva conexión
      const newConnection: ChromeConnection = {
        baseUrl,
        targets: filteredTargets,
      };
      
      console.log('📦 Nueva conexión creada:', newConnection);
      
      // Añadir a la lista de conexiones
      const updatedConnections = [...connections, newConnection];
      console.log('📋 Connections array antes de setear:', updatedConnections);
      setConnections(updatedConnections);
      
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

  const handleRefresh = async () => {
    console.log('🔄 Recargando targets...');
    
    // Recargar todas las conexiones
    const updatedConnections = await Promise.all(
      connections.map(async (conn) => {
        try {
          const url = new URL(conn.baseUrl);
          const host = url.hostname;
          const port = url.port || '9222';
          
          const response = await fetch(`http://localhost:3000/api/devtools/targets?host=${host}&port=${port}`);
          
          if (!response.ok) {
            console.warn(`⚠️ No se pudo actualizar conexión ${conn.baseUrl}`);
            return conn; // Mantener la conexión antigua si falla
          }
          
          const data = await response.json();
          const targets: ChromeTarget[] = data.targets;
          
          return {
            ...conn,
            targets: targets.filter(t => t.type === 'page' || t.type === 'iframe'),
          };
        } catch (error) {
          console.error(`❌ Error al recargar ${conn.baseUrl}:`, error);
          return conn; // Mantener la conexión antigua si falla
        }
      })
    );
    
    setConnections(updatedConnections);
    console.log('✅ Targets recargados');
  };

  // Aplanar todos los targets de todas las conexiones
  const allTargets = connections.flatMap(conn => 
    conn.targets.map(target => ({
      ...target,
      baseUrl: conn.baseUrl,
    }))
  );

  console.log('🔍 Calculando allTargets desde', connections.length, 'conexiones');
  console.log('🔍 allTargets resultado:', allTargets);

  // Debug: observar cambios en allTargets
  useEffect(() => {
    console.log('🎯 allTargets calculado:', allTargets.length, 'targets');
    console.log('🎯 Detalle de targets:', allTargets);
  }, [allTargets.length]);

  return (
    <aside className="sidebar">
      <SidebarHeader onAddConnection={handleAddConnection} />
      <ConnectionsList 
        targets={allTargets}
        activeWebSocketUrl={activeWebSocketUrl}
        onSelectTarget={handleTargetSelect}
        onRefresh={connections.length > 0 ? handleRefresh : undefined}
      />
      
      <AddConnectionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConnect={handleConnect}
      />
    </aside>
  );
};
