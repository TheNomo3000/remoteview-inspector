import React from 'react';

export const App: React.FC = () => {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>🚀 RemoteView Inspector</h1>
      <p>React está funcionando correctamente en el renderer process!</p>
      <div style={{ 
        marginTop: '20px', 
        padding: '15px', 
        background: '#f0f0f0', 
        borderRadius: '8px' 
      }}>
        <h3>Información:</h3>
        <ul>
          <li>✅ Electron + React configurado</li>
          <li>✅ TypeScript habilitado</li>
          <li>✅ Hot reload con Vite</li>
        </ul>
      </div>
    </div>
  );
};
