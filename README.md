# Karhutla Command Center (website)

1. Buat broker (mis. HiveMQ Cloud, gratis) dan dua akun: `esp32` dan `web`.
2. Isi `config.js` dengan URL `wss://HOST:8884/mqtt`, user dan password akun web.
3. Deploy ke Vercel: unggah folder ini ke repo GitHub, lalu Add New Project (Framework: Other, tanpa build).
4. Telegram (opsional): isi Environment Variables TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID,
   ALERT_WEBHOOK_SECRET, lalu Redeploy. Di firmware isi ALERT_URL = https://DOMAIN-ANDA/api/alert.

Uji lokal: buka index.html di browser (Telegram hanya jalan di Vercel).

Keamanan: kredensial di config.js bisa dilihat pengunjung, dan siapa pun dapat memakainya untuk
mengendalikan pompa. Sebelum pompa asli dipasang, lindungi website dengan password, dan jangan
commit config.js berisi password ke repo publik.
