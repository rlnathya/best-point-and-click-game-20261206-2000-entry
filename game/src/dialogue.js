// ARSIP TUA — dialog: Rani mengingat perbuatan pemain.
// Satu pekerjaan file ini: tahap cerita, baris dialog yang berubah tiap
// penemuan, dan jurnal 12 petunjuk. Tanpa ini, NPC terasa mati.

import { RANI_LINES, CLUES } from './config.js';

// Urutan tahap cerita; tiap penemuan memajukan tahap Rani.
const STAGE_ORDER = ['start', 'letter', 'key', 'drawer', 'chest', 'map', 'logread', 'win'];

export class Dialogue {
  constructor() {
    this.stage = 'start';
    this.lineIndex = 0;
    this.cluesFound = [];
    this.journalOpen = false;
  }

  currentLines() {
    return RANI_LINES[this.stage] || RANI_LINES.start;
  }

  currentLine() {
    const lines = this.currentLines();
    return lines[this.lineIndex % lines.length];
  }

  nextLine() {
    this.lineIndex++;
    return this.currentLine();
  }

  // Majukan tahap hanya ke depan — Rani tidak pernah lupa.
  advanceTo(stage) {
    if (STAGE_ORDER.indexOf(stage) > STAGE_ORDER.indexOf(this.stage)) {
      this.stage = stage;
      this.lineIndex = 0;
      return true;
    }
    return false;
  }

  addClue(index) {
    if (index < 0 || index >= CLUES.length) return false;
    if (this.cluesFound.includes(index)) return false;
    this.cluesFound.push(index);
    return true;
  }

  clueTexts() {
    return this.cluesFound.map((i) => CLUES[i]);
  }
}
