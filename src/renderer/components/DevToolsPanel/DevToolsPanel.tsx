import React, { useEffect, useRef, useState } from 'react';
import './DevToolsPanel.css';

interface DevToolsPanelProps {
  webSocketUrl?: string;
}

export const DevToolsPanel: React.FC<DevToolsPanelProps> = ({ webSocketUrl }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentUrl, setCurrentUrl] = useState<string>('');

  useEffect(() => {
    if (webSocketUrl && iframeRef.current) {
      try {
        // Quitar el prefijo ws:// de la URL del WebSocket
        const wsUrlWithoutProtocol = webSocketUrl.replace(/^ws:\/\//, '');
        
        // Construir la URL de DevTools con el parámetro ws
        const devtoolsUrl = `http://localhost:3000/devtools/devtools_app.html?ws=${encodeURIComponent(wsUrlWithoutProtocol)}`;
        
        console.log('🔧 Cargando DevTools desde servidor local');
        console.log('📡 WebSocket URL completa:', webSocketUrl);
        console.log('🔗 WebSocket sin protocolo:', wsUrlWithoutProtocol);
        console.log('🌐 DevTools URL:', devtoolsUrl);
        
        setCurrentUrl(devtoolsUrl);
        setIsLoading(true);
        
        // Limpiar iframe primero
        iframeRef.current.src = 'about:blank';
        
        // Cargar DevTools después de un pequeño delay
        setTimeout(() => {
          if (iframeRef.current) {
            iframeRef.current.src = devtoolsUrl;
          }
        }, 100);
        
        setError(null);
      } catch (err) {
        console.error('❌ Error configurando DevTools:', err);
        setError('Error al configurar DevTools');
        setIsLoading(false);
      }
    }
  }, [webSocketUrl]);

  const handleIframeLoad = () => {
    console.log('DevTools cargadas exitosamente');
    setIsLoading(false);
  };

  const handleIframeError = () => {
    console.error('Error cargando DevTools iframe');
    setError('Error al cargar DevTools desde el servidor');
    setIsLoading(false);
  };

  if (error) {
    return (
      <main className="devtools-panel">
        <div className="devtools-error">
          <h2>Error al cargar DevTools</h2>
          <p>{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="devtools-panel">
      {!webSocketUrl && !isLoading && (
        <div className="devtools-empty">
          <h2>Selecciona una conexión</h2>
          <p>Añade una nueva conexión usando el botón + en el sidebar</p>
        </div>
      )}
      
      {isLoading && (
        <div className="devtools-loading">
          <div className="loading-spinner"></div>
          <p>Cargando Chrome DevTools...</p>
          <small>Esto puede tardar unos segundos</small>
        </div>
      )}
      
      <iframe
        ref={iframeRef}
        className="devtools-iframe"
        title="Chrome DevTools"
        onLoad={handleIframeLoad}
        onError={handleIframeError}
        style={{ display: (isLoading || !webSocketUrl) ? 'none' : 'block' }}
      />
    </main>
  );
};
