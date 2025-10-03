import React, { useEffect, useRef, useState } from 'react';
import './DevToolsPanel.css';

interface DevToolsPanelProps {
  webSocketUrl?: string;
}

export const DevToolsPanel: React.FC<DevToolsPanelProps> = ({ webSocketUrl }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (webSocketUrl && iframeRef.current) {
      try {
        // Limpiar el WebSocket URL (quitar ws:// o wss://)
        const cleanWsUrl = webSocketUrl.replace(/^wss?:\/\//, '');
        
        // Usar DevTools servidas por nuestro servidor Express
        const devtoolsUrl = `http://localhost:3000/devtools/front_end/entrypoint_template.html?ws=${encodeURIComponent(cleanWsUrl)}`;
        
        console.log('🔧 Cargando DevTools desde servidor local');
        console.log('🔌 WebSocket URL:', cleanWsUrl);
        console.log('� DevTools URL:', devtoolsUrl);
        
        iframeRef.current.src = devtoolsUrl;
        setIsLoading(true);
        setError(null);
      } catch (err) {
        console.error('Error configurando DevTools:', err);
        setError('Error al configurar DevTools');
        setIsLoading(false);
      }
    } else if (!webSocketUrl) {
      // Cargar DevTools sin conexión para mostrarlas
      const devtoolsUrl = `http://localhost:3000/devtools/front_end/entrypoint_template.html`;
      if (iframeRef.current) {
        iframeRef.current.src = devtoolsUrl;
        setIsLoading(true);
      }
    }
  }, [webSocketUrl]);

  const handleIframeLoad = () => {
    console.log('✅ DevTools cargadas exitosamente');
    setIsLoading(false);
  };

  const handleIframeError = () => {
    console.error('❌ Error cargando DevTools iframe');
    setError('Error al cargar DevTools desde el servidor');
    setIsLoading(false);
  };

  if (error) {
    return (
      <main className="devtools-panel">
        <div className="devtools-error">
          <div className="error-icon">⚠️</div>
          <h2>Error al cargar DevTools</h2>
          <p>{error}</p>
          <div className="error-details">
            <p>Asegúrate de que:</p>
            <ul>
              <li>El servidor Express esté corriendo en el puerto 3000</li>
              <li>El paquete <code>chrome-devtools-frontend</code> esté instalado</li>
            </ul>
          </div>
          <div className="error-actions">
            <button onClick={() => window.location.reload()}>
              🔄 Reintentar
            </button>
            <button onClick={() => {
              window.open('http://localhost:3000/devtools/front_end/devtools_app.html', '_blank');
            }}>
              🔗 Abrir en navegador
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="devtools-panel">
      {isLoading && (
        <div className="devtools-loading">
          <div className="loading-spinner"></div>
          <p>Cargando Chrome DevTools...</p>
          <small>Esto puede tardar unos segundos la primera vez</small>
        </div>
      )}
      <iframe
        ref={iframeRef}
        className="devtools-iframe"
        title="Chrome DevTools"
        sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals allow-downloads"
        onLoad={handleIframeLoad}
        onError={handleIframeError}
        style={{ display: isLoading ? 'none' : 'block' }}
      />
    </main>
  );
};
