const { contextBridge } = require('electron');
const si = require('systeminformation');

contextBridge.exposeInMainWorld('dateApi', {
  getCurrentDate: () => {
    const today = new Date();

    const hari = today.toLocaleDateString('id-ID', {weekday : 'long'});
    const tanggal = today.toLocaleDateString('id-ID');
    const waktu = today.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    })
   
    return { hari, tanggal, waktu };
  },

  getCPUUsage: async () => {
    const load = await si.currentLoad();
    return load.currentLoad.toFixed(2) + "%";
  }
})

})
