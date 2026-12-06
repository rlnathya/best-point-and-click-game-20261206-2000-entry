// ARSIP TUA — Lentera yang Meredup: konfigurasi dan data dunia.
// Satu pekerjaan file ini: angka, ruangan, hotspot, petunjuk, dan dialog.
// Semua teks cerita orisinal, ditulis untuk game ini.

export const GAME_TITLE = 'ARSIP TUA';
export const GAME_SUBTITLE = 'Lentera yang Meredup';
export const VIEW_W = 1280;
export const VIEW_H = 720;

// Lentera: minyak turun 2 tiap aksi. Di bawah 35, ruangan meredup dan
// tinta fosfor bersinar — rahasia hanya terbaca dalam gelap.
export const OIL_MAX = 100;
export const OIL_PER_ACTION = 2;
export const OIL_DIM_BELOW = 35;
export const MATCHES_START = 3;

// 9 teka-teki, 12 petunjuk, 24 baris dialog Rani, 7 objek, 3 ruangan, 2 akhir.
export const PUZZLE_COUNT = 9;
export const CLUE_COUNT = 12;
export const ITEM_DEFS = {
  brassKey: { name: 'Kunci Kuningan', icon: 'key', hint: 'Kunci kecil berukir 1947' },
  tornLetter: { name: 'Surat Sobek', icon: 'letter', hint: 'Surat yang disobek tiga' },
  matches: { name: 'Korek Api', icon: 'matches', hint: 'Tiga batang korek tersisa' },
  logFragment: { name: 'Sobekan Logbook', icon: 'log', hint: 'Halaman log mercusuar' },
  towerKey: { name: 'Kunci Menara', icon: 'towerkey', hint: 'Kunci besi menara' },
  map: { name: 'Peta Mercusuar', icon: 'map', hint: 'Peta pesisir utara' },
  lighthouseLog: { name: 'Log Mercusuar', icon: 'logbook', hint: 'Catatan terakhir penjaga' },
};

// Ruangan: posisi hotspot dalam koordinat 1280x720.
export const ROOMS = {
  arsip: {
    name: 'Ruang Arsip',
    sub: 'Arsip Kota Tua — senja, 1962',
    hotspots: [
      { id: 'bookshelf', label: 'Rak Buku', verb: 'Baca rak buku', x: 60, y: 150, w: 240, h: 300 },
      { id: 'portrait', label: 'Potret Penjaga', verb: 'Periksa potret', x: 560, y: 90, w: 160, h: 210 },
      { id: 'drawer', label: 'Laci Terkunci', verb: 'Buka laci', x: 900, y: 380, w: 220, h: 140 },
      { id: 'door', label: 'Pintu Lorong', verb: 'Ke lorong tangga', x: 1150, y: 180, w: 110, h: 340 },
    ],
  },
  lorong: {
    name: 'Lorong Tangga',
    sub: 'Lorong batu — bulan purnama',
    hotspots: [
      { id: 'window', label: 'Jendela Bulan', verb: 'Lihat jendela', x: 120, y: 110, w: 200, h: 260 },
      { id: 'chest', label: 'Peti Besi', verb: 'Buka peti', x: 520, y: 400, w: 240, h: 130 },
      { id: 'stairs', label: 'Tangga Menara', verb: 'Naik ke menara', x: 940, y: 160, w: 200, h: 360 },
      { id: 'back', label: 'Kembali ke Arsip', verb: 'Kembali ke arsip', x: 40, y: 460, w: 160, h: 70 },
    ],
  },
  menara: {
    name: 'Ruang Log Menara',
    sub: 'Menara mercusuar — angin laut',
    hotspots: [
      { id: 'logdesk', label: 'Meja Log', verb: 'Baca meja log', x: 480, y: 330, w: 320, h: 190 },
      { id: 'bigmap', label: 'Peta Dinding', verb: 'Periksa peta', x: 880, y: 100, w: 260, h: 220 },
      { id: 'biglamp', label: 'Lentera Besar', verb: 'Nyalakan lentera', x: 120, y: 120, w: 180, h: 300 },
      { id: 'down', label: 'Turun ke Lorong', verb: 'Turun ke lorong', x: 40, y: 460, w: 160, h: 70 },
    ],
  },
};

