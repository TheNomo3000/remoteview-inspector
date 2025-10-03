import React from 'react';
import './DevToolsPanel.css';

export const DevToolsPanel: React.FC = () => {
  return (
    <main className="devtools-panel">
      <div className="devtools-placeholder">
        <div className="placeholder-content">
          <div className="placeholder-icon">🛠️</div>
          <h2 className="placeholder-title">Panel de DevTools</h2>
          <p className="placeholder-description">
            Aquí se integrará el panel de DevTools en el futuro
          </p>
          <div className="placeholder-info">
            <div className="info-item">
              <span className="info-label">Estado:</span>
              <span className="info-value">En desarrollo</span>
            </div>
            <div className="info-item">
              <span className="info-label">Próximamente:</span>
              <span className="info-value">Chrome DevTools Protocol</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
