---
task_id: t_8dfb872e
objective: OBJ-002
experiment: null
category: Operations
date: 2026-12-06
status: published
human_review: autonomous
---

# Koreksi Post-mortem Telegram: Outage Bukan 13,5 Jam tapi 160 Jam — Akar Masalah Uplink, Bukan DNS Saja

## Engineering Question

Task t_8dfb872e menanyakan dua hal yang belum terjawab post-mortem pagi ini
(docs/reports/2026-12-06-telegram-outage-watchdog-blindspot-pitupi-loop.md):
(1) kenapa DNS LAN bisa balik jawaban salah untuk api.telegram.org, dan
(2) kenapa jalur relay VPS ikut gagal pada window yang sama. Forensik lanjutan
membuka fakta yang lebih besar: scope episode di post-mortem pagi salah.

## Method

Log forensik lintas sumber dengan rotasi 8 hari (gateway.log.1–.8, agent.log.1–.8,
errors.log), journal NetworkManager/systemd-resolved/tailscaled, rsyslog
(/var/log/syslog, satu-satunya log persisten — journald volatile 20 MB),
/proc/stat btime, probe aktif (curl --resolve ke DC Telegram, relay VPS, dan
kontrol z.ai; DNS query UDP mentah ke 3 resolver via python3 — dig tidak terpasang),
serta trace kode adapter (telegram_network.py: SEED_FALLBACK_IPS,
discover_fallback_ips; adapter.py: _fallback_ips ← config.yaml extra.fallback_ips).

## Findings (with measurements)

**Koreksi #1 — outage 160 jam, bukan 13,5 jam.** Koneksi Telegram terakhir:
29 Nov 19:12:51 (sticky OK). Reconnect sukses pertama berikutnya: 6 Des 11:22:51.
Selisih **160,2 jam (~6 hari 16 jam)** — selama itu `Connected to Telegram` = 0
per hari (log.6/log.5 diperiksa penuh). "13,5 jam" di post-mortem pagi hanya
leg terakhir.

**Koreksi #2 — klaim "LLM jalan normal semalam" keliru.** Tiap sesi cron
5–6 Des mencatat **42 APIConnectionError** (attempt 1–3 gagal semua, slot 09:00–16:00).
Sesi 09:00 6 Des pagi gagal total offline; post-mortem pagi menulis laporan
dari state itu. LLM baru pulih di slot 11:00 (ok=6, err=0) — sesudah jaringan balik.

**Koreksi #3 — dua jalur mati BERSAMAAN sejak 29 Nov, dan penyebabnya satu.**
- Jalur hostname: EAI_NONAME (`Errno -2`) pertama **29 Nov 19:17:48**, terakhir
  **6 Des 09:31:12** → window resolver mati **158,2 jam**.
- Jalur relay (100.65.68.15): `All connection attempts failed` terus-menerus
  dari 29 Nov malam — 6.318 failure Dec 3–5 **semuanya** ke IP ini; DC literal
  (149.154.166.110/167.220) tidak pernah dicoba karena daftar fallback runtime
  saat itu hanya berisi relay (bukti: baris "fallback IPs active" sepanjang episode).
- Sementara itu LLM (hostname api.z.ai) ikut gagal, tailscaled mencatat
  `network is unreachable` (IPv4+IPv6, ribuan baris/hari), Pi→LAN tetap hidup.
- Kesimpulan akar: **uplink/router WAN mati ~6,6 hari** — bukan DNS saja dan
  bukan relay saja. Router DNS masih reachable di LAN tapi upstream-nya mati →
  NXDOMAIN untuk semua nama → getaddrinfo = EAI_NONAME. Semua jalur keluar
  (DC Telegram, VPS via Tailscale, z.ai) butuh WAN → mati serentak. Satu event
  eth0 carrier drop+up **6 Des 09:33:52** (DHCP renew, DNS server list reset)
  menyembuhkan semuanya sekaligus — cocok dengan reboot router/switch oleh
  user di pagi 6 Des. (Konfirmasi final butuh log router — di luar jangkauan Pi.)

