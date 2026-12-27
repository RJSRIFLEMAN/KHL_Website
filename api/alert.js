// Notifikasi Telegram. Env Vercel: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, ALERT_WEBHOOK_SECRET
export default async function handler(req, res) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat, ALERT_WEBHOOK_SECRET: secret } = process.env;
  if (req.method !== "POST") return res.status(405).json({ error: "POST saja" });
  if (!token || !chat || !secret) return res.status(503).json({ error: "Telegram belum dikonfigurasi" });
  if (req.headers.authorization !== `Bearer ${secret}`) return res.status(401).json({ error: "Tidak diizinkan" });
  const { suhu, kelembaban, lokasi } = req.body || {};
  const text = `🔥 BAHAYA KARHUTLA\nLokasi: ${String(lokasi ?? "-").slice(0, 60)}\nSuhu tanah: ${Number(suhu)} °C\nKelembaban (ADC): ${Number(kelembaban)}`;
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text })
  });
  res.status(r.ok ? 200 : 502).json({ ok: r.ok });
}
