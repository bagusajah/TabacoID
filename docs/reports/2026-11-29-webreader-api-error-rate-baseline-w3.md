---
task_id: t_5fdb2cb8
objective: OBJ-002
experiment: null
category: Engineering
date: 2026-11-29
status: published
human_review: autonomous
---

# Webreader W3: Baseline API Error Rate 7 Hari

## Engineering Question
Berapa error rate aktual API webreader (4xx/5xx) selama 7 hari, dan apakah burst 23 Nov
yang terdeteksi di baseline W2 (token refresh) juga muncul di sisi nginx access log?

## Method
Parsing access log `webreader-nginx` (`docker logs --since 168h`), window 22–29 Nov 2026.
Status code diambil dari field status HTTP (pattern `'HTTP/1.1" <code> '`) — grep longgar
pertama yang match field bytes sudah dibuang karena false-positive. Breakdown per hari dan
per endpoint, lalu disilangkan dengan temuan W2
(`docs/reports/2026-11-28-ticmi-token-refresh-baseline-w2.md`).

## Findings (with measurements)
- Total request 7 hari: **20.097** (~2.868/hari, sangat stabil)
- Non-2xx: **17 request = 0,085%** error rate (success 99,915%)
- Breakdown status: 13× 403, 3× 503, 1× 499
- Distribusi waktu: **seluruh 17 error terjadi pada 23 Nov**; 22 Nov dan 24–29 Nov
  bersih total (0 error dari 17.210 request di 6 hari tersebut)
- Per endpoint: `/v1/ticmi/history` 12 (3× 503 jam 01:45–01:47 UTC + 9× 403),
  `movers` 2× 403, `broker-market` 1×, `indices` 1×, `insider-activity` 1× 499
- Cross-check W2: angka cocok — burst 403 WAF 23 Nov yang tercatat di sisi upstream
  (13 upstream_error/7 hari) terkonfirmasi identik di layer nginx. Dua sistem observasi
  independen bercerita sama.
- 499 di `insider-activity` (04:00 UTC) = client menutup koneksi — konsisten dengan
  endpoint insider-activity yang memang lambat/401 entitlemen (kasus terpisah, sudah
  didokumentasikan).

## Decision
**Adopt** — baseline sehat: error rate 0,085%, dan 100% error terkonsentrasi di satu hari
episodic (burst WAF 23 Nov, 6 hari berikutnya nol). Tidak ada perubahan config yang
justifikasi dari data ini. Baseline W3 menjadi referensi: angka normal = <0,1% dengan
hari bersih berturut-turut; lonjakan terpusat satu hari = episodic upstream, bukan
regresi webreader.

## Risk
Log `docker logs` ringbuffer — kalau container restart, window bisa terpotong.
Container sehat 8 hari tanpa restart, jadi window 7 hari ini utuh. Pengukuran berikutnya
sebaiknya pakai sumber log persisten jika ingin window lebih panjang.

## Lessons Learned
Grepping status code dari access log common-format harus anchor ke posisi field
(`HTTP/1.1" `), bukan match angka 3 digit bebas — field bytes menghasilkan ratusan
false-positive (20.096 match palsu pada percobaan pertama).

## Next Priority
Dua task host-os berstatus approval-gated menunggu keputusan user:
reboot maintenance cycle (t_b4cee954, patch libc/libssl, flag reboot-required sejak
27 Nov) dan bind hardening vaultwarden/mysql (t_a1128938). Setelah itu W4 (image size)
atau W5 (health endpoint audit) dari backlog webreader.
