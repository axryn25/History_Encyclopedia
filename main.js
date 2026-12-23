// ═══════════════════════════════════════════
//  main.js  —  Electron Main Process
//  Starts local Express server first,
//  then loads the app from localhost:3000
// ═══════════════════════════════════════════

const { app, BrowserWindow, session } = require("electron");
const path       = require("path");
const { startServer } = require("./server");

let mainWindow;
let serverPort;

// ── Start server THEN create window ──
app.whenReady().then(async () => {

    // 1. Boot Express server
    serverPort = await startServer();
    console.log(`[electron] Server ready on port ${serverPort}`);

    // 2. Set headers for Firebase Google auth popup to work
    session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
        callback({
            responseHeaders: {
                ...details.responseHeaders,
                // Allow Firebase auth popups from localhost
                "Cross-Origin-Opener-Policy":   ["same-origin-allow-popups"],
                "Cross-Origin-Embedder-Policy": ["unsafe-none"],
            }
        });
    });

    // 3. Create the Electron window
    createWindow();

    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

function createWindow() {
    mainWindow = new BrowserWindow({
        width:    1280,
        height:   800,
        minWidth: 900,
        minHeight:600,
        backgroundColor: "#1A0E05",     // no white flash on startup
        show: false,                    // wait for content to load
        webPreferences: {
            nodeIntegration:  false,
            contextIsolation: true,
            webSecurity:      true,     // ✅ can be TRUE now — we're on localhost
        }
    });

    // ── Load from localhost instead of file:// ──
    mainWindow.loadURL(`http://localhost:${serverPort}/index.html`);
    mainWindow.setMenuBarVisibility(false);

    // Show only when fully ready — no flash
    mainWindow.once("ready-to-show", () => {
        mainWindow.show();
    });

    // ── DevTools — uncomment to debug ──
    // mainWindow.webContents.openDevTools();

    mainWindow.on("closed", () => { mainWindow = null; });
}

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
});
