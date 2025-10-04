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
  onConnect: (url: string) => void;
}

export const AddConnectionModal: React.FC<AddConnectionModalProps> = ({
  isOpen,
  onClose,
  onConnect,
}) => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación básica
    if (!url.trim()) {
      setError('Por favor ingresa una URL');
      return;
    }

    // Validar formato de URL
    try {
      new URL(url);
      onConnect(url);
      setUrl('');
      setError('');
      onClose();
    } catch {
      setError('URL inválida. Ejemplo: ws://localhost:9222/devtools/page/...');
    }
  };

  const handleClose = () => {
    setUrl('');
    setError('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="modal-width">
        <DialogHeader>
          <DialogTitle>Añadir Conexión DevTools</DialogTitle>
          <DialogDescription>
            Ingresa la URL WebSocket del DevTools que deseas inspeccionar.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <Label htmlFor="url">URL WebSocket</Label>
              <Input
                id="url"
                placeholder="ws://localhost:9222/devtools/page/..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className={error ? 'border-red-500' : ''}
              />
              {error && (
                <p className="error-text">{error}</p>
              )}
            </div>
            
            <div className="examples-section">
              <p className="examples-title">Ejemplos de URLs:</p>
              <ul className="examples-list">
                <li>ws://localhost:9222/devtools/page/ABC123</li>
                <li>ws://192.168.1.100:9222/devtools/browser</li>
              </ul>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancelar
            </Button>
            <Button type="submit">
              Conectar
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
