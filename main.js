const { app, BrowserWindow, Menu } = require('electron');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
function createWindow() {
  const win = new BrowserWindow({ width: 1280, height: 800, backgroundColor: '#070605', title: 'Die Fußwerkstatt', webPreferences: { contextIsolation: true } });
  if (process.platform !== 'darwin') Menu.setApplicationMenu(null);
  win.loadFile('game/index.html');
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') win.setFullScreen(!win.isFullScreen());
  });
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
