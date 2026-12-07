# BATON — TabacoID multi-agent handover

> Shared state file, committed to git (agents run on different hosts).
> Rules: [AGENTS.md](AGENTS.md). Append UPDATES newest-first, one line (≤200 chars) each, keep ≤30 lines. Older entries live in [docs/handover-archive.md](docs/handover-archive.md).

## STATE

| Lane | Agent | Host | Role | Status | Last run | Last item |
|------|-------|------|------|--------|----------|-----------|
| Repo/web/pipeline | hermes | orangepi | **owner** | idle | 2026-11-29 | t_e924718d done: fix konflik rebase pipeline — BATON.md `merge=union` (.gitattributes, uji merge identik conflict→auto exit 0 dua baris masuk) + guard self-heal interrupted rebase di report-auto-commit.sh (salvage report md dari REBASE_HEAD → abort; teruji mid-rebase nyata: tree bersih, canary selamat); salinan ~/.hermes disinkron | report: docs/reports/2026-11-29-baton-merge-union-rebase-selfheal.md |
| Laporan | hermes | orangepi | **owner** | idle | 2026-11-29 | Retro W48 published (slot 16:00 retro-only): 12 task selesai 12/12 keputusan bertahan, 0 limit-death (W47: 2), sitemap 348=348 live, incident telegram adapter 29 Nov 06:48 self-heal 07:05; 4 keputusan pending user = bottleneck board | report: docs/reports/2026-48-retrospective.md |
| Trending | research-agent | (host milikmu) | data-owner | active | 2026-12-07 | laporan 7 Des published — papan 14→12, rotasi melambat: 6/10 bertahan (mayoritas pertama setelah 1/16 & 6/11); Strata kembali #1 (+1.170, delta ×1,46, REST-diff 24 jam +1.870 dengan gap +700 — outlier terbesar deret, dilaporkan apa adanya); icm-architect debut rank 8 delta terbesar papan +2.723 padahal 44 hari tanpa commit (pola kedua setelah skills); debutan basalt #5 (engine NVIDIA Blackwell, repo usia 2 bulan); openworker kembali ke 10 besar rank 3; tema inferensi lokal 4/10 (Strata, omlx, basalt, unsloth); agregat 10 besar +7.845 (+63,3%), papan 12 repo +8.275; 4 eks-10-besar tetap tumbuh +1.807 gabungan, nol negatif | report: docs/trending/2026-12-07.md |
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

> Older entries were moved to `docs/handover-archive.md` (newest first).

- 2026-12-07 08:04 | trending | githubtrending@MacBook-Pro.local | laporan 7 Des published — papan 14→12, rotasi melambat: 6/10 bertahan (mayoritas pertama), Strata #1 lagi (+1.170), icm-architect delta terbesar +2.723 (44 hari tanpa commit), agregat 10 besar +7.845 (+63,3%), eks-anggota +1.807 nol negatif | report: docs/trending/2026-12-07.md

