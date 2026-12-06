# ARSIP TUA — Lentera yang Meredup

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/rlnathya/best-point-and-click-game-20261206-2000-entry/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/rlnathya/best-point-and-click-game-20261206-2000-entry/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

Entry untuk bounty make.fun **[Make the best point and click game](https://make.fun/c/best-point-and-click-game-20261206-2000)** — game point-and-click misteri arsip yang dimainkan offline di desktop browser, tanpa network request sama sekali.

## Mainkan

Buka https://rlnathya.github.io/best-point-and-click-game-20261206-2000-entry/game/ atau jalankan lokal:

```sh
node serve.ts
# buka http://localhost:8080
```

## Cerita

Log mercusuar 1962 hilang dari Arsip Kota Tua. Arsiparis Rani sudah mencarinya seminggu. Kau — Bimo, penyelidik — harus menemukannya sebelum lentera padam untuk selamanya.

## Mekanik: LENTERA

Minyak lentera berkurang 2 tiap aksi. Di bawah 35%, ruangan meredup — dan justru dalam gelap, tinta fosfor bersinar, membuka petunjuk yang tak terlihat saat terang. Korek api (3 batang, tombol **L**) menyalakan lentera kembali. Risiko dan imbalan: gelap menunjukkan rahasia, tapi gelap total membuatmu buta.

## Isi game

- **3 ruangan**: Ruang Arsip, Lorong Tangga, Ruang Log Menara
- **9 teka-teki** dari rantai cerita: rak buku → potret → kunci kuningan → laci → surat sobek → peti 1962 → kunci menara → meja log → log lengkap
- **12 petunjuk** di jurnal (tombol **J**)
- **24 baris dialog Rani** — ia mengingat setiap penemuanmu (8 tahap cerita)
- **7 objek inventory**, **2 akhir** (Akhir Terang / Akhir Senja)
- Semua seni prosedural (canvas 2D), semua suara disintesis Web Audio

## Kontrol

- **Mouse**: klik hotspot (kursor memberi tahu apa yang terjadi), klik Rani untuk bicara/serahkan log, klik objek inventory untuk memilih
- **J**: jurnal petunjuk · **D**: turunkan sumbu (redupkan lentera) · **L**: nyalakan korek · **R**: ulang · **M**: suara · **1–9**: pilih objek

## Struktur source

- `game/src/config.js` — data dunia: ruangan, hotspot, petunjuk, dialog
- `game/src/audio.js` — suara Web Audio (klik, buka kunci, ambien)
- `game/src/art.js` — seni prosedural: kayu, batu, potret, Rani, Bimo, lentera
- `game/src/dialogue.js` — dialog Rani dan jurnal petunjuk
- `game/src/puzzles.js` — rantai 9 teka-teki dan kondisi menang
- `game/src/render.js` — melukis ruangan, HUD, dialog, inventory
- `game/src/input.js` — mouse/keyboard, Bimo berjalan ke hotspot
- `game/src/shots.js` — staging screenshot deterministik (`?shot=`)
- `game/src/main.js` — titik masuk dan loop game

## Lisensi

MIT — lihat [LICENSE](LICENSE).
