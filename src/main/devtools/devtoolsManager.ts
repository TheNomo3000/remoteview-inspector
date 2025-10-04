import CDP from "chrome-remote-interface";

export interface DevToolsConnection {
  id: string;
  title: string;
  url: string;
  type: string;
  webSocketDebuggerUrl: string;
}

interface CDPClient {
  Network: any;
  Page: any;
  Runtime: any;
  DOM: any;
  CSS: any;
  Debugger: any;
  close: () => Promise<void>;
}

export class DevToolsManager {
  private connections: Map<string, CDPClient> = new Map();

  async listTargets(
    host = "localhost",
    port = 9222
  ): Promise<DevToolsConnection[]> {
    try {
      console.log(`🔍 Listando targets en ${host}:${port}`);
      const targets = await CDP.List({ host, port });
      console.log(`✅ Targets encontrados:`, targets.length);
      console.log(`📋 Detalle de targets:`, targets);

      return targets.map((target: any) => ({
        id: target.id,
        title: target.title,
        url: target.url,
        type: target.type,
        webSocketDebuggerUrl: target.webSocketDebuggerUrl,
      }));
    } catch (error) {
      console.error("❌ Error listando targets:", error);
      throw error; // Re-lanzar el error en lugar de devolver array vacío
    }
  }

  async connect(targetId: string, host = "localhost", port = 9222) {
    try {
      const client = (await CDP({ target: targetId, host, port })) as CDPClient;

      // Habilitar dominios necesarios
      await client.Network.enable();
      await client.Page.enable();
      await client.Runtime.enable();
      await client.DOM.enable();
      await client.CSS.enable();
      await client.Debugger.enable();

      this.connections.set(targetId, client);

      console.log(`✅ Conectado a target: ${targetId}`);
      return client;
    } catch (error) {
      console.error("Error conectando:", error);
      throw error;
    }
  }

  async disconnect(targetId: string) {
    const client = this.connections.get(targetId);
    if (client) {
      await client.close();
      this.connections.delete(targetId);
      console.log(`🔌 Desconectado de target: ${targetId}`);
    }
  }

  getConnection(targetId: string) {
    return this.connections.get(targetId);
  }

  async disconnectAll() {
    for (const client of this.connections.values()) {
      await client.close();
    }
    this.connections.clear();
  }
}