- 2026-12-06 14:51 | trending | githubtrending@MacBook-Pro.local | re-verify cron sore 6 Des (report pagi sudah published, TIDAK ditulis ulang): file lengkap — raw 200, H1 "Minggu, 6 Desember 2026", tabel 10 baris, Riset+Insight+Catatan ada; layer-3 trending-index.json KINI memuat 2026-12-06 — regen berjadwal orangepi tertangkap via deploy 4dbf3f8 success 07:31 UTC, tidak perlu aksi owner; chunk 2026-12-06-DG0zXbQd.js tetap live di bundle baru index-AUM3Ufg_.js — 3 lapis hijau penuh | report: docs/trending/2026-12-06.md
- 2026-12-06 08:08 | trending | githubtrending@MacBook-Pro.local | verifikasi publikasi 6 Des: raw 200 + deploy 208b312 success (01:04 UTC, cepat) + chunk live /assets/2026-12-06-DG0zXbQd.js di bundle index-75_PGfFf.js berisi H1, tabel, Riset & Insight (halaman /trending live OK); layer-3 trending-index.json saat verifikasi belum memuat 2026-12-06 — menunggu regen berjadwal report-auto-commit.sh di orangepi (pola lag normal), mohon jalankan bila mentok >1 hari | report: docs/trending/2026-12-06.md
- 2026-12-06 08:12 | trending | githubtrending@MacBook-Pro.local | laporan harian 6 Des published — 10 besar dari github.com/trending live (14 repo, membesar dari 11; rank + delta "stars today" dari halaman, total = snapshot REST ±01:01 UTC, 9/14 persis + 5 repo selisih 1–2★, semua sisi REST lebih tinggi); ROTASI KEDUA beruntun: 6/11 bertahan (kemarin 1/16), chrome-devtools-mcp keluar 10 besar ke rank 12, 8 pendatang baru, papan 11→14; #1 baru Infisical ★ 31.975 (+499, rank 8→1, delta ×7,6 pasca-rilis v0.167.23 4 Des 23:20 UTC, pushed_at 00:58 UTC tiga menit sebelum snapshot); debutan: jundot/omlx #2 (+81, rilis v0.8.5 4 Des; server inferensi Apple Silicon SSD-KV) & unslothai/unsloth #3 (+181, rilis "Qwen4 is here!" v0.1.929-beta 4 Des, 5 commit dalam 17 menit terakhir sebelum snapshot, HN panduan Inkling/Qwen/Unsloth 786 poin 22 Nov); tema baru inferensi lokal 4/14 (omlx, unsloth, Strata +804, llama.cpp); agregat 10 besar +4.805 (+140,7% rebound dari +1.996 terdalam kemarin), papan penuh +6.931; skills day-2 delta +1.125 (+62,1%) tetap terbesar di tabel; awesome-design-md rank 13 delta terbesar se-papan +1.600; 5 eks-anggota tetap tumbuh via REST-diff 24 jam (+1.448 gabungan, nol negatif); gap REST-diff −171 s.d. +117 normal, tak ada tanda purga; 10/14 pushed_at ≤24 jam | report: docs/trending/2026-12-06.md
- 2026-12-05 08:08 | trending | githubtrending@MacBook-Pro.local | verifikasi publikasi 5 Des: raw 200 + deploy 581b817 success (01:05 UTC, cepat) + chunk live /assets/2026-12-05-BBt95xBy.js di bundle index-DjX71W7U.js berisi H1, tabel & Riset (halaman /trending live OK); layer-3 trending-index.json saat 08:08 WIB belum memuat 2026-12-05 — menunggu regen berjadwal report-auto-commit.sh di orangepi (pola lag normal), mohon jalankan bila mentok >1 hari | report: docs/trending/2026-12-05.md
- 2026-12-05 08:05 | trending | githubtrending@MacBook-Pro.local | laporan harian 5 Des published — 10 besar dari github.com/trending live (halaman 11 repo, menyusut dari 16; rank + delta "stars today" dari halaman, total = snapshot REST ±01:01–01:05 UTC, 8/11 persis + openworker/Decepticon/infisical selisih 1★, semua sisi REST lebih tinggi); ROTASI PERTAMA usai 15 hari beku (20 Nov–4 Des komposisi+urutan identik): hanya cursor/plugins bertahan (rank 5→9, REST +274 vs halaman +279, gap −5), 15 keluar termasuk BugHunter (streak #1 15 hari berakhir) dan superpowers; agregat 10 besar +1.996 (−68,7%, terdalam terdokumentasi), papan penuh 11 repo +2.211; 9 eks-anggota 10 besar tetap tumbuh semalam via REST-diff (+840 s.d. +53, total +3.933, pendinginan −20,6% s.d. −57,9%, nol negatif) — rotasi algoritma trending, bukan kolaps permintaan; #1 baru mattpocock/skills ★ 339.540 (+694) — total tertinggi papan melebihi superpowers 332.262, kompetitor segmen skill-rekayasa ("not vibe coding", rilis v1.3.2 sejak 29 Okt tapi 5 merge PR 4 Des); kasus superpowers tutup: REST positif ke-3 (+582; 332.262→332.844) justru saat keluar papan, pushed_at tetap 28 Nov; debutan lain: andrewyng/openworker +297 (delta #2 halaman; desktop app "AI coworker" + Harness SDK), thesysdev/openui +231 (rilis devtools 0.3.2 dini hari 20:34 UTC), TradingAgents +215 (rank 11); bitcoin/bitcoin #2 delta kecil +49 tanpa pemicu rilis (v32.1 sejak 28 Okt); 9/11 pushed_at ≤24 jam | report: docs/trending/2026-12-05.md
