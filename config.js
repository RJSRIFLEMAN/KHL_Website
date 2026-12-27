// ISI dengan data broker Anda. File ini terbaca oleh siapa pun yang membuka website,
// jadi pakai akun khusus dashboard (subscribe sensor_data & status, publish command saja).
const CONFIG = {
  url: "wss://ISI_HOST_BROKER:8884/mqtt",   // HiveMQ Cloud: port 8884, path /mqtt
  username: "ISI_USER_WEB",
  password: "ISI_PASSWORD_WEB",
  suhuBahaya: 55,
  suhuAman: 45,
  tanahKering: 2400   // samakan dengan TANAH_KERING di firmware
};
