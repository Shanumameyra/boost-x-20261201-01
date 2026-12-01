# BUILD_NOTES.md — boost-x-daily-20261201-0600 (batch 18, BUILD ONLY)

## Bounty (terverifikasi API 1 Des 19:05 WIB)

- Nama: boost-x-daily-20261201-0600 — "Boost make.fun's newest posts on X"
- Hadiah: $100, 50 tempat dibayar (1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2, 15th–50th $1), 257 submissions
- opensAt: 2026-12-01T06:00:00Z = 1 Des 2026 13:00 WIB (sudah lewat saat build dimulai — aman)
- Deadline: 2026-12-02T06:00:00Z = **2 Des 2026 13:00 WIB**
- entryFeeUsd: null — **GRATIS**
- Akun: @rapid-pika-70 saja. Wallet: 8QhbYm7kNGpZ2FsrtVL1unDtK2KE7pcKcfXRfnZKu4jr
- Session start (builder): 1 Des 2026 ~19:07 WIB (task masuk 19:07:54 WIB)
- Skor: 2×repost + 2×quote + 1×like per postingan, maks 4 postingan, semua dari 1 akun X publik

## Play code (diambil via API, header x-api-key)

- `GET /api/competitions/boost-x-daily-20261201-0600/play-code?n=N`, header `x-api-key`
  (Bearer menjawab "sign in required" — jebakan yang sama seperti 30 Nov).
- n=0 `makefun-nest-drum-cloud` (dipakai di keempat postingan),
  n=1 `makefun-oakleaf-flute-ferret`, n=2 `makefun-sunrise-moonbeam-tundra`,
  n=3 `makefun-rhubarb-owl-chapel`. API key TIDAK pernah dicetak.

## Floor post — TIDAK terverifikasi persis (catatan penting)

- ID floor post hanya disebut di halaman bounty / RULES.txt kit. Halaman bounty
  (diambil mentah via curl + browser.open 1 Des 19:08 WIB) TIDAK memuat link
  status floor; API JSON bounty juga tidak memuatnya.
- Kit TIDAK diproses di run ini: tarball kit tidak diunduh/diekstrak/dijalankan,
  sesuai blokir execution-risk check 30 Nov (butuh go-ahead eksplisit yang
  menyebut flagged check). Yang dibaca hanya metadata kit via API JSON
  (`/api/competitions/.../kit`: bundle_sha256 0dde4f10… cocok dengan API JSON).
- ATURAN AMAN yang dipakai: Romi hanya meng-quote postingan @makefunai yang
  dibuat SETELAH bounty dibuka (1 Des 13:00 WIB) — postingan sesudah pembukaan
  pasti ber-id di atas floor, jadi pasti masuk pool. Ditulis eksplisit di
  POST_TEXT.md. Finisher boleh verifikasi floor persis bila ada go-ahead kit.

## Yang sudah jadi (BUILD ONLY — TIDAK bundle/check/submit)

- `POST_TEXT.md` FINAL: 4 teks baru (bukan salinan 30 Nov) dengan kode asli;
  hitungan X 189 / 166 / 186 / 151 karakter (semua <280); masing-masing memuat
  @makefunai + make.fun + play code.
- `main.ts`: ditulis sendiri dalam 2 pesan (write + edit/revisi) — bukan salinan
  verbatim starter; copy POSTS.json + validasi 1–4 alamat, stdlib saja.
- `POSTS.json`: placeholder starter (finisher ganti dengan 4 URL asli setelah Romi posting).
- `README.md`: 3 badge live make.fun, prize bands lengkap.
- `LICENSE`: SPDX MIT. `.makefun/owner.json`: wallet 8Qhb….
- Repo: https://github.com/Shanumameyra/boost-x-20261201-01 (dibuat setelah opensAt — lihat bawah).

## Verifikasi lokal

- main.ts dijalankan 2x (fresh run), exit 0 + exit 0, output byte-identik dan == POSTS.json sumber.
- (diisi setelah run)

## MASIH MENUNGGU (user-only + finisher)

1. Romi posting 4 quote dari @shanumdi (teks FINAL di POST_TEXT.md, target
   @makefunai dibuat setelah 1 Des 13:00 WIB) sebelum **2 Des 13:00 WIB**.
2. Finisher: isi URL asli ke POSTS.json, commit+push, bundle/check/submit.

## Catatan lain

- x.com DIBLOKIR untuk browser.open (policy) — pool post tidak bisa dicek dari sini;
  Romi/finisher harus buka x.com/makefunai langsung.
- FxTwitter API bisa baca status per-ID, tapi endpoint user-nya tidak mengembalikan
  daftar tweet — target pool konkret tidak bisa didaftar dari sini.
- Tidak ada `makefun login` yang dijalankan. API key tidak pernah dicetak.
- Skill makefun_bounty_entry + no_capital_airdrop_quests dibaca sebelum build.
  (no_capital_airdrop_quests: bounty ini gratis, tanpa deposit/pembayaran —
  tidak ada langkah berbayar yang relevan.)
