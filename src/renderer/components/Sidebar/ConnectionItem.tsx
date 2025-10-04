import React from 'react';
import './ConnectionItem.css';

interface ConnectionItemProps {
  name: string;
  isActive?: boolean;
  onClick?: () => void;
}

export const ConnectionItem: React.FC<ConnectionItemProps> = ({ 
  name, 
  isActive = false,
  onClick
}) => {
  return (
    <div 
      className={`connection-item ${isActive ? 'active' : ''}`}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <div className="connection-status">
        <span className="status-dot"></span>
      </div>
      <div className="connection-info">
        <div className="connection-name">{name}</div>
        <div className="connection-details">localhost:3000</div>
      </div>
      <button className="connection-action" title="Más opciones">
        <span>⋮</span>
      </button>
    </div>
  );
};
