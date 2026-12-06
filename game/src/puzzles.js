// ARSIP TUA — teka-teki: rantai puzzle yang lahir dari cerita.
// Satu pekerjaan file ini: status permainan, 9 teka-teki, pemakaian objek
// inventory, dan kondisi menang. Bukan "gabungkan semua dengan semua".

import { OIL_PER_ACTION, OIL_DIM_BELOW, MATCHES_START, ITEM_DEFS } from './config.js';

export class GameState {
  constructor() {
    this.reset();
  }

  reset() {
    this.room = 'arsip';
    this.oil = 100;
    this.matches = MATCHES_START;
    this.inventory = [];
    this.selected = null; // item inventory yang dipilih
    this.flags = {
      codeKnown: false, portraitOpen: false, keyTaken: false,
      drawerOpen: false, matchboxTaken: false, fragments: 0,
      chestOpen: false, towerKeyTaken: false, mapTaken: false,
      towerOpen: false, logRead: false, logGiven: false,
      bigLampLit: false,
    };
    this.puzzlesSolved = 0;
    this.message = '';
    this.messageUntil = 0;
    this.won = false;
    this.ending = null;
    this.bimo = { x: 640, y: 560, targetX: null, dir: 1, walking: false };
  }

  get dim() { return this.oil <= OIL_DIM_BELOW; }

  hasItem(id) { return this.inventory.includes(id); }

  addItem(id) {
    if (this.hasItem(id)) return false;
    this.inventory.push(id);
    return true;
  }

  removeItem(id) {
    const i = this.inventory.indexOf(id);
    if (i < 0) return false;
    this.inventory.splice(i, 1);
    if (this.selected === id) this.selected = null;
    return true;
  }

  burnOil() {
    this.oil = Math.max(0, this.oil - OIL_PER_ACTION);
  }

  say(text, ms = 4200) {
    this.message = text;
    this.messageUntil = Date.now() + ms;
  }

  // Turunkan sumbu lentera: minyak -20, ruangan meredup, tinta fosfor bicara.
  // Inilah tuas risiko-imbalannya: gelap membuka rahasia, tapi menghabiskan minyak.
  lowerWick() {
    if (this.oil <= 0) { this.say('Lentera sudah padam. Nyalakan korek [L].'); return false; }
    this.oil = Math.max(0, this.oil - 20);
    this.say(this.dim ? 'Sumbu diturunkan — ruangan meredup, tinta fosfor bersinar.' : 'Sumbu diturunkan. Lentera meredup sedikit.');
    return true;
  }

  // Pakai korek: nyalakan lentera, minyak kembali 60.
  strikeMatch() {
    if (this.matches <= 0) { this.say('Korek habis. Gelap ini harus kau hadapi.'); return false; }
    if (this.oil > 0 && !this.dim) { this.say('Lentera masih menyala. Simpan korekmu.'); return false; }
    this.matches--;
    this.oil = Math.min(100, this.oil + 60);
    this.say('Korek menyala — lentera kembali hangat.');
    return true;
  }

