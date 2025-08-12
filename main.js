const { app, BrowserWindow } = require('electron');
const path = require('path');

const createWindow = () =>{
  const win = new BrowserWindow({
    width: 400,
    height: 400,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  console.log(__dirname)
  win.loadFile('index.html');
}

app.whenReady().then(()=> {
  createWindow();
})
