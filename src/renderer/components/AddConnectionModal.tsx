import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import './AddConnectionModal.css';

interface AddConnectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: (baseUrl: string) => Promise<void>;
}

export const AddConnectionModal: React.FC<AddConnectionModalProps> = ({
  isOpen,
  onClose,
  onConnect,
}) => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!url.trim()) {
      setError('Por favor ingresa una URL');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      let baseUrl = url.trim();
      if (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://')) {
        baseUrl = `http://${baseUrl}`;
      }

      new URL(baseUrl);
      
      await onConnect(baseUrl);
      
      setUrl('');
      setError('');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al conectar. Verifica que Chrome esté corriendo con --remote-debugging-port');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      setUrl('');
      setError('');
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="modal-width">
        <DialogHeader>
          <DialogTitle>Añadir Conexión Chrome DevTools</DialogTitle>
          <DialogDescription>
            Ingresa la URL base donde Chrome está exponiendo el DevTools Protocol.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <Label htmlFor="url">URL Base de Chrome</Label>
              <Input
                id="url"
                placeholder="localhost:9222"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className={error ? 'border-red-500' : ''}
                disabled={isLoading}
              />
              {error && (
                <p className="error-text">{error}</p>
              )}
            </div>
            
            <div className="examples-section">
              <p className="examples-title">Ejemplos de URLs:</p>
              <ul className="examples-list">
                <li>localhost:9222</li>
                <li>127.0.0.1:9222</li>
                <li>192.168.1.100:9222</li>
              </ul>
              <p style={{ marginTop: '12px', fontSize: '0.8rem', opacity: 0.8 }}>
                💡 Después de conectar, verás la lista de páginas/tabs disponibles.
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose} disabled={isLoading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Conectando...' : 'Conectar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
