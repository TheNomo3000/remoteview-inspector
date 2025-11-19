import { app, BrowserWindow } from "electron";
import path from "node:path";
import started from "electron-squirrel-startup";
import { ExpressServer } from "./server";
import { spawn, ChildProcess } from "child_process";

declare const MAIN_WINDOW_VITE_DEV_SERVER_URL: string;
declare const MAIN_WINDOW_VITE_NAME: string;

let iwdpProcess: ChildProcess | null = null;

function startIWDP() {
  const isDev = process.env.NODE_ENV === "development" || !app.isPackaged;

  let iwdpPath: string;

  if (isDev) {
    const projectRoot = path.resolve(__dirname, "..", "..");
    iwdpPath = path.join(projectRoot, "bin", "ios-webkit-debug-proxy");
  } else {
    iwdpPath = path.join(process.resourcesPath, "ios-webkit-debug-proxy");
  }

  console.log(`Starting ios-webkit-debug-proxy from: ${iwdpPath}`);

  // Configuración para simuladores iOS
  // -s especifica el socket del web inspector del simulador
  // -c configura qué puerto usar para el listing de dispositivos (null:27753)
  iwdpProcess = spawn(
    iwdpPath,
    ["-c", "null:27753,:27754-27804", "-s", "localhost:27753", "-d"],
    {
      stdio: ["pipe", "pipe", "pipe"],
    }
  );

  iwdpProcess.stdout?.on("data", (data) => {
    console.log(`IWDP stdout: ${data.toString()}`);
  });

  iwdpProcess.stderr?.on("data", (data) => {
    console.log(`IWDP stderr: ${data.toString()}`);
  });

  iwdpProcess.on("close", (code) => {
    console.log(`ios-webkit-debug-proxy exited with code ${code}`);
  });

  iwdpProcess.on("error", (err) => {
    console.error("Error starting ios-webkit-debug-proxy:", err);

    // Fallback: intentar configuración más simple
    console.log("Trying simpler configuration...");
    iwdpProcess = spawn(iwdpPath, ["-c", "null:27753", "-d"], {
      stdio: ["pipe", "pipe", "pipe"],
    });

    iwdpProcess?.stdout?.on("data", (data) => {
      console.log(`Fallback IWDP stdout: ${data.toString()}`);
    });

    iwdpProcess?.stderr?.on("data", (data) => {
      console.log(`Fallback IWDP stderr: ${data.toString()}`);
    });
  });
}

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

// Inicializar el servidor Express
let expressServer: ExpressServer;
const EXPRESS_PORT = 3000;

app.commandLine.appendSwitch("remote-allow-origins", "http://localhost:3000");

const createWindow = () => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  // and load the index.html of the app.
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`)
    );
  }

  // Open the DevTools.
  mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on("ready", async () => {
  // Iniciar el servidor Express
  try {
    expressServer = new ExpressServer(EXPRESS_PORT);
    await expressServer.start();
  } catch (error) {
    console.error("Error al iniciar el servidor Express:", error);
  }

  createWindow();
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on("window-all-closed", async () => {
  // Detener el servidor Express
  if (expressServer) {
    try {
      await expressServer.stop();
    } catch (error) {
      console.error("Error al detener el servidor Express:", error);
    }
  }

  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

app.whenReady().then(() => {
  startIWDP();
});

app.on("will-quit", () => {
  if (iwdpProcess) {
    iwdpProcess.kill();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
