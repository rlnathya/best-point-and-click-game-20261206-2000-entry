// ARSIP TUA — input: mouse, keyboard, dan langkah Bimo.
// Satu pekerjaan file ini: mengubah klik menjadi aksi — kursor memberi tahu
// apa yang terjadi sebelum diklik, Bimo berjalan ke hotspot lalu bertindak.

import { ROOMS, VIEW_W, VIEW_H } from './config.js';

export class Input {
  constructor(canvas, game) {
    this.canvas = canvas;
    this.game = game;
    this.mouse = { x: 0, y: 0 };
    this.pendingAction = null;
    canvas.addEventListener('mousemove', (e) => this.onMove(e));
    canvas.addEventListener('click', (e) => this.onClick(e));
    window.addEventListener('keydown', (e) => this.onKey(e));
  }

  toGame(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (VIEW_W / rect.width),
      y: (e.clientY - rect.top) * (VIEW_H / rect.height),
    };
  }

  hotspotAt(x, y) {
    const room = ROOMS[this.game.state.room];
    if (!room) return null;
    return room.hotspots.find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) || null;
  }

  raniAt(x, y) {
    return this.game.state.room === 'arsip' && x >= 730 && x <= 880 && y >= 380 && y <= 560;
  }

  inventoryAt(x, y) {
    if (y < 664 || y > 700) return null;
    const i = Math.floor((x - 90) / 150);
    if (i < 0 || i >= this.game.state.inventory.length) return null;
    return this.game.state.inventory[i];
  }

  onMove(e) {
    const p = this.toGame(e);
    this.mouse = p;
    const game = this.game;
    if (game.screen !== 'play') { game.hover = null; return; }
    const hs = this.hotspotAt(p.x, p.y);
    const item = this.inventoryAt(p.x, p.y);
    if (hs) {
      game.hover = { id: hs.id, label: hs.verb, x: p.x, y: p.y };
      this.canvas.style.cursor = 'pointer';
    } else if (this.raniAt(p.x, p.y)) {
      game.hover = { id: 'rani', label: 'Bicara dengan Rani', x: p.x, y: p.y };
      this.canvas.style.cursor = 'pointer';
    } else if (item) {
      game.hover = { id: item, label: 'Pilih ' + game.state.itemName(item), x: p.x, y: p.y };
      this.canvas.style.cursor = 'pointer';
    } else {
      game.hover = null;
      this.canvas.style.cursor = 'default';
    }
  }

  onClick(e) {
    const game = this.game;
    game.sound.ensure();
    if (game.screen === 'title') {
      game.screen = 'play';
      game.sound.click();
      return;
    }
    if (game.state.won) return;
    if (game.dialogue.journalOpen) {
      game.dialogue.journalOpen = false;
      return;
    }
    const p = this.toGame(e);
    // Klik meter minyak = turunkan sumbu lentera.
    if (p.y >= 10 && p.y <= 36 && p.x >= 828 && p.x <= 1012) {
      game.sound.ensure();
      if (game.state.lowerWick()) game.sound.click();
      else game.sound.wrong();
      return;
    }
    const item = this.inventoryAt(p.x, p.y);
    if (item) {
      game.state.selected = game.state.selected === item ? null : item;
      game.sound.click();
      return;
    }
    if (this.raniAt(p.x, p.y)) {
      const sound = game.state.giveLogToRani(game.dialogue);
      game.lastDialogueAt = Date.now();
      if (sound === 'win') game.sound.win();
      else game.sound.click();
      return;
    }
    const hs = this.hotspotAt(p.x, p.y);
    if (!hs) return;
    // Bimo berjalan ke hotspot dulu, lalu aksi jalan — jawaban terasa instan.
    const b = game.state.bimo;
    b.targetX = Math.max(60, Math.min(VIEW_W - 60, hs.x + hs.w / 2));
    b.dir = b.targetX >= b.x ? 1 : -1;
    b.walking = true;
    this.pendingAction = hs.id;
    game.sound.step();
  }

  onKey(e) {
    const game = this.game;
    if (e.key === 'm' || e.key === 'M') {
      game.sound.ensure();
      game.sound.toggleMute();
      return;
    }
    if (game.screen === 'title') {
      if (e.key === 'Enter' || e.key === ' ') { game.sound.ensure(); game.screen = 'play'; }
      return;
    }
    if (e.key === 'r' || e.key === 'R') { game.restart(); return; }
    if (e.key === 'j' || e.key === 'J') {
      game.dialogue.journalOpen = !game.dialogue.journalOpen;
      game.sound.click();
      return;
    }
    if (e.key === 'd' || e.key === 'D') {
      game.sound.ensure();
      if (game.state.lowerWick()) game.sound.click();
      else game.sound.wrong();
      return;
    }
    if (e.key === 'l' || e.key === 'L') {
      game.sound.ensure();
      if (game.state.strikeMatch()) game.sound.match();
      else game.sound.wrong();
      return;
    }
    if (e.key === 'Escape') game.dialogue.journalOpen = false;
    if (/^[1-9]$/.test(e.key)) {
      const i = Number(e.key) - 1;
      const id = game.state.inventory[i];
      if (id) {
        game.state.selected = game.state.selected === id ? null : id;
        game.sound.click();
      }
    }
  }

  // Dipanggil tiap frame: gerakkan Bimo, jalankan aksi tertunda saat tiba.
  update() {
    const game = this.game;
    const b = game.state.bimo;
    if (!b.walking || b.targetX === null) return;
    const dx = b.targetX - b.x;
    if (Math.abs(dx) < 6) {
      b.x = b.targetX;
      b.walking = false;
      b.targetX = null;
      if (this.pendingAction) {
        const id = this.pendingAction;
        this.pendingAction = null;
        const sound = game.state.act(id, game.dialogue);
        game.state.burnOil();
        game.lastDialogueAt = Date.now();
        if (sound === 'pickup') game.sound.pickup();
        else if (sound === 'unlock') game.sound.unlock();
        else if (sound === 'wrong') game.sound.wrong();
        else game.sound.click();
      }
      return;
    }
    b.x += Math.sign(dx) * 7;
  }
}
