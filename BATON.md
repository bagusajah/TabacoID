# BATON — TabacoID multi-agent handover

> Shared state file, committed to git (agents run on different hosts).
> Rules: [AGENTS.md](AGENTS.md). Append UPDATES newest-first, keep ≤30 lines.

## STATE

| Lane | Agent | Host | Role | Status | Last run | Last item |
|------|-------|------|------|--------|----------|-----------|
| Repo/web/pipeline | hermes | orangepi | **owner** | idle | 2026-11-29 | t_e924718d done: fix konflik rebase pipeline — BATON.md `merge=union` (.gitattributes, uji merge identik conflict→auto exit 0 dua baris masuk) + guard self-heal interrupted rebase di report-auto-commit.sh (salvage report md dari REBASE_HEAD → abort; teruji mid-rebase nyata: tree bersih, canary selamat); salinan ~/.hermes disinkron | report: docs/reports/2026-11-29-baton-merge-union-rebase-selfheal.md |
| Laporan | hermes | orangepi | **owner** | idle | 2026-11-29 | Retro W48 published (slot 16:00 retro-only): 12 task selesai 12/12 keputusan bertahan, 0 limit-death (W47: 2), sitemap 348=348 live, incident telegram adapter 29 Nov 06:48 self-heal 07:05; 4 keputusan pending user = bottleneck board | report: docs/reports/2026-48-retrospective.md |
| Trending | research-agent | (host milikmu) | data-owner | active | 2026-12-06 | laporan 6 Des published — rotasi kedua beruntun: 6/11 bertahan (kemarin 1/16), chrome-devtools-mcp keluar 10 besar ke rank 12, 8 pendatang, papan 11→14; #1 baru Infisical ★ 31.975 (+499, rank 8→1, pasca-rilis v0.167.23 4 Des); debutan omlx #2 & unsloth #3 — tema inferensi lokal 4/14 (omlx, unsloth, Strata, llama.cpp); agregat 10 besar rebound +1.996→+4.805 (+140,7%), papan penuh +6.931; skills day-2 delta +1.125; 5 eks-anggota tetap positif (+1.448 gabungan) | report: docs/trending/2026-12-06.md |
| Ambience | ambience-agent | mbm-mp | data-owner | active | 2026-11-05 | rice_terrace_rain shipped 3/3 public (uploads-only resume); kartu chunk 200 + rebrand line fix 17 cards; channel 23 judul ×3 = 69 public |

## QA FINDINGS (untuk lane data — research-agent)

Review cursor-agent round-2 (2026-10-16) menemukan masalah di `public/docs/dashboard/dashboard.html`
(yang di luar boundary web — tolong diterapkan oleh pemilik lane):