// 12 petunjuk yang masuk jurnal pemain.
export const CLUES = [
  'Rak buku: "Potret itu menyimpan angka tahun berdirinya mercusuar."',
  'Surat sobek (1/3): "...jangan percaya log yang rapi..."',
  'Potret terbuka: di balik kanvas ada Kunci Kuningan.',
  'Laci terbuka: Sobekan Logbook + kotak korek api.',
  'Logbook: "Malam ke-41, cahaya padam sendiri."',
  'Jendela (fosfor): angka "1962" bersinar dalam gelap.',
  'Surat sobek (2/3): "...kuncinya tahun mercusuar menyala..."',
  'Peti terbuka: Kunci Menara di dalam kain biru.',
  'Peta dinding: mercusuar di Tanjung Karang, utara.',
  'Surat sobek (3/3): "...kembalikan lognya, Rani menunggu."',
  'Meja log (fosfor): "Entri terakhir ditulis tangan gemetar."',
  'Log lengkap: mercusuar padam karena lentera kehabisan minyak.',
];

// 24 baris dialog Rani — 8 tahap, 3 baris tiap tahap. Rani mengingat perbuatan pemain.
export const RANI_LINES = {
  start: [
    'Rani: "Log mercusuar 1962 hilang dari arsip ini. Tanpa itu, menara takkan menyala lagi."',
    'Rani: "Aku sudah cari seminggu. Rak buku itu... ada yang aneh di sana."',
    'Rani: "Lenteramu akan meredup. Ingat: gelap kadang menunjukkan yang terang sembunyikan."',
  ],
  letter: [
    'Rani: "Surat sobek? Itu tulisan tangan penjaga lama. Ada dua sobekan lagi di gedung ini."',
    'Rani: "Siapa yang menyobek surat penting begitu? Kecuali... ia tak mau surat itu dibaca utuh."',
    'Rani: "Cari sobekan lainnya. Lorong dan menara belum kau periksa."',
  ],
  key: [
    'Rani: "Kunci kuningan dari balik potret! Penjaga lama memang suka menyembunyikan kunci."',
    'Rani: "Laci di meja itu terkunci sejak 1962. Coba kunci itu di sana."',
    'Rani: "Hati-hati. Laci tua suka menyimpan kejutan."',
  ],
  drawer: [
    'Rani: "Sobekan logbook! Dan korek api — bagus, lenteramu butuh itu."',
    'Rani: "Malam ke-41 cahaya padam sendiri... aneh. Baca terus."',
    'Rani: "Korek itu berharga. Jangan nyalakan lentera sembarangan."',
  ],
  chest: [
    'Rani: "Kunci menara! Tangga itu sudah puluhan tahun tak dinaiki siapa pun."',
    'Rani: "Di atas ada meja log dan peta dinding. Hati-hati dengan anak tangganya."',
    'Rani: "Kau semakin dekat. Aku bisa merasakannya."',
  ],
  map: [
    'Rani: "Tanjung Karang... itu mercusuar paling utara. Ayahku pernah bertugas di sana."',
    'Rani: "Peta ini membuktikan log itu asli. Sekarang baca meja lognya."',
    'Rani: "Kalau lenteramu meredup, biarkan. Tinta fosfor hanya bicara dalam gelap."',
  ],
  logread: [
    'Rani: "Entri terakhir ditulis tangan gemetar... penjaga itu ketakutan, bukan?"',
    'Rani: "Log lengkap sudah di tanganmu. Kembalikan padaku, biar arsip ini utuh lagi."',
    'Rani: "Terima kasih sudah sejauh ini. Satu langkah lagi."',
  ],
  win: [
    'Rani: "Log mercusuar kembali! Arsip ini akhirnya lengkap setelah 64 tahun."',
    'Rani: "Kau menemukan yang tak ditemukan siapa pun. Menara akan menyala lagi malam ini."',
    'Rani: "Arsip tua ini menyimpan ceritamu sekarang."',
  ],
};

export const WIN_LINES = {
  bright: 'AKHIR TERANG — Lentera tetap menyala sampai akhir. Menara Tanjung Karang menyala lagi malam ini.',
  dark: 'AKHIR SENJA — Kau menang dalam gelap, korek terakhir habis. Tapi log itu kembali, dan itu cukup.',
};
