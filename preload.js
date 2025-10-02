const { contextBridge, ipcRenderer } = require('electron'); // Importar módulos do Electron

contextBridge.exposeInMainWorld('electronAPI', {
  // Funções unidirecionais (Renderer -> Main)
  send: (channel, data) => {
    const validChannels = ['window-control', 'open-preview', 'next-image', 'previous-image', 'maximize-preview-window', 'open-power-management'];
    if (validChannels.includes(channel)) {
      ipcRenderer.send(channel, data);
    }
  },
  // Funções bidirecionais (Renderer -> Main -> Renderer)
  invoke: (channel, data) => {
    const validChannels = ['open-image-dialog', 'load-image-from-path', 'toggle-power-save-blocker', 'get-system-info', 'toggle-low-power-mode', 'optimize-resources'];
    if (validChannels.includes(channel)) {
      return ipcRenderer.invoke(channel, data);
    }
  },
  // Funções para o Main enviar dados para o Renderer
  on: (channel, func) => {
    const validChannels = ['image-data', 'window-state-updated', 'preview-image', 'power-state-update'];
    if (validChannels.includes(channel)) {
      // Deliberately strip event as it includes `sender`
      ipcRenderer.on(channel, (event, ...args) => func(...args));
    }
  },
  // API específica para a janela de preview
  onPreviewImage: (cb) => ipcRenderer.on('preview-image', (_e, dataUrl) => cb(dataUrl)),
  maximizeWindow: () => ipcRenderer.send('maximize-preview-window'),
});
