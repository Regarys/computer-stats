document.addEventListener('DOMContentLoaded', () => {

  const { hari, tanggal, waktu } = window.api.getCurrentDate();

  document.getElementById('hari').innerText = hari;
  document.getElementById('tanggal').innerText = tanggal;
  document.getElementById('waktu').innerText = waktu;

  async function updateCPU() {
    const usage = await window.api.getCPUUsage();
    document.getElementById('cpu').innerText = usage;
  }

  setInterval(updateCPU, 1000);
  updateCPU();
});
