import express, { Request, Response } from "express";
import { Server } from "http";

export class ExpressServer {
  private app: express.Application;
  private port: number;
  private server: Server | null = null;

  constructor(port = 3000) {
    this.app = express();
    this.port = port;
    this.setupMiddleware();
    this.setupRoutes();
  }

  private setupMiddleware(): void {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  private setupRoutes(): void {
    // Ruta de ejemplo
    this.app.get("/", (req: Request, res: Response) => {
      res.json({
        message: "Servidor Express funcionando correctamente",
        timestamp: new Date().toISOString(),
      });
    });

    // Ruta de ejemplo con parámetros
    this.app.get("/api/hello/:name", (req: Request, res: Response) => {
      const { name } = req.params;
      res.json({
        message: `¡Hola, ${name}!`,
        timestamp: new Date().toISOString(),
      });
    });

    // Ruta POST de ejemplo
    this.app.post("/api/data", (req: Request, res: Response) => {
      const data = req.body;
      res.json({
        message: "Datos recibidos correctamente",
        receivedData: data,
        timestamp: new Date().toISOString(),
      });
    });

    // Ruta para verificar el estado del servidor
    this.app.get("/health", (req: Request, res: Response) => {
      res.json({
        status: "ok",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
      });
    });
  }

  public start(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.server = this.app.listen(this.port, () => {
          console.log(
            `✓ Servidor Express iniciado en http://localhost:${this.port}`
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
        this.server.close((err: Error) => {
          if (err) {
            console.error("Error al detener el servidor Express:", err);
            reject(err);
          } else {
            console.log("✓ Servidor Express detenido");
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
}
