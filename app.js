const $ = id => document.getElementById(id);
const tombol = [...document.querySelectorAll("button[data-cmd]")];
let client, terakhir = 0, online = false;

function status(judul, ket, warna) {
  $("stJudul").textContent = judul; $("stKet").textContent = ket;
  $("status").style.setProperty("--st", warna);
}
function aktifkan() { tombol.forEach(b => b.disabled = !(client && client.connected && online)); }

function terima(topic, pesan) {
  let d;
  try { d = JSON.parse(pesan.toString()); } catch { return; }
  if (!d) return;
  if (topic === "karhutla/status") {
    online = d.online === true;
    $("alat").textContent = online ? "Online" : "Offline";
    $("pompa").textContent = online ? `Pompa ${d.pompa ? "menyala" : "mati"}, mode ${d.mode}` : "Perangkat offline";
    tombol.forEach(b => b.classList.toggle("aktif", online && b.dataset.cmd === d.mode));
    return aktifkan();
  }
  if (!Number.isFinite(d.suhu) || !Number.isFinite(d.kelembaban)) return;
  for (const k of ["suhu", "kelembaban", "co_gas", "suhu_udara", "tekanan"])
    $(k).textContent = Number.isFinite(d[k]) ? d[k] : "--";
  terakhir = Date.now();
  const jam = new Date().toLocaleTimeString("id-ID");
  document.querySelectorAll(".waktu").forEach(e => e.textContent = jam);
  if (d.suhu >= CONFIG.suhuBahaya) status("Bahaya darurat", "Suhu tanah sangat tinggi.", "#c62f1d");
  else if (d.kelembaban > CONFIG.tanahKering) status("Rawan kekeringan", "Tanah terlalu kering.", "#c46a00");
  else if (d.suhu < CONFIG.suhuAman) status("Aman", "Kondisi lahan normal.", "#2e7d46");
  else status("Siaga pemantauan", "Suhu mulai naik.", "#9a7b00");
}

if (CONFIG.url.includes("ISI_")) {
  $("broker").textContent = "Belum dikonfigurasi (isi config.js)";
} else if (!window.mqtt) {
  $("broker").textContent = "Pustaka MQTT gagal dimuat";
} else {
  client = mqtt.connect(CONFIG.url, {
    username: CONFIG.username, password: CONFIG.password,
    clientId: "web-" + Math.random().toString(16).slice(2, 10), reconnectPeriod: 4000
  });
  client.on("connect", () => {
    $("broker").textContent = "Terhubung";
    client.subscribe(["karhutla/sensor_data", "karhutla/status"], { qos: 1 });
    aktifkan();
  });
  client.on("message", terima);
  client.on("close", () => { $("broker").textContent = "Terputus, mencoba lagi"; online = false; $("alat").textContent = "Tidak diketahui"; aktifkan(); });
  client.on("error", e => $("broker").textContent = "Gagal: " + e.message);
}

tombol.forEach(b => b.onclick = () => {
  const c = b.dataset.cmd;
  if (c === "MANUAL_ON" && b.dataset.yakin !== "1") {   // klik dua kali untuk menyalakan
    b.dataset.yakin = "1"; b.textContent = "Klik lagi untuk menyalakan";
    setTimeout(() => { b.dataset.yakin = ""; b.textContent = "Nyalakan pompa paksa"; }, 3000);
    return;
  }
  client.publish("karhutla/command", c, { qos: 1 });
});

setInterval(() => {
  if (terakhir && Date.now() - terakhir > 20000)
    status("Data terputus", "Tidak ada data baru lebih dari 20 detik. Periksa perangkat.", "#687269");
}, 5000);
