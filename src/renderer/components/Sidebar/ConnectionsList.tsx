import React from 'react';
import { ConnectionItem } from './ConnectionItem';
import { ChromeTarget } from '../../../types/chrome-devtools';
import './ConnectionsList.css';

interface ConnectionsListProps {
  targets: Array<ChromeTarget & { baseUrl: string }>;
  activeWebSocketUrl: string | null;
  onSelectTarget: (target: ChromeTarget) => void;
  onRefresh?: () => void;
}

export const ConnectionsList: React.FC<ConnectionsListProps> = ({ 
  targets,
  activeWebSocketUrl,
  onSelectTarget,
  onRefresh
}) => {
  console.log('📋 ConnectionsList renderizando con:', targets.length, 'targets');
  console.log('📋 Targets recibidos:', targets);
  
  // Obtener la baseUrl del primer target (todas tienen la misma baseUrl por conexión)
  const connectionUrl = targets.length > 0 ? targets[0].baseUrl : null;
  
  return (
    <div className="connections-list">
      <div className="connections-header">
        <div style={{ flex: 1 }}>
          <span className="connections-title">Páginas</span>
          {connectionUrl && (
            <div style={{ 
              fontSize: '11px', 
              color: 'var(--muted-foreground)', 
              marginTop: '2px',
              opacity: 0.7
            }}>
              {connectionUrl}
            </div>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="connections-count">{targets.length}</span>
          {onRefresh && (
            <button 
              onClick={onRefresh}
              className="refresh-button"
              title="Recargar páginas"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--foreground)',
                opacity: 0.7,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '0.7'}
            >
              🔄
            </button>
          )}
        </div>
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
