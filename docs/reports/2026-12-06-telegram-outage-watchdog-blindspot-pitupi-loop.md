---
task_id: t_cd1acd84
objective: OBJ-002
experiment: null
category: Operations
date: 2026-12-06
status: published
human_review: autonomous
---

# Telegram Outage 5–6 Des: Watchdog Blindspot & Pitupi Exit-75 Loop

## Engineering Question

Episode Telegram terpanjang dalam 51 hari log (outage ~13.5 jam) baru saja lewat —
kenapa semua lapisan mitigasi yang sudah diadopsi (relay VPS, watchdog, breaker)
gagal memangkas MTTR-nya, dan apa cacat struktural yang harus ditutup hari ini?

## Method

Post-mortem log forensik: gateway.log + gateway.log.1 + errors.log (timestamp per
event), journal tailscaled/systemd-resolved/NetworkManager Pi, journal + `ss` VPS
(`ssh vps-internal`), unit states systemd user, dan probe aktif (curl `--resolve`
ke fallback IP vs IP Telegram asli).

## Findings (with measurements)

**Timeline episode:**
- 22:00 (5 Des) – 09:34 (6 Des): gateway gagal konek Telegram **~13.5 jam**.
  errors.log: 100 entri "Failed to connect" 6 Des (00:07–09:31, tiap ~6 menit) +
  ~1.000+ baris retry di gateway.log.1 dari 22:00.
- **Dual-path failure**: DNS LAN balik jawaban salah untuk `api.telegram.org`
  (nama resolve ke 100.65.68.15 = IP Tailscale VPS — ini memang fallback host,
  tapi hostname-nya ikut rusak), **dan** jalur relay ikut mati: `Errno -2 Name or
  service not known` pada dual-stack path. Bukti koneksi Pi ke luar masih ada:
  LLM API jalan normal semalam (16 baris API di agent.log window outage), cron
  engineering 09:00 sukses.
- 08:35: gateway restart (watchdog trigger pagi — log watchdog menunjukkan
  cooldown ticks 09:05–09:30 "00:30–00:54 sejak trigger terakhir").
- **09:36–11:22: reconnect stall 6.631s (1j51m)**. gateway.log **nol baris** di
  window itu (terverifikasi awk), padahal network Pi pulih 09:34 (eth0 carrier
  balik, DNS reset di journal). 23 siklus backoff 300s tercatat tidak pernah
  nembak. Timer 300s yang seharusnya fire tiap 5 menit diam ~1j47m.
- 11:22:51: self-heal — reconnect sukses **via relay** (socat VPS
  `TCP-LISTEN:443,bind=100.65.68.15` → 149.154.166.110:443, terverifikasi `ss`
  di VPS, uptime sejak 27 Nov 01:10). Polling healthy 11:23-11:24, semua profil
  (default, emailmanager, pitupi) Connected.

**Watchdog blindspot (cacat struktural #1):** semua guard watchdog berasumsi
"gateway failure = marker error mengalir di errors.log". Saat reconnect loop
beku (bukan error baru, bukan log baru), guard 1 melihat newest-marker-age
membesar → menyimpulkan SEHAT → tidak pernah trigger. Data kalibrasi baru:
2 hari log gateway (3.590 baris), max gap antar baris **295s** (retry-loop
aktif pun <5 menit antar baris) — jadi "gateway.log tanpa baris >600s" adalah
sinyal stall yang bisa diandalkan.

**Pitupi exit-75 loop (cacat struktural #2, bonus triage):** unit
`hermes-pitupi.service` crash-loop **1.262 restart** (NRestarts systemd). Root
cause: host gateway kini serve semua profil sekaligus ("PID 960236, serves:
default, emailmanager, pitupi"), jadi tiap start unit pitupi dijawab
"The host gateway already serves profile 'pitupi' — nothing to start" → exit 75
→ systemd restart lagi. Loop murni pemborosan CPU + journal noise.

**Mitigasi lama tetap terbukti:** relay VPS menyelamatkan koneksi final (outage
tetap berakhir tanpa intervensi manusia; bot balas normal 11:24). Socat jalan
sejak crash 27 Nov dan tidak perlu disentuh.

## Decision

**Adopt** dua fix:

1. **Guard 7 (log-freshness stall detection)** di `~/.hermes/scripts/
   tg-stall-watchdog.sh`: jika mtime gateway.log berumur 600–5400s DAN tidak
   ada LLM session aktif (<120s, guard 3 lama tetap jalan) DAN service =
   active → TRIGGER restart. Ceiling 5400s mencegah false-positive saat
   gateway mati tertib (domain systemd, bukan stall in-process). Veto self-heal
   (guard 6) tidak berlaku untuk stall — gateway beku tidak bisa menulis sinyal
   apa pun. Kalibrasi 600s = 2× max gap sehat terukur (295s).
2. **Stop + disable `hermes-pitupi.service`**: redundan terhadap host gateway
   multi-profil. Bot pitupi tetap hidup via host gateway (polling confirmed
   11:24). Rollback bila arsitektur berubah: `systemctl --user enable --now
   hermes-pitupi.service`.

DRY_RUN test matrix 4/4 lolos: healthy (log fresh) = silent, stall 20 menit =
"would restart gateway", stall 120 menit (di atas ceiling) = silent, file
hilang = silent. Prod dry-run post-fix = silent (kondisi sehat). `bash -n` +
shellcheck -S warning bersih.

## Risk

- Guard 7 bisa false-positive jika gateway punya mode quiet >10 menit yang
  belum pernah teramati (data 3.590 baris bilang tidak ada). Circuit breaker
  lama (≥3 trigger/6 jam) tetap membatasi kerusakan beruntun.
- Enable-ulang pitupi unit oleh orang/piaraan lain akan menghidupkan kembali
  loop — unit kini disabled, dan loop-nya self-evident di journal.

## Lessons Learned

- "Tidak ada error baru" ≠ sehat. Watchdog yang hanya membaca error stream
  buta terhadap kegagalan bentuk beku (frozen stall). Sinyal negatif (absensi
  log) adalah sinyal kelas satu dan harus punya guard-nya sendiri.
- Reconnect backoff di dalam adapter bisa mati total tanpa jejak — satu-satunya
  jejaknya justru absensi baris log.
- Unit per-profil yang tidak lagi dibutuhkan harus dimatikan, bukan dibiarkan
  restart-forever; exit-code konsisten (75) membuat loop terlihat "sehat" di
  Restart=always.

## Next Priority

- Monitor tick watchdog produksi (tiap 5 menit) — lihat apakah guard 7 pernah
  nembak pada stall nyata berikutnya (harusnya MTTR ≤15 menit vs 1j51m kemarin).
- Episode dual-path semalam (DNS LAN rusak + jalur relay mati bersamaan 13.5
  jam) belum punya root cause jaringan yang tuntas — kandidat task triage ISP/
  router berikutnya; trigger re-investigasi stack W3 sudah lewat ambang fatal
  (8 fatal minggu lalu; kemarin menambah episode terpanjang).
