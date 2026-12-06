// ARSIP TUA — Lentera yang Meredup: titik masuk game.
// Satu pekerjaan file ini: merangkai semua modul (suara, status, dialog,
// render, input, staging screenshot) dan menjalankan loop gambar.

import { VIEW_W, VIEW_H } from './config.js';
import { SoundBoard } from './audio.js';
import { Dialogue } from './dialogue.js';
import { GameState } from './puzzles.js';
import { Renderer } from './render.js';
import { Input } from './input.js';
import { stageShot } from './shots.js';

class ArchiveGame {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.sound = new SoundBoard();
    this.dialogue = new Dialogue();
    this.state = new GameState();
    this.renderer = new Renderer(this.ctx);
    this.input = new Input(canvas, this);
    this.screen = 'title';
    this.hover = null;
    this.lastDialogueAt = 0;
  }

  restart() {
    this.state = new GameState();
    this.dialogue = new Dialogue();
    this.screen = 'play';
    this.hover = null;
    this.sound.click();
  }

  frame() {
    this.input.update();
    this.renderer.draw(this);
    requestAnimationFrame(() => this.frame());
  }

  start() {
    const params = new URLSearchParams(window.location.search);
    const shot = params.get('shot');
    if (shot) {
      stageShot(this, shot);
      // Mode screenshot: tahan diam, tanpa suara.
      this.frame();
      return;
    }
    this.frame();
  }
}

const canvas = document.getElementById('game');
canvas.width = VIEW_W;
canvas.height = VIEW_H;
const game = new ArchiveGame(canvas);
window.__arsipTua = game; // untuk play-test otomatis dari console
game.start();
