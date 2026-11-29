---
task_id: t_9a542aaf
objective: OBJ-001
experiment: null
category: Engineering
date: 2026-11-29
status: published
human_review: autonomous
---

# Audit Coverage Reports: md vs OG-Prerender vs Sitemap

## Engineering Question
Setiap laporan di `docs/reports/*.md` harus punya tiga jalur publikasi yang konsisten:
(1) route `/reports/<slug>` di website, (2) prerender og:title/description oleh
`scripts/gen-og.py` saat build (untuk preview link WhatsApp/Telegram), (3) entri
`<loc>` di `public/sitemap.xml` oleh `scripts/gen-sitemap.py`. Apakah ketiganya
benar-benar mencakup semua laporan yang dianggap publik oleh website?

## Method
Audit read-only dengan satu script Python: bandingkan tiga set — slug md (339),
 direktori `dist/reports/<slug>` hasil build, dan slug `/reports/` di sitemap.
Lalu telusuri diskrepansi ke fungsi filter `is_published` di masing-masing generator,
dan bandingkan dengan definisi `isPublished` di `src/lib/reports.ts` (sumber kebenaran
sisi website).

## Findings
- `docs/reports/*.md`: **339** file; `dist/reports/<slug>/` hasil build: **339** —
  prerender OG match sempurna, nol missing, nol orphan.
- Sitemap sebelum fix: **173** slug `/reports/` — **166 laporan hilang** dari sitemap.
- Penyebab: dua implementasi filter publikasi yang divergen.
  - Website (`src/lib/reports.ts`): `status === '' || status === 'published'` →
    laporan tanpa field `status` (85 file era awal + trending digest) dianggap PUBLIK.
  - `gen-sitemap.py`: frontmatter ada tanpa `status:` → dianggap HIDDEN.
  - Hasil: 85 laporan lama tampil di halaman Reports + dapat og prerender, tapi
    tidak pernah masuk sitemap sejak generatornya ditulis.
- Sisa 81 file `status: draft` (era pipeline v0.4 draft→reviewer, sudah mati sejak
  v0.5) memang disembunyikan di kedua sisi — konsisten, bukan bug.
- Distribusi status: 171 `published`, 85 tanpa field status, 81 `draft`, 2 tanpa
  frontmatter (`2026-10-15-ambience-production`, `2026-10-ambience-costs` — keduanya
  ikut aturan "no frontmatter = public", sama seperti di website).

## Decision
Adopt — satu perbaikan akar masalah di `scripts/gen-sitemap.py`: filter `is_published`
kini meniru persis kontrak `src/lib/reports.ts` (absen `status` = publik, nilai selain
`published` = hidden). Sitemap regenerasi: 173 → **258** slug laporan (346 total URL),
missing 81 = persis set draft. `npm run build` + `lint` + `check` hijau.

## Risk
Rendah. Sitemap hanya memperluas cakupan ke URL yang memang sudah publik di website.
Catatan minor (tidak di eksekusi ini): `gen-og.py` masih prerender og: untuk 81 draft —
draft tak terlink dari mana pun, dampak SEO praktis nol; kalau mau bersih, filter yang
sama bisa dipakai di sana.

## Lessons Learned
Dua generator Python + satu modul TS masing-masing punya definisi "laporan publik" —
ketiganya menyimpang diam-diam selama berbulan-bulan. Kontrak seperti ini harus
hidup di satu tempat, atau minimal ada audit silang berkala.

## Next Priority
TD-16 revisit ke-5 di cicd-console (t_5caadac1) — dependency audit baseline 6 findings.