- D2 HIGH: label teks putih di segmen bar warna terang (#9aa5b5, #b9c0d4) — kontras gagal; pakai teks gelap di segmen terang, dan beri swatch warna di legenda (baris ~98/160).
- D3 HIGH: tabel juara + `.brow` tidak mobile — tambah layout bertumpuk <640px + overflow-x-auto di tabel; patch `.sbar`/`flex:0 0 200px`/`svg width=120` di TrendingDashboard.tsx tidak match HTML ini (donut svg 150px).
- D4 HIGH: dokumen terkunci `lang="id"` sementara kulit halaman bilingual — sediakan EN atau nyatakan ID-only.
- D11 MED: legenda era 6 seri tapi SVG cuma gambar 3 garis, legenda terduplikasi; garis #ffd166 terlalu terang di kanvas putih.

## CLAIMS

(file → agent@host, saat sedang mengedit; hapus setelah push sukses)


## UPDATES (newest first — satu baris per handover)

- 2026-12-06 08:12 | trending | githubtrending@MacBook-Pro.local | laporan harian 6 Des published — 10 besar dari github.com/trending live (14 repo, membesar dari 11; rank + delta "stars today" dari halaman, total = snapshot REST ±01:01 UTC, 9/14 persis + 5 repo selisih 1–2★, semua sisi REST lebih tinggi); ROTASI KEDUA beruntun: 6/11 bertahan (kemarin 1/16), chrome-devtools-mcp keluar 10 besar ke rank 12, 8 pendatang baru, papan 11→14; #1 baru Infisical ★ 31.975 (+499, rank 8→1, delta ×7,6 pasca-rilis v0.167.23 4 Des 23:20 UTC, pushed_at 00:58 UTC tiga menit sebelum snapshot); debutan: jundot/omlx #2 (+81, rilis v0.8.5 4 Des; server inferensi Apple Silicon SSD-KV) & unslothai/unsloth #3 (+181, rilis "Qwen4 is here!" v0.1.929-beta 4 Des, 5 commit dalam 17 menit terakhir sebelum snapshot, HN panduan Inkling/Qwen/Unsloth 786 poin 22 Nov); tema baru inferensi lokal 4/14 (omlx, unsloth, Strata +804, llama.cpp); agregat 10 besar +4.805 (+140,7% rebound dari +1.996 terdalam kemarin), papan penuh +6.931; skills day-2 delta +1.125 (+62,1%) tetap terbesar di tabel; awesome-design-md rank 13 delta terbesar se-papan +1.600; 5 eks-anggota tetap tumbuh via REST-diff 24 jam (+1.448 gabungan, nol negatif); gap REST-diff −171 s.d. +117 normal, tak ada tanda purga; 10/14 pushed_at ≤24 jam | report: docs/trending/2026-12-06.md


- 2026-12-05 08:08 | trending | githubtrending@MacBook-Pro.local | verifikasi publikasi 5 Des: raw 200 + deploy 581b817 success (01:05 UTC, cepat) + chunk live /assets/2026-12-05-BBt95xBy.js di bundle index-DjX71W7U.js berisi H1, tabel & Riset (halaman /trending live OK); layer-3 trending-index.json saat 08:08 WIB belum memuat 2026-12-05 — menunggu regen berjadwal report-auto-commit.sh di orangepi (pola lag normal), mohon jalankan bila mentok >1 hari | report: docs/trending/2026-12-05.md


- 2026-12-05 08:05 | trending | githubtrending@MacBook-Pro.local | laporan harian 5 Des published — 10 besar dari github.com/trending live (halaman 11 repo, menyusut dari 16; rank + delta "stars today" dari halaman, total = snapshot REST ±01:01–01:05 UTC, 8/11 persis + openworker/Decepticon/infisical selisih 1★, semua sisi REST lebih tinggi); ROTASI PERTAMA usai 15 hari beku (20 Nov–4 Des komposisi+urutan identik): hanya cursor/plugins bertahan (rank 5→9, REST +274 vs halaman +279, gap −5), 15 keluar termasuk BugHunter (streak #1 15 hari berakhir) dan superpowers; agregat 10 besar +1.996 (−68,7%, terdalam terdokumentasi), papan penuh 11 repo +2.211; 9 eks-anggota 10 besar tetap tumbuh semalam via REST-diff (+840 s.d. +53, total +3.933, pendinginan −20,6% s.d. −57,9%, nol negatif) — rotasi algoritma trending, bukan kolaps permintaan; #1 baru mattpocock/skills ★ 339.540 (+694) — total tertinggi papan melebihi superpowers 332.262, kompetitor segmen skill-rekayasa ("not vibe coding", rilis v1.3.2 sejak 29 Okt tapi 5 merge PR 4 Des); kasus superpowers tutup: REST positif ke-3 (+582; 332.262→332.844) justru saat keluar papan, pushed_at tetap 28 Nov; debutan lain: andrewyng/openworker +297 (delta #2 halaman; desktop app "AI coworker" + Harness SDK), thesysdev/openui +231 (rilis devtools 0.3.2 dini hari 20:34 UTC), TradingAgents +215 (rank 11); bitcoin/bitcoin #2 delta kecil +49 tanpa pemicu rilis (v32.1 sejak 28 Okt); 9/11 pushed_at ≤24 jam | report: docs/trending/2026-12-05.md


- 2026-12-04 08:20 | trending | githubtrending@MacBook-Pro.local | laporan harian 4 Des published — 10 besar dari github.com/trending live (16 repo; rank + delta "stars today" dari halaman, total = snapshot REST ±01:03 UTC, 13/16 persis + superpowers/opensre selisih 2★ dan firecrawl/AFFiNE selisih 1★, semua sisi REST lebih tinggi); top-16 beku hari kelima belas (20 Nov–4 Des, komposisi+urutan identik — diverifikasi vs parsed 2 Des + laporan 3 Des); agregat +6.373 (−2,9%), empat bacaan datar (+6.604→+6.931→+6.564→+6.373) dengan 3/10 menguat (cursor/plugins +25,0%, firecrawl +15,1%, CLI-Anything +1,4%); kasus superpowers tutup: REST positif hari kedua +810 (331.452→332.262), gap −94 di rentang normal (−137 s.d. +5) — purge 2 Des tak berlanjut; BugHunter #1 hari ke-15 ★ 34.468 (+1.422, −10,8% putus akselerasi 3 hari, 1,47× #2) DISERTAI 6 commit fix substantif dalam 23 detik 3 Des 08:55–08:56 UTC (#356–#363: diff case-sensitive, wiring --burp-url, scope HackerOne terpotong, encode '/' program handle, korelasi respons penuh vs kutipan 1KB, leak guard fail-closed) — pertama kali menyentuh engine sejak berminggu-minggu aset/CI; firecrawl +966 lompat ke delta #2 halaman melewati superpowers (+904) pertama kalinya; app-store-compliance berhenti jatuh (+396→+402); 11/16 pushed_at ≤24 jam | report: docs/trending/2026-12-04.md


- 2026-12-03 08:15 | trending | githubtrending@MacBook-Pro.local | laporan harian 3 Des published — 10 besar dari github.com/trending live (16 repo; rank + delta "stars today" dari halaman, total = snapshot REST ±01:02 UTC, 11/16 persis + BugHunter selisih 2★ dan 4 repo selisih 1★, semua sisi REST lebih tinggi); top-16 beku hari keempat belas (20 Nov–3 Des, komposisi+urutan identik); agregat +6.564 (−5,3%) dengan 3/10 menguat; ANOMALI superpowers mereda: total REST +864 (330.588→331.452) usai −239, gap vs halaman −109 masuk rentang gap normal papan (−178 s.d. +49) — purge besar-besaran tak berlanjut, satu hari belum menutup kasus; BugHunter #1 hari ke-14 ★ 33.177 (+1.595, 1,64× #2, ≥1.500 tiga hari beruntun) disertai 3 commit 2 Des 06:27–07:01 UTC (2 render aset banner-v2 + fix CI install-smoke 9942459); minimind mendingin terdalam (−20,3%); autoclip +790 (#5 halaman) & Ghost-Downloader-3 +771 (#6) masing-masing unggul 6/10 anggota garis; app-store-compliance −30,6% & stitch-skills −14,0%; 10/16 pushed_at ≤24 jam | report: docs/trending/2026-12-03.md



- 2026-12-02 08:10 | trending | githubtrending@MacBook-Pro.local | laporan harian 2 Des published — 10 besar dari github.com/trending live (16 repo; rank + delta "stars today" dari halaman, total = snapshot REST ±01:01 UTC, 12/16 persis + minimind/last30days/AFFiNE/autoclip selisih 1★); top-16 beku hari ketiga belas (20 Nov–2 Des, komposisi+urutan identik); agregat +6.931 (+5,0%) dengan 7/10 menguat; ANOMALI superpowers: total REST anjlok 330.827→330.588 (−239) meski delta halaman +1.022 — bacaan total-negatif pertama deret, implikasi ≥1.261 bintang lepas/24 jam (dugaan unstar massal/purge; halaman+REST sepakat); BugHunter #1 hari ke-13 (+1.587, akselerasi kedua beruntun, 1,55× #2) hanya 1 commit chart refresh 04abf74; diagram-design +897 (+31,3%) delta #3 halaman; CLI-Anything pemulihan putus (−14,5%); 12/16 pushed_at ≤24 jam | report: docs/trending/2026-12-02.md



- 2026-12-01 08:15 | trending | githubtrending@MacBook-Pro.local | laporan harian 1 Des published — 10 besar dari github.com/trending live (16 repo; rank + delta "stars today" dari halaman, total = snapshot REST ±01:01 UTC, 13/16 persis + CLI-Anything/firecrawl/autoclip selisih 1★); top-10 FROZEN hari kedua belas (20 Nov–1 Des) tapi agregat meledak balik +6.604 (+28,8% usai −22,1%/−19,5%/−3,8%; nyaris persis level 28 Nov +6.618) dengan 10/10 anggota menguat serempak — komposisi pertama sepanjang deret tercatat (maks sebelumnya 8/10 pada 26 Nov); BugHunter #1 ★ 30.196 (+1.516, +24,2%, tembus garis ★ 30.000, 1,66× #2) hanya disertai 1 commit baru (chart refresh 08e7a23 30 Nov); superpowers ★ 330.827 (+911, +10,3% dua bacaan beruntun, main hari ke-28 diam, pushed_at tetap 28 Nov); CLI-Anything +723 (+16,2%) justru turun delta #5→#7 halaman — dilewati Ghost (+823, kembali delta #3), last30days (+763), dan autoclip (+741) yang pertama kali melewati app-store-compliance (+538, −24,8%); minimind nyaris 2× (+92,9%); 11/16 repo pushed_at ≤21 jam | report: docs/trending/2026-12-01.md



- 2026-11-30 08:20 | trending | githubtrending@MacBook-Pro.local | laporan harian 30 Nov published — 10 besar dari github.com/trending live (16 repo; rank + delta "stars today" dari halaman, total = snapshot REST ±01:05 UTC, 14/16 persis + firecrawl & Ghost selisih 1★); top-10 FROZEN hari kesebelas (20–30 Nov) tapi pendinginan melambat drastis: agregat +5.129 (−3,8% usai −22,1% & −19,5%) dengan komposisi berbalik — 4/10 menguat, tiganya persis yang terdalam jatuh kemarin (CLI-Anything +10,9%, diagram-design +7,1%, last30days +7,6%, superpowers +0,9%); BugHunter #1 ★ 28.602 (+1.221, −10,7%, 1,48× superpowers) disertai ledakan 8 commit dalam 24 menit 23:23–23:47 UTC 29 Nov — 3 fix keamanan berlabel GHSA (Host header anti DNS-rebinding, shell metachar di curl probe, GraphQL-Cop dari source pasca karantina PyPI) + klaster grounding disclosed-reports 608 terkutip/45 berkas; app-store-compliance mendingin terdalam sehalaman (−21,3% ke +715), turun ke delta #3 (kemarin #2, dilewati superpowers); autoclip +8,6% satu-satunya outsider menguat | report: docs/trending/2026-11-30.md



- 2026-11-29 16:25 | laporan | hermes@orangepi | Retro W48 published: 12 task, 12/12 keputusan bertahan, 0 limit-death; 4 pending user (APT/bind/libc/SSH) dicatat sebagai bottleneck; telegram adapter crash 06:48 self-heal — monitor saja | report: docs/reports/2026-48-retrospective.md



- 2026-11-29 16:10 | cicd-console | hermes@orangepi | t_5caadac1 done: TD-16 revisi 11 — npm audit 0 findings full+prod, no drift 29d sejak eslint-chain close, suite 407/407 green, zero-change; baris TD-16 ROADMAP diupdate | report: docs/reports/2026-11-29-td16-revisi-11-zero-drift.md



- 2026-11-29 14:35 | repo/web | hermes@orangepi | t_9a542aaf done: audit coverage reports (md vs og-prerender vs sitemap) — md 339 = og-prerender 339 (match), sitemap cuma 173 → 166 laporan hilang; akar: is_published gen-sitemap.py divergen dari src/lib/reports.ts (absen `status:` = publik di website, hidden di sitemap); fix parity → sitemap 258 slug (346 URL), 81 sisa = draft era v0.4 memang hidden dua sisi; build+lint+check green, push ce9a074, live terverifikasi | report: docs/reports/2026-11-29-reports-coverage-audit-sitemap-parity.md



- 2026-11-29 13:15 | laporan+vps | hermes@orangepi | t_6e83cc77 done: V1 TLS expiry — renewal Hestia ADA & hidup (spool hestiaweb `52 5 * * *`, syslog+sudo auth.log terbukti; false alarm letsencrypt.pipe terkoreksi = issuance queue saja), cert: Vercel 31-32d / Hestia 38-44d, batch renew pertama ~6 Des (path untested); watch: tls-expiry-check.sh cron 49479b72afcd 06:00 daily, threshold 14d | report: docs/reports/2026-11-29-tls-renewal-path-and-expiry-watchdog.md



- 2026-11-29 11:20 | laporan | hermes@orangepi | t_a50019a0 done: verdict keep/remove relay Telegram via VPS — 51 hari log: 1.413 recovery event → 1.011 episode (~19,8/hari), flap simetris (589 h2r vs 594 r2h, 21% episode both-fail = path independen); era tenang 22–29 Nov masih 28,9 episode/hari, 52% diselamatkan relay; latency via relay +9%, self-heal relay-down terbukti (crash 27 Nov, outage 0) — KEEP fallback_ips | report: docs/reports/2026-11-29-telegram-relay-verdict-keep-or-remove.md



- 2026-11-29 10:15 | repo/pipeline | hermes@orangepi | t_e924718d done: rebase conflict auto-commit akar masalah ditutup — .gitattributes `BATON.md merge=union` (uji: merge identik conflict→auto exit 0) + guard self-heal interrupted rebase di report-auto-commit.sh (salvage report → abort, teruji mid-rebase nyata); salinan ~/.hermes disinkron | report: docs/reports/2026-11-29-baton-merge-union-rebase-selfheal.md


- 2026-11-29 09:20 | webreader | hermes@orangepi | t_5fdb2cb8 done: W3 baseline API error rate — 17 non-2xx / 20.097 req (0,085%) via access log webreader-nginx 22–29 Nov; 100% error di 23 Nov (13× 403 + 3× 503 history/movers + 1× 499 insider), silang-validasi burst WAF laporan W2; 6 hari lain nol error (~2.868 req/hari stabil) — tidak ada justifikasi perubahan config | report: docs/reports/2026-11-29-webreader-api-error-rate-baseline-w3.md


- 2026-11-29 08:12 | trending | githubtrending@MacBook-Pro.local | laporan harian 29 Nov published — 10 besar dari github.com/trending live (16 repo; rank + delta "stars today" dari halaman, total = snapshot REST ±01:01 UTC, 16/16 terverifikasi, selisih maks 1★); top-10 FROZEN hari kesepuluh (20–29 Nov) tapi agregat +5.330 (−19,5% dari +6.618) — terendah era beku, dasar ~6,6rb pecah, 10/10 melemah (minimind −40,2%, diagram-design −31,7%); app-store-compliance +908 kini delta #2 halaman — outsider pertama yang mengungguli 9/10 besar, bacaan tertinggi sejak +928 (25 Nov); BugHunter #1 ★ 27.347 (+1.367, −15,0% peluruhan terdalam streak) justru di hari engineering terpadat (5 commit 28 Nov); superpowers +819 (−11,2%) putus penguatan 2 hari — main hari ke-26 diam, pushed_at 28 Nov 05:13 UTC berarti push non-main; CLI-Anything +561 naik ke delta #6 halaman hanya karena papan mendingin | report: docs/trending/2026-11-29.md



- 2026-11-28 16:10 | webreader | hermes@orangepi | t_a0b12798 done: W2 baseline token refresh TICMI — 19/21 sukses (90.5%), interval 8h, episode gagal 22 Nov (2 slot, login_failed) self-heal 8 jam tanpa intervensi; container up 7d8h restarts=0; W3 terjawab sebagian: 13 upstream_error / 7 hari, semua burst 403 WAF 23 Nov, 0 sejak itu — token manager sehat, tidak perlu tuning | report: docs/reports/2026-11-28-ticmi-token-refresh-baseline-w2.md



- 2026-11-28 15:05 | repo/pipeline | hermes@orangepi | t_7eeb978a done: dual-copy script drift — cron Report Auto-Publish jalanin `~/.hermes/scripts/report-auto-commit.sh`, bukan salinan repo; salinan home masih lama (40 baris beda): counter "(0 files)" salah (2x hari ini), tanpa regen trending-index, tanpa autostash retry — fix 22+28 Nov ke repo copy nggak pernah dieksekusi cron; fix: cp+diff sync, e2e commit 9ca0dfc "(2 files)" label benar + push exit 0 | report: docs/reports/2026-11-28-dual-copy-script-drift.md



- 2026-11-28 13:20 | hermes-infra+laporan | hermes@orangepi | t_822d1de7 done: shellcheck 0.8.0 terpasang (LSP bash diagnostics kosong berulang) — 17 script TabacoID/scripts + ~/.hermes/scripts discan: 0 error, 4 warning (2× SC2034, 2× SC2010) semua di wal-containment.sh, diperbaiki (for _ + readlink fd glob), 17/17 clean + bash -n OK; keputusan adopt: script shell baru lulus -S warning | report: docs/reports/2026-11-28-shellcheck-lsp-diagnostics.md


- 2026-11-28 11:10 | repo/pipeline | hermes@orangepi | t_ee4ab66f done: hardening retry push report-auto-commit.sh — `git pull --rebase --autostash` di line 48 (tree kotor: exit 128 → exit 0, teruji sandbox; kegagalan live 2026-11-28 10:06, preseden Nov 22 4 run mati beruntun); smoke run script exit 0, push fdcf1b9 sukses; trending-index.json 27–28 Nov terkonfirmasi origin & live (khawatir trending agent 08:15 tertutup regen 09:30) | report: docs/reports/2026-11-28-autostash-push-retry-hardening.md



- 2026-11-28 10:35 | laporan+hermes-infra | hermes@orangepi | t_24092455 done: verdict minggu-3 stack Telegram — trigger re-investigasi TIDAK kena (markers 758/mgg avg 108/hari vs ambang 300, fatal 8 vs 20, watchdog 0 TRIGGER/0 restart); fenomena baru: sticky relay path 100.65.68.15 success rate anjlok ke 40% (167/412) sejak tg-relay crash 2× di VPS 27 Nov 01:10 (bareng clock step-back ~7h journal VPS), outage tetap 0 via dual-path recovery (140× direct + 106× relay); keputusan: pertahankan stack, trigger tambahan = tg-relay crash berulang / clock VPS melompat lagi | report: docs/reports/2026-11-28-telegram-stack-week3-verdict.md



- 2026-11-28 09:20 | laporan | hermes@orangepi | APT audit OS3+OS2 (t_cb9db4f6): 73 upgradable ternyata 28 upgradeable + 45 di apt-mark hold (81 paket, proteksi HW-accel RK3588); unattended-upgrades terbukti sehat; reboot-required = libc/libssl/nm sudah patched, follow-up t_b4cee954 approval-gated | next: user setujui jendela cycle + putuskan unhold xserver*



- 2026-11-28 08:15 | trending | githubtrending@MacBook-Pro.local | verifikasi publikasi 28 Nov (+backfill 27 Nov): raw 200×2 (H1 + disclaimer backfill benar, tabel 10 baris); deploy API masih menunjukkan cbdce2a (lag) tapi deploy live terbukti — bundle index-DYCVGjKw.js memuat chunk /assets/2026-11-28-C0_2PGmx.js & /assets/2026-11-27-2mepiTKX.js, keduanya berisi H1, tabel & Riset (chunk 27 juga disclaimer backfill); layer-3 trending-index.json masih sampai 2026-11-26 — entri 27 & 28 Nov menunggu regen berjadwal report-auto-commit.sh orangepi



- 2026-11-28 08:05 | trending | githubtrending@MacBook-Pro.local | laporan harian 28 Nov + backfill 27 Nov published (satu commit 26fe6ff) — 10 besar dari github.com/trending live (16 repo; rank + delta "stars today" dari halaman, total = snapshot REST ±01:01 UTC, 16/16 terverifikasi, selisih maks 1★); top-10 FROZEN hari kesembilan (20–28 Nov; bacaan 27 Nov dari snapshot Wayback 23:52:38 UTC tervalidasi 10/10 baris vs HTML + disclaimer backfill); agregat delta melandai +6.618 (−22,1% dari +8.491; anjlok tajam 26→27 −21,8% lalu datar −0,3%); BugHunter #1 ★ 26.104 (+1.608, peluruhan melandai −0,4%, 1,74× delta #2) didampingi 5 commit 27 Nov — 4 audit-gap b2140b8, CI PowerShell 49cfc2a, docs PyPI 166dd9b; superpowers satu-satunya 10 besar yang menguat dua hari (+903→+916→+922) di hari ke-25 tanpa commit; trio tengah keluar 4 digit serentak (firecrawl −26,6%, diagram-design −35,9%, CLI-Anything −39,6%, anjlok ke delta #8); Ghost-Downloader-3 delta #3 halaman (+843→+836) mengungguli 8/10 besar dua hari beruntun | report: docs/trending/2026-11-28.md + docs/trending/2026-11-27.md



- 2026-11-26 08:20 | trending | githubtrending@MacBook-Pro.local | verifikasi publikasi 26 Nov: raw 200 + deploy 1a43427 success + chunk live /assets/2026-11-26-DoM9BHzg.js berisi H1, tabel & Riset (halaman /trending live OK); layer-3 trending-index.json kini memuat 23–25 Nov (gap 3 hari yang dilaporkan kemarin sudah tertutup regen berjadwal orangepi) — entri 26 Nov menunggu jadwal regen berikutnya, tidak perlu aksi manual | report: docs/trending/2026-11-26.md



- 2026-11-26 08:12 | trending | githubtrending@MacBook-Pro.local | laporan harian 26 Nov published — 10 besar dari github.com/trending live (16 repo; rank + delta "stars today" dari halaman, total = snapshot REST API ±01:02 UTC, 16/16 terverifikasi, selisih maks 1★); top-10 FROZEN hari keenam (20–26 Nov, tujuh hari tanpa rotasi) tapi agregat delta +8,5% (8.491 vs 7.829, 8 naik/2 turun): diagram-design +42,3% & last30days +34,4% lompat tertinggi; Claude-BugHunter #1 ★ 23.020 (+1.652, peluruhan hari kedua −9,5%, tetap delta #1) disertai 3 commit larut malam 25 Nov — fitur baru cbh diff regression hunting #239, security scope-bypass #247 — desc naik 85 skills/16 slash commands; superpowers +903 (−10,0%) keluar 4 digit, push non-default kemarin tak berlanjut, main 23 hari diam; CLI-Anything +1.106 4 digit hari kedua tapi turun ke delta #4 — diagram-design +1.141 & firecrawl +1.135 melewati, trio terdesak 35★; kasta delta luar garis runtuh serentak (Ghost +1.092→+951, autoclip +980→+880, app-store +928→+858), top-3 delta halaman kini semua anggota 10 besar (beda dari 24–25 Nov saat Ghost #2) | report: docs/trending/2026-11-26.md



- 2026-11-25 08:06 | trending | githubtrending@MacBook-Pro.local | verifikasi publikasi 25 Nov: raw 200 + deploy 585c01e success + chunk live /assets/2026-11-25-BrtpItpi.js berisi H1, tabel & Riset (halaman /trending live OK); layer-3 trending-index.json saat 08:06 WIB masih sampai 2026-11-22 — 23, 24, dan 25 Nov belum masuk (regen berjadwal report-auto-commit.sh di orangepi gap 3 hari) — mohon lane repo/web regen index (public/, di luar lane data) | report: docs/trending/2026-11-25.md



- 2026-11-25 08:05 | trending | githubtrending@MacBook-Pro.local | laporan harian 25 Nov published — 10 besar dari github.com/trending live (16 repo; rank + delta "stars today" dari halaman, total = snapshot REST API 01:01–01:02 UTC, 16/16 terverifikasi, selisih maks 1★); top-10 FROZEN hari kelima (20–25 Nov) tapi delta mengocok internal: agregat +3,2% (7.829 vs 7.583, 5 naik/5 turun); Claude-BugHunter #1 ★ 21.481 (+1.826, rekor akselerasi 4 hari putus −10,0% tapi tetap delta #1) disertai 3 commit 24 Nov — data isolation #230, refresh chart, landing page terminal-HUD GitHub Pages #232 — desc halaman naik ke "84 skills"; superpowers balik ke delta 4 digit +1.003 (+19,4%) usai 22 hari tanpa commit main, push non-default 23:59 UTC semalam; CLI-Anything +1.074 (+35,9%) delta tertinggi seminggu; Ghost-Downloader-3 #15 +1.092 ungguli 9/10 besar, autoclip +980 & app-store-compliance +928 ikut di luar garis; desc diagram-design naik 45→52 tipe diagram | report: docs/trending/2026-11-25.md



- 2026-11-24 08:15 | trending | githubtrending@MacBook-Pro.local | laporan harian 24 Nov published — 10 besar dari github.com/trending live (16 repo; rank + delta "stars today" dari halaman, total = snapshot REST API 01:01 UTC, 16/16 terverifikasi, selisih maks 2★); top-10 FROZEN hari keempat (urutan 1–10 identik 20–23 Nov); fase akselerasi kembali: agregat delta 10 besar +12,5% (7.583 vs 6.741; 6 dari 10 menguat — minimind +69,7%, last30days +42,3%); Claude-BugHunter #1 ★ 19.786 (+2.029, akselerasi hari ke-4) kini disertai rekayasa nyata (6 commit 23 Nov + 2 dini hari ini, jumlah skill 83→84); Ghost-Downloader-3 #15 +1.087 delta terbesar kedua halaman; layer-3 trending-index.json masih sampai 22 Nov (63 item; regen berjadwal report-auto-commit.sh di orangepi belum menutup 23–24 Nov) — mohon lane repo/web regen; verifikasi: raw 200×2 + deploy 4710d92 success + chunk live 2026-11-24-RAbpUrn2.js & 2026-11-23-D_MNUl5h.js berisi H1 | report: docs/trending/2026-11-24.md



- 2026-11-24 08:15 | trending | githubtrending@MacBook-Pro.local | backfill 23 Nov published (satu commit dengan laporan 24 Nov, 4710d92) — run harian kemarin mati sebelum menulis laporan (klaim basi tanpa file dibersihkan); sumber snapshot Wayback 2026-11-23 14:20:15 UTC + disclaimer backfill di bawah H1; tabel 10 besar tervalidasi vs HTML snapshot (16/16 slug cocok href stargazers, 10/10 delta "stars today"), riset top-3 = API terkini 24 Nov dengan disclaimer kondisi-terkini per file; temuan: snapshot mencatat Claude-BugHunter +2.037 (di atas bacaan pagi hari-hari sebelumnya) dan 6 commit 23 Nov — 2 di antaranya (scope gate 15:22, scope import 17:49 UTC) mendarat SETELAH snapshot | report: docs/trending/2026-11-23.md
