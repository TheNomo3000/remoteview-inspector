import express, { Request, Response } from "express";
import { Server } from "http";
import path from "path";
import { DevToolsManager } from "../devtools/devtoolsManager";

export class ExpressServer {
  private app: express.Application;
  private port: number;
  private server: Server | null = null;
  private devtools: DevToolsManager;

  constructor(port = 3000) {
    this.app = express();
    this.port = port;
    this.devtools = new DevToolsManager();
    this.setupMiddleware();
    this.setupDevtools();
    this.setupRoutes();
  }

  private setupMiddleware(): void {
    // Configuración de CORS
    this.app.use((req, res, next) => {
      const allowedOrigins = [
        "http://localhost:5173", // Vite dev server
        "http://localhost:3000", // Express server
        "http://127.0.0.1:5173",
        "http://127.0.0.1:3000",
      ];

      const origin = req.headers.origin;
      if (origin && allowedOrigins.includes(origin)) {
        res.setHeader("Access-Control-Allow-Origin", origin);
      }

      res.setHeader(
        "Access-Control-Allow-Methods",
        "GET, POST, PUT, DELETE, OPTIONS"
      );
      res.setHeader(
        "Access-Control-Allow-Headers",
        "Content-Type, Authorization"
      );
      res.setHeader("Access-Control-Allow-Credentials", "true");

      // Manejar preflight requests
      if (req.method === "OPTIONS") {
        res.sendStatus(204);
        return;
      }

      next();
    });

    // Middleware para parsear JSON
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  private setupDevtools(): void {
    const devtoolsPath = path.join(
      __dirname,
      "..",
      "..",
      "devtools-vendor",
      "out",
      "Default",
      "gen",
      "front_end"
    );

    // Servir archivos estáticos de DevTools
    this.app.use("/devtools", express.static(devtoolsPath));
  }

  private setupRoutes(): void {
    // Ruta principal
    this.app.get("/", (req: Request, res: Response) => {
      res.json({
        message: "RemoteView Inspector API",
        version: "1.0.0",
        endpoints: {
          health: "/health",
          devtools: "/devtools/front_end/devtools_app.html",
          targets: "/api/devtools/targets",
          connect: "/api/devtools/connect/:targetId",
        },
      });
    });

    // Health check
    this.app.get("/health", (req: Request, res: Response) => {
      res.json({
        status: "ok",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
      });
    });

    // DevTools: Listar targets disponibles
    this.app.get(
      "/api/devtools/targets",
      async (req: Request, res: Response) => {
        try {
          const host = (req.query.host as string) || "localhost";
          const port = parseInt(req.query.port as string) || 9222;

          console.log(`📡 API: Solicitando targets de ${host}:${port}`);
          const targets = await this.devtools.listTargets(host, port);
          console.log(`✅ API: Enviando ${targets.length} targets al cliente`);

          res.json({ targets });
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Error desconocido";
          console.error(`❌ API: Error obteniendo targets:`, errorMessage);
          res.status(500).json({
            error: "Error obteniendo targets",
            message: errorMessage,
          });
        }
      }
    );

    // DevTools: Conectar a un target
    this.app.post(
      "/api/devtools/connect/:targetId",
      async (req: Request, res: Response) => {
        console.log(req);
        try {
          const { targetId } = req.params;
          const { host = "localhost", port = 9222 } = req.body;

          await this.devtools.connect(targetId, host, port);
          res.json({
            success: true,
            message: `Conectado a target: ${targetId}`,
          });
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Error desconocido";
          res.status(500).json({
            error: "Error conectando a target",
            message: errorMessage,
          });
        }
      }
    );

    // DevTools: Desconectar de un target
    this.app.delete(
      "/api/devtools/disconnect/:targetId",
      async (req: Request, res: Response) => {
        try {
          const { targetId } = req.params;
          await this.devtools.disconnect(targetId);
          res.json({
            success: true,
            message: `Desconectado de target: ${targetId}`,
          });
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Error desconocido";
          res.status(500).json({
            error: "Error desconectando",
            message: errorMessage,
          });
        }
      }
    );

    // Ruta para servir el DevTools App con WebSocket URL
    this.app.get("/devtools-app", (req: Request, res: Response) => {
      const wsUrl = req.query.ws as string;

      if (!wsUrl) {
        res.status(400).send('Missing "ws" query parameter');
        return;
      }

      const devtoolsUrl = `http://localhost:${this.port}/devtools/devtools_app.html?ws=${encodeURIComponent(wsUrl)}`;
      res.redirect(devtoolsUrl);
    });
  }

  public start(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.server = this.app.listen(this.port, () => {
          console.log(
            `🚀 Servidor Express corriendo en http://localhost:${this.port}`
          );
          console.log(
            `🔧 DevTools disponibles en http://localhost:${this.port}/devtools/devtools_app.html`
          );
          resolve();
        });

        this.server.on("error", (error: Error) => {
          console.error("Error al iniciar el servidor Express:", error);
          reject(error);
        });
      } catch (error) {
        reject(error);
      }
    });
  }

  public stop(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.server) {
        // Desconectar todas las conexiones de DevTools
        this.devtools.disconnectAll();

        this.server.close((err?: Error) => {
          if (err) {
            console.error("Error al detener el servidor Express:", err);
            reject(err);
          } else {
            console.log("🛑 Servidor Express detenido");
            resolve();
          }
        });
      } else {
        resolve();
      }
    });
  }

  public getApp(): express.Application {
    return this.app;
  }

  public getPort(): number {
    return this.port;
  }

  public getDevToolsManager(): DevToolsManager {
    return this.devtools;
  }
}