  // Aksi utama: klik hotspot. Mengembalikan { acted, sound }.
  // Bimo berjalan dulu ke hotspot, baru aksi jalan (lihat input.js).
  act(hotspotId, dialogue) {
    const f = this.flags;
    const say = (t) => this.say(t);
    switch (this.room + ':' + hotspotId) {
      case 'arsip:bookshelf': {
        if (!f.codeKnown) {
          f.codeKnown = true;
          this.puzzlesSolved++;
          dialogue.addClue(0);
          dialogue.addClue(1);
          f.fragments = 1;
          this.addItem('tornLetter');
          dialogue.advanceTo('letter');
          say('Di antara buku: "Potret itu menyimpan angka tahun berdirinya mercusuar." + Surat Sobek (1/3).');
          return 'pickup';
        }
        say('Rak buku: buku arsip 1900–1962. Sudah kau baca yang penting.');
        return 'click';
      }
      case 'arsip:portrait': {
        if (!f.portraitOpen) {
          if (!f.codeKnown) { say('Potret penjaga mercusuar. Di baliknya seperti ada sesuatu — tapi kau belum tahu kuncinya.'); return 'wrong'; }
          f.portraitOpen = true;
          this.puzzlesSolved++;
          dialogue.addClue(2);
          this.addItem('brassKey');
          dialogue.advanceTo('key');
          say('Potret terangkat! Di balik kanvas: Kunci Kuningan berukir 1947.');
          return 'unlock';
        }
        say('Di balik potret kini kosong. Kunci sudah di tanganmu.');
        return 'click';
      }
      case 'arsip:drawer': {
        if (!f.drawerOpen) {
          if (!this.hasItem('brassKey')) { say('Laci terkunci. Butuh kunci kuningan.'); return 'wrong'; }
          f.drawerOpen = true;
          this.puzzlesSolved++;
          dialogue.addClue(3);
          dialogue.addClue(4);
          this.addItem('logFragment');
          this.addItem('matches');
          dialogue.advanceTo('drawer');
          say('Kunci berputar! Laci terbuka: Sobekan Logbook + kotak Korek Api.');
          return 'unlock';
        }
        say('Laci kosong. Yang penting sudah kau ambil.');
        return 'click';
      }
      case 'arsip:door': {
        this.room = 'lorong';
        this.bimo.x = 120;
        say('Lorong tangga. Udara dingin, bulan masuk lewat jendela.');
        return 'step';
      }
      case 'lorong:window': {
        if (!this.dim) {
          say('Jendela bulan purnama. Kaca berdebu... ada tulisan samar, tapi terlalu terang untuk membacanya. Redupkan lenteramu.');
          return 'click';
        }
        if (f.fragments < 2) {
          f.fragments = 2;
          this.puzzlesSolved++;
          dialogue.addClue(5);
          dialogue.addClue(6);
          dialogue.advanceTo('letter');
          say('Dalam gelap, tinta fosfor bersinar: angka "1962" + Surat Sobek (2/3).');
          return 'pickup';
        }
        say('Jendela: angka 1962 masih bersinar samar.');
        return 'click';
      }
      case 'lorong:chest': {
        if (!f.chestOpen) {
          if (!f.codeKnown || f.fragments < 2) { say('Peti besi berkode angka. Kau belum tahu kodenya.'); return 'wrong'; }
          f.chestOpen = true;
          this.puzzlesSolved++;
          dialogue.addClue(7);
          this.addItem('towerKey');
          dialogue.advanceTo('chest');
          say('Kode 1962 benar! Peti terbuka: Kunci Menara di dalam kain biru.');
          return 'unlock';
        }
        say('Peti kosong, hanya kain biru tersisa.');
        return 'click';
      }
      case 'lorong:stairs': {
        if (!f.towerOpen) {
          if (!this.hasItem('towerKey')) { say('Pintu menara terkunci. Butuh Kunci Menara.'); return 'wrong'; }
          f.towerOpen = true;
          this.puzzlesSolved++;
          this.room = 'menara';
          this.bimo.x = 640;
          say('Kunci menara berputar. Kau naik ke Ruang Log.');
          return 'unlock';
        }
        this.room = 'menara';
        this.bimo.x = 640;
        say('Naik ke Ruang Log Menara.');
        return 'step';
      }
      case 'lorong:back': {
        this.room = 'arsip';
        this.bimo.x = 1150;
        say('Kembali ke Ruang Arsip. Rani masih menunggu.');
        return 'step';
      }
      case 'menara:bigmap': {
        if (!f.mapTaken) {
          f.mapTaken = true;
          this.puzzlesSolved++;
          dialogue.addClue(8);
          dialogue.addClue(9);
          f.fragments = 3;
          this.addItem('map');
          dialogue.advanceTo('map');
          say('Peta dinding: mercusuar di Tanjung Karang + Surat Sobek (3/3) terselip di baliknya.');
          return 'pickup';
        }
        say('Peta: Tanjung Karang, ujung utara. Di sanalah menara itu.');
        return 'click';
      }
      case 'menara:logdesk': {
        if (!f.logRead) {
          if (!this.hasItem('logFragment')) { say('Meja log kosong. Logbook-nya hilang — cari sobekannya dulu.'); return 'wrong'; }
          if (!this.dim) { say('Tulisan di meja log pudar. Dalam gelap, tinta fosfornya akan bicara. Redupkan lenteramu.'); return 'click'; }
          f.logRead = true;
          this.puzzlesSolved++;
          dialogue.addClue(10);
          dialogue.addClue(11);
          this.removeItem('logFragment');
          this.addItem('lighthouseLog');
          dialogue.advanceTo('logread');
          say('Dalam gelap, entri terakhir bersinar: "Minyak habis. Cahaya padam." Log Mercusuar lengkap!');
          return 'pickup';
        }
        say('Meja log sudah kau baca. Log lengkap ada di tanganmu.');
        return 'click';
      }
      case 'menara:biglamp': {
        if (!f.bigLampLit) {
          if (!this.hasItem('lighthouseLog')) { say('Lentera besar menara. Tanpa log yang lengkap, menyalakannya percuma.'); return 'wrong'; }
          f.bigLampLit = true;
          say('Lentera besar menyala! Cahayanya menembus kabut — tapi log itu milik arsip. Kembalikan ke Rani.');
          return 'unlock';
        }
        say('Lentera besar menyala hangat di menara.');
        return 'click';
      }
      case 'menara:down': {
        this.room = 'lorong';
        this.bimo.x = 1000;
        say('Turun kembali ke lorong.');
        return 'step';
      }
      default:
        return 'click';
    }
  }

  // Serahkan log ke Rani (klik Rani saat log lengkap di tangan).
  giveLogToRani(dialogue) {
    if (!this.hasItem('lighthouseLog')) {
      dialogue.nextLine();
      return 'click';
    }
    this.puzzlesSolved++;
    this.flags.logGiven = true;
    this.won = true;
    this.ending = this.matches > 0 ? 'bright' : 'dark';
    dialogue.addClue(11);
    dialogue.advanceTo('win');
    return 'win';
  }

  itemName(id) { return ITEM_DEFS[id] ? ITEM_DEFS[id].name : id; }
}
