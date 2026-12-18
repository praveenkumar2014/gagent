const { contextBridge } = require('electron');

// Minimal, explicit surface: no Node APIs reach the renderer.
contextBridge.exposeInMainWorld('guidesoft', {
  platform: process.platform,
  versions: {
    electron: process.versions.electron,
    chrome: process.versions.chrome,
    node: process.versions.node,
  },
  isDesktop: true,
});
