// Tipos para Chrome DevTools Protocol
export interface ChromeTarget {
  id: string;
  title: string;
  type: string;
  url: string;
  description: string;
  webSocketDebuggerUrl: string;
  devtoolsFrontendUrl?: string;
  faviconUrl?: string;
}

export interface ChromeConnection {
  baseUrl: string; // http://localhost:9222
  targets: ChromeTarget[];
  activeTargetId?: string;
}
