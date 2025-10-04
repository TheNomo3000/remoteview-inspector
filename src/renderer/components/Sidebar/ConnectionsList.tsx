import React from 'react';
import { ConnectionItem } from './ConnectionItem';
import './ConnectionsList.css';

interface ConnectionsListProps {
  connections: string[];
  activeConnection: string | null;
  onSelectConnection: (url: string) => void;
}

export const ConnectionsList: React.FC<ConnectionsListProps> = ({ 
  connections,
  activeConnection,
  onSelectConnection
}) => {
  return (
    <div className="connections-list">
      <div className="connections-header">
        <span className="connections-title">Conexiones</span>
        <span className="connections-count">{connections.length}</span>
      </div>
      
      <div className="connections-content">
        {connections.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📡</div>
            <p className="empty-title">No hay conexiones activas</p>
            <p className="empty-subtitle">
              Haz clic en el botón + para añadir una nueva conexión
            </p>
          </div>
        ) : (
          connections.map((connection, index) => (
            <ConnectionItem 
              key={index} 
              name={connection}
              isActive={connection === activeConnection}
              onClick={() => onSelectConnection(connection)}
            />
          ))
        )}
      </div>
    </div>
  );
};
