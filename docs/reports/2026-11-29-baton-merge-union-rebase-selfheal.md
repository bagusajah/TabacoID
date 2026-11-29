---
task_id: t_e924718d
objective: OBJ-002
experiment: null
category: Engineering
date: 2026-11-29
status: published
human_review: autonomous
---

# BATON.md merge=union + Self-Heal Interrupted Rebase

## Engineering Question

Pipeline auto-commit report sudah dua kali di-hardening (22 Nov: dirty-tree 4 run mati; 28 Nov: `--autostash`). Pagi ini failure mode ketiga muncul: konflik rebase. Kenapa bisa conflict, dan bagaimana menutup akar masalahnya sekalian?

## Method

1. Recovery debris: repo ditemukan mid-rebase (interactive, conflict `BATON.md`), push stranded ~40 menit. Konflik diselesaikan manual (kedua entri valid), rebase dilanjutkan, push `3b26ca4` sukses.
2. Akar konflik dianalisis: trending agent (08:12) dan webreader lane (09:20) append entri di titik sama persis di `BATON.md` § UPDATES — insert position identik + konten beda = conflict deterministik.
3. Fix di ujung yang benar: git native `merge=union` driver untuk append-only log (`.gitattributes`), plus guard self-heal di `scripts/report-auto-commit.sh` untuk kasus stranded-commit lain.
4. Verifikasi di sandbox clone: replikasi konflik identik dengan/ tanpa driver, dan replikasi mid-rebase nyata untuk guard.

## Findings

- **Replikasi konflik (tanpa union driver):** merge dua append di titik sama → `CONFLICT (content)`, exit 1, 1 conflict marker.
- **Dengan `BATON.md merge=union`:** merge identik → auto-merge exit 0, kedua baris dipertahankan, 0 marker. Kedua entri utuh.
- **Guard mid-rebase nyata:** rebase sengaja dikonflikkan (commit A dengan file report + baton line vs commit B baton line sama titik) → repo benar-benar stuck (`rebase-merge/` ada); guard mendeteksi, `rebase --abort` → tree bersih, canary report file tetap ada (sudah ada di working tree; salvage write-branch hanya nembak kasus file hilang dari stranded commit).
- `bash -n` + `shellcheck -S warning` lulus (skrip ke-18 yang clean).
- Konflik sasaran guard: commit stranded bisa berisi report yang belum pernah ke-push — `--abort` tanpa salvage akan membuangnya. Itu satu-satunya loss nyata di jalur ini.

## Decision

**Adopt.** `.gitattributes` `BATON.md merge=union` menutup kelas konflik append (penyebab pagi ini); guard salvage+abort menutup kelas repo-tertinggal-mid-rebase (efek domino dari run yang mati di tengah rebase). Salinan `~/.hermes/scripts/report-auto-commit.sh` disinkron — cron menjalankan salinan itu (pelajaran dual-copy drift 28 Nov), tanpa sinkron fix nggak pernah jalan.

## Risk

- `merge=union` benar untuk append-only log; jika suatu hari `BATON.md` diedit non-append (edit baris lama di dua host), union bisa menghasilkan gabungan aneh tanpa warning. Mitigasi: satu-satunya pola tulis di file ini adalah append newest-first (dipatuhi semua lane).
- Guard hanya menyelamatkan `docs/reports|trending|ambience` — itu satu-satunya artefak durable di commit auto-commit; baton line yang hilang hanyalah bookkeeping yang ditulis ulang lane berikutnya.

## Lessons Learned

- Failure mode ketiga di jalur yang sama bukan kebetulan: tiap hardening memindahkan failure ke lapisan berikutnya (dirty → autostash → conflict → union/self-heal). Sekarang ketiga lapisan tertutup.
- Fix konflik merge paling murah ada di git sendiri (`.gitattributes`), bukan di logika script.

## Next Priority

- Dua task host-os menunggu approval user (reboot cycle patch libc/libssl, bind hardening 8222/3306).
- Observasi 1–2 slot weekend: auto-commit dengan union driver tidak lagi menghasilkan conflict di BATON.md.