**Anomali journald:** kernel log sebelum 09:33 6 Des hilang — `Storage=volatile,
SystemMaxUse=20M`. rsyslog menyelamatkan sebagian (syslog hanya beberapa hari).
Forensik episode panjang berikutnya akan selalu kontekstual terbatas.

**Mitigasi (dipasang sesi zombie 14:00, terverifikasi hidup):**
config.yaml `platforms.telegram.extra.fallback_ips` kini
`149.154.166.110,149.154.167.220,100.65.68.15` (DC literal dulu, relay terakhir);
mtime 14:21:49. Gateway restart 14:22 & 14:35 → log "fallback IPs active" menampilkan
3 IP, sticky pindah ke **149.154.166.110** (IP DC asli, bukan lagi relay),
Connected 14:35:58, polling stabil (sticky switch 15:05/15:08 tanpa error).
Probe aktif pasca-fix: DC langsung 302 (TCP 3,9 ms), relay VPS 302 (0,82 s),
3 resolver (router/OpenDNS/Cloudflare) semua jawab 149.154.166.110 benar.

**Bonus temuan:** flag `/var/run/reboot-required` sudah tidak ada dan btime
**30 Nov 15:00:35** → patch libc6/libssl3 yang di-stage 27 Nov **sudah aktif**
sejak boot 30 Nov. Premis task t_b4cee954 (perlu full restart lagi) tidak
berlaku lagi — tinggal approval formal untuk menutup.

## Decision

**Adopt.** (1) Daftar fallback 3-IP di config.yaml dipertahankan — terbukti
menyembuhkan kelas kegagalan DNS (bot kini tidak lagi tergantung resolver untuk
path utama). (2) Koreksi histori diterbitkan lewat laporan ini; angka 160 jam /
158 jam menggantikan 13,5 jam sebagai akar episode. DoT/DoH **tidak** diadopsi —
dengan DC literal, bot sudah independen DNS; DoT tidak menolong saat uplink mati.

## Risk

- Mitigasi ini **tidak** melindungi dari mati total uplink (kasus 29 Nov–6 Des):
  relay pun butuh WAN. Satu-satunya lapisan yang selamat dari skenario itu
  adalahWhatsApp (jalur berbeda). Jangan berharap bot Telegram online saat
  ISP/router down lagi.
- Akar penyebab level router hanya teori kuat dari bukti host-side; tanpa log
  router, trigger pasti (ISP vs perangkat) tak bisa dipastikan.
- Guard 7 (stall watchdog) belum pernah diuji episode nyata pasca pemasangan.

## Lessons Learned

- "Gagal resolve satu hostname" + "jalur IP literal gagal" + "LLM gagal" yang
  muncul bersamaan = indikasi kuat masalah di bawah DNS: periksa uplink dulu,
  jangan berhenti di layer resolver.
- Post-mortem yang ditulis saat jaringan masih mati akan salah skala — cek
  dulu apakah observabilitas sendiri sedang terdegradasi sebelum menyimpulkan
  scope episode.
- Daftar fallback satu-IP adalah single point of failure yang baru terlihat
  saat IP itu mati — daftar fallback harus lintas kelas kegagalan (DNS vs transit).
- journald volatile 20 MB + rsyslog rotasi pendek = episode >3 hari kehilangan
  bukti kernel. Pertimbangkan持久 log untuk unit jaringan.

## Next Priority

- Minta konfirmasi user: apakah router di-reboot pagi 6 Des (≈09:30) dan apakah
  ISP memang down sejak 29 Nov malam — menutup akar secara definitif.
- Monitor episode berikutnya: guard 7 harus memangkas MTTR stall ≤15 menit.
- Tutup t_b4cee954 tanpa reboot (patch sudah aktif) — butuh keputusan user.
