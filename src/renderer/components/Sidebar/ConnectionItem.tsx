import React from 'react';
import './ConnectionItem.css';

interface ConnectionItemProps {
  name: string;
  url: string;
  type: string;
  isActive?: boolean;
  onClick?: () => void;
}

export const ConnectionItem: React.FC<ConnectionItemProps> = ({ 
  name, 
  url,
  type,
  isActive = false,
  onClick
}) => {
  // Extraer el dominio de la URL
  const getDomain = (urlString: string) => {
    try {
      const urlObj = new URL(urlString);
      return urlObj.hostname;
    } catch {
      return urlString;
    }
  };

  return (
    <div 
      className={`connection-item ${isActive ? 'active' : ''}`}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
      title={url}
    >
      <div className="connection-status">
        <span className="status-dot"></span>
      </div>
      <div className="connection-info">
        <div className="connection-name">{name}</div>
        <div className="connection-details">
          {getDomain(url)} • {type}
        </div>
      </div>
      <button className="connection-action" title="Más opciones" onClick={(e) => e.stopPropagation()}>
        <span>⋮</span>
      </button>
    </div>
  );
};
