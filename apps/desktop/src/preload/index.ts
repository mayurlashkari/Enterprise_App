import { contextBridge, ipcRenderer } from "electron";

/** Secure bridge exposed to the renderer via contextIsolation. */
contextBridge.exposeInMainWorld("desktop", {
  getVersion: () => ipcRenderer.invoke("app:version"),
  platform: process.platform,
});
