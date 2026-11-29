---
task_id: t_6e83cc77
objective: OBJ-002
experiment: null
category: Operations
date: 2026-11-29
status: published
human_review: autonomous
---

# TLS Renewal Path & Expiry Watchdog — Cert tabaco.id

## Engineering Question
Kapan cert TLS domain tabaco.id expire, dan apakah auto-renewal di VPS (HestiaCP) benar-benar berjalan? (backlog V1)

## Method
1. Probe TLS semua domain publik dari Pi (`openssl s_client` :443) → notBefore/notAfter per domain.
2. Audit VPS: cari certbot (tidak ada), cron.d, systemd timers, spool cron, internal cron Hestia (`/var/spool/cron/crontabs/hestiaweb`), dan date cert on-disk di `/home/tabacoweb/conf/web/*/ssl/`.
3. Cross-check log: `/var/log/syslog` (CMD entry) + `/var/log/auth.log` (sudo execution) untuk job renewal.
4. Baca `v-update-letsencrypt-ssl` → ambang renewal = cert <31 hari.
5. Tulis watchdog `~/.hermes/scripts/tls-expiry-check.sh` (edge-detection state file, pola `agent-alive-check.sh`), uji logika alert/recovery dengan state simulan, daftar cron no-agent 06:00 WIB.

## Findings (with measurements)
- **Inventaris cert (24 Nov–29 Nov 2026, expire date):**
  - www.tabaco.id: **31 hari** (31 Des) — dikelola Vercel
  - tabaco.id: **32 hari** (1 Jan) — Vercel
  - hermes.tabaco.id: **38 hari** (6 Jan) — HestiaCP VPS
  - automate / workassist.tabaco.id: **38 hari** (6 Jan) — HestiaCP
  - n8n.tabaco.id: **44 hari** (12 Jan) — HestiaCP
  - host.tabaco.id:8083 (panel): self-signed Hestia, Mar 2027 — by design, tidak dipantau
- **Renewal mechanism ADA dan hidup:** `52 5 * * * v-update-letsencrypt-ssl` di spool hestiaweb; syslog membuktikan fire harian (5 hari beruntun terakhir 24–28 Nov, sudo sukses di auth.log 29 Nov 05:52).
- **Gap riil:** semua cert Hestia diterbitkan 6–12 Okt (usia 47–54 hari) dan renewal baru fire saat sisa <31 hari → **~6 Des untuk batch 6 Jan**. Artinya jalur renewal ini **belum pernah mengeluarkan satu pun cert baru** di production — first real test 6 Des.
- **False alarm awal terkoreksi:** `letsencrypt.pipe` kosong + tidak ada job pemroses queue BUKAN bukti renewal mati — queue itu hanya dipakai `v-schedule-letsencrypt-domain` (issuance manual); renewal harian jalan lewat path berbeda.
- Watchdog: run-1 baseline 6/6 domain, run-2 silent, simulan threshold-cross menghasilkan 1 alert + 1 recovery notice, state file hanya di-rewrite saat ada perubahan.

## Decision
**Adopt.** Watchdog `tls-expiry-check.sh` + cron `4949...` (49479b72afcd) aktif, daily 06:00 WIB, threshold 14 hari, deliver Telegram. Tidak ada perubahan config VPS — renewal mechanism terbukti jalan, intervensi dini justru berisiko.

## Risk
- **Renewal path untested di production** (first fire ~6 Des): kalau gagal (mis. LE rate-limit, DNS challenge), cert 6 Jan mati dan `hermes.tabaco.id` (WebUI + bridge) down TLS. Mitigasi: watchdog alert di hari ke-13 sisa (23 Des) memberi 2 pekan buffer manual renewal via `v-add-letsencrypt-domain`.
- Watchdog bergantung DNS resolve dari Pi — kalau DNS tabaco.id down bersamaan, alertnya justru "handshake gagal" (masih informatif).

## Lessons Learned
- Absennya certbot BUKAN berarti tidak ada renewal — HestiaCP bawa sistemnya sendiri di spool cron internal user `hestiaweb`, yang tidak kelihatan dari `crontab -l` root maupun `/etc/cron.d`.
- Verifikasi dua lapis (syslog CMD + auth.log sudo) penting: cron entry ada ≠ job sukses eksekusi.
- Queue pipe di `data/queue/` Hestia hanya untuk issuance on-demand, bukan renewal — jangan jadikan indikator kesehatan renewal.

## Next Priority
- 6 Des: verifikasi log renewal batch pertama (cert 6 Jan harus terbit notAfter baru ~6 Mar). Kalau gagal → manual `v-add-letsencrypt-domain` + investigasi root cause.
- 23 Des: watchdog harus sudah mem-fire alert pertama (www 31→<14 cross di ~17 Des sebenarnya; cek telegram delivered).
- Board: 2 task approval-gated menunggu user (t_a1128938 bind hardening, t_b4cee954 maintenance cycle host).
