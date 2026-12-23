const {app,BrowserWindow,shell,Menu}=require('electron');
const path=require('path');
const HOSTS=['youtube.com','www.youtube.com','youtu.be','trends.google.com','policies.google.com'];
const openOut=u=>{try{const x=new URL(u);if(x.protocol==='https:'&&HOSTS.includes(x.hostname))shell.openExternal(x.href)}catch(e){}};
let win;
function create(){
  win=new BrowserWindow({width:1400,height:900,minWidth:900,minHeight:600,backgroundColor:'#0a0f1c',autoHideMenuBar:true,icon:path.join(__dirname,'icon.png'),
    webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true}});
  win.webContents.setWindowOpenHandler(({url})=>{openOut(url);return{action:'deny'}});
  win.webContents.on('will-navigate',(e,url)=>{e.preventDefault();openOut(url)});
  win.loadFile('index.html');
}
if(!app.requestSingleInstanceLock())app.quit();
else{
  app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
  app.whenReady().then(()=>{
    /* Giữ phím tắt sao chép, dán, thu phóng */
    Menu.setApplicationMenu(Menu.buildFromTemplate([{role:'editMenu',label:'Sửa'},{role:'viewMenu',label:'Xem'}]));create()});
  app.on('window-all-closed',()=>app.quit());
}
