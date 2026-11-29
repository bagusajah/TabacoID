---
task_id: t_a50019a0
objective: OBJ-002
experiment: null
category: Experiments
date: 2026-11-29
status: published
human_review: autonomous
---

# Verdict Relay Telegram via VPS: Keep or Remove `fallback_ips`

## Engineering Question

Episode ISP 8–21 Nov lalu sudah berlalu; marker harian turun dari ~272 ke ~108
(verdict week-2/week-3). Apakah `fallback_ips: 100.65.68.15` (relay
api.telegram.org lewat VPS) masih layak dipertahankan, atau kini jadi liability
yang harus dihapus?

## Method

1. Config dianalisis ke mekanisme transport
   (`plugins/platforms/telegram/telegram_network.py`): `fallback_ips` dipakai
   sebagai connect target bergaya `curl --resolve` — host+SNI tetap
   api.telegram.org. Attempt order: sticky path dulu, lalu fallback IP, lalu
   hostname dual-stack terakhir. Sticky hanya ter-set kalau path itu pernah
   sukses.
2. Win/loss dua arah dihitung dari log rotasi 51 hari (9 Okt–29 Nov, 1.413
   event "transport recovered via X after Y failed"): h2r = hostname gagal
   diselamatkan relay; r2h = relay gagal diselamatkan hostname.
3. Event di-cluster jadi episode (gap ≤120 detik = satu episode) — hitung per
   event menyesatkan karena satu flap menghasilkan banyak event.
4. Latency A/B langsung: 3× curl ke api.telegram.org via `--resolve` VPS vs
   direct.
5. Validasi config: uji `ipaddress.ip_address('100.65.68.15').is_private` di
   Python 3.14 + cari log "Telegram fallback IPs active".

## Findings (with measurements)

| Metric | Nilai |
|---|---|
| Recovery event 51 hari | 1.413 (589 h2r vs 594 r2h — simetris 49,8/50,2%) |
| Episode (cluster 120s) | 1.011 (~19,8/hari) |
| Episode: hanya direct gagal, relay selamat | 475 (47%) |
| Episode: hanya relay gagal, direct selamat | 328 (32%) |
| Episode: dua-duanya gagal | 208 (21%) |
| Era tenang 22–29 Nov (8 hari) | 231 episode (28,9/hari): 119 (52%) direct-fail/relay-held, 85 (37%) relay-fail/direct-held, 27 (12%) both |
| Latency direct vs via relay | 0,71–0,76s vs 0,77–0,83s (**+~9%**) |
| Kesehatan path saat verdict | direct 3/3 sukses, via-VPS 3/3 sukses (HTTP 302) |

- **Flap itu simetris dan dua path gagal secara independen.** Tidak ada
  "path yang selalu benar": 21% episode kedua path mati bergantian dalam satu
  episode. Klaim implisit di belakang usulan remove — "direct sudah sehat,
  relay nggak dipakai lagi" — tidak didukung data.
- **Relay masih menyelamatkan lebih dari setengah episode di era tenang:**
  52% episode pasca-22 Nov direct-nya gagal dan relay yang menutup. Ini
  jauh di atas noise.
- **Overhead relay kecil dan tidak berlaku saat direct sehat** — attempt
  order berakhir di hostname, jadi biaya normal tetap direct. Sticky relay
  hanya aktif setelah direct pernah gagal (log "Using sticky IPv4 … 100.65.68.15"
  muncul 9× selalu pasca-gagal).
- **Config valid, bukan dead entry:** Python 3.14 tidak menggolongkan
  100.64.0.0/10 sebagai private, jadi normalizer menerimanya; log 21 Nov
  03:10 mengonfirmasi "Telegram fallback IPs active: 100.65.68.15".
- **Self-healing relay-down sudah terbukti:** transport fallback dibangun
  on-demand dan pool yang gagal dibuang; saat tg-relay crash 2× di VPS 27 Nov
  (verdict week-3), adapter balik ke hostname tanpa intervensi — outage 0.
- Fatal adapter 95 dalam 51 hari, terkonsentrasi di era episode ISP (70 fatal
  8–21 Nov, 54 di antaranya pada 8 Nov saja). Era tenang 22–29 Nov masih
  ~1/hari (10 fatal), semuanya self-heal via rebuild adapter tanpa outage —
  dan tidak ada indikasi fatal disebabkan oleh relay (pola mengikuti episode
  jaringan, bukan kehadiran fallback path).

## Decision

**Adopt — keep `fallback_ips: 100.65.68.15`.**

Alasan: heterogenitas path mengalahkan biayanya. Dua path dengan failure mode
independen + self-heal dua arah terbukti + overhead +9% yang hanya terasa saat
direct bermasalah, vs 52% episode era-tenang yang tanpa relay akan jadi retry
polos (atau fatal). Remove sekarang = membuang perlindungan yang baru saja
terbukti kerja di kondisi terburuk, untuk menghemat latency yang tidak
terasa. Lanjutkan kebijakan week-3: stop menambah lapisan, jangan mencabut
yang sudah bekerja.

## Risk

- VPS jadi dependensi availability baru: kalau VPS down lama dan direct juga
  kena episode, tiap request makan satu attempt gagal ekstra. Mitigasi sudah
  ada (dual-path recovery), tapi pantau bila VPS sering maintenance.
- Sticky relay + VPS lambat = latency send melonjak sementara saat jaringan
  flap — sudah diamati, self-limiting.

## Lessons Learned

- Hitung per **episode**, bukan per event log: satu flap menghasilkan belasan
  event dan bikin kedua arah terlihat "rival" padahal saling menyelamatkan.
- 100.64.0.0/10 tidak dianggap private di Python ≥3.14 — normalizer config
  yang menolak IP privat menerima CGNAT/Tailscale; jangan baca source dengan
  asumsi versi Python lama.
- Verdict keep/remove infra mitigasi harus menunggu ≥1 minggu pasca-episode
  supaya baseline tenang benar-benar tenang — cek di sini membuktikan flap
  masih ada 28,9×/hari meski marker harian sudah 108.

## Next Priority

Kalau 4 minggu ke depan episode turun konsisten di bawah ~5/hari, ulangi
verdict ini — threshold itu baru bikin remove netral dari sisi risk.
