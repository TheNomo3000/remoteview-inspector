# Cómo Habilitar Chrome DevTools Protocol

Para conectarte remotamente al Chrome DevTools Protocol, necesitas iniciar Chrome/Chromium con flags especiales.

## 🚀 Iniciar Chrome con Remote Debugging

### macOS

```bash
# Chrome
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome \
  --remote-debugging-port=9222 \
  --remote-allow-origins=http://localhost:3000,http://localhost:5173 \
  --user-data-dir=/tmp/chrome-debug

# Chromium
/Applications/Chromium.app/Contents/MacOS/Chromium \
  --remote-debugging-port=9222 \
  --remote-allow-origins=http://localhost:3000,http://localhost:5173 \
  --user-data-dir=/tmp/chrome-debug
```

### Windows

```bash
# Chrome
"C:\Program Files\Google\Chrome\Application\chrome.exe" ^
  --remote-debugging-port=9222 ^
  --remote-allow-origins=http://localhost:3000,http://localhost:5173 ^
  --user-data-dir=C:\temp\chrome-debug

# Chromium
"C:\Program Files\Chromium\Application\chrome.exe" ^
  --remote-debugging-port=9222 ^
  --remote-allow-origins=http://localhost:3000,http://localhost:5173 ^
  --user-data-dir=C:\temp\chrome-debug
```

### Linux

```bash
# Chrome
google-chrome \
  --remote-debugging-port=9222 \
  --remote-allow-origins=http://localhost:3000,http://localhost:5173 \
  --user-data-dir=/tmp/chrome-debug

# Chromium
chromium \
  --remote-debugging-port=9222 \
  --remote-allow-origins=http://localhost:3000,http://localhost:5173 \
  --user-data-dir=/tmp/chrome-debug
```

## 📋 Explicación de los Flags

- `--remote-debugging-port=9222`: Puerto donde escucha el DevTools Protocol
- `--remote-allow-origins=...`: **IMPORTANTE** - Permite conexiones desde orígenes específicos (soluciona el error 403)
- `--user-data-dir=/tmp/chrome-debug`: Usa un perfil separado para no interferir con tu Chrome normal

## 🔍 Verificar que funciona

Abre en tu navegador: http://localhost:9222/json

Deberías ver un JSON con la lista de páginas/tabs disponibles.

## 📝 Obtener la URL WebSocket

1. Navega a http://localhost:9222/json
2. Busca el objeto de la página que quieres inspeccionar
3. Copia el valor del campo `webSocketDebuggerUrl`
4. Ejemplo: `ws://127.0.0.1:9222/devtools/browser/e2eed19c-3d6b-4219-ba40-f3aa7ec71dbf`

## ⚠️ Notas Importantes

- El flag `--remote-allow-origins` es **CRÍTICO** para evitar el error 403
- Asegúrate de incluir tanto `http://localhost:3000` (Express) como `http://localhost:5173` (Vite)
- Si cambias los puertos de tu aplicación, actualiza este flag
- Usa `127.0.0.1` o `localhost` de forma consistente
