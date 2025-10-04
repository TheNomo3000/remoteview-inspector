import React from 'react';
import { ConnectionItem } from './ConnectionItem';
import { ChromeTarget } from '../../../types/chrome-devtools';
import './ConnectionsList.css';

interface ConnectionsListProps {
  targets: Array<ChromeTarget & { baseUrl: string }>;
  activeWebSocketUrl: string | null;
  onSelectTarget: (target: ChromeTarget) => void;
}

export const ConnectionsList: React.FC<ConnectionsListProps> = ({ 
  targets,
  activeWebSocketUrl,
  onSelectTarget
}) => {
  return (
    <div className="connections-list">
      <div className="connections-header">
        <span className="connections-title">Páginas</span>
        <span className="connections-count">{targets.length}</span>
      </div>
      
      <div className="connections-content">
        {targets.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📡</div>
            <p className="empty-title">No hay páginas disponibles</p>
            <p className="empty-subtitle">
              Haz clic en el botón + para añadir una conexión a Chrome
            </p>
          </div>
        ) : (
          targets.map((target) => (
            <ConnectionItem 
              key={target.id} 
              name={target.title || 'Sin título'}
              url={target.url}
              type={target.type}
              isActive={target.webSocketDebuggerUrl === activeWebSocketUrl}
              onClick={() => onSelectTarget(target)}
            />
          ))
        )}
      </div>
    </div>
  );
};
