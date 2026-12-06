// ARSIP TUA — render: melukis semua yang terlihat di layar.
// Satu pekerjaan file ini: menggambar ruangan, hotspot, tokoh, HUD lentera,
// bar dialog, strip inventory, jurnal, dan layar akhir. Semua prosedural.

import { ROOMS, ITEM_DEFS, VIEW_W, VIEW_H, OIL_DIM_BELOW, WIN_LINES, GAME_TITLE, GAME_SUBTITLE } from './config.js';
import { PALETTE, drawWood, drawStone, drawBrick, drawPortraitFrame, drawRani, drawBimo, drawLampGlow, drawGrain, roundRect } from './art.js';

export class Renderer {
  constructor(ctx) {
    this.ctx = ctx;
  }

  draw(game) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, VIEW_W, VIEW_H);
    if (game.screen === 'title') { this.drawTitle(game); return; }
    if (game.state.won) { this.drawWin(game); return; }
    this.drawRoom(game);
    this.drawHotspots(game);
    this.drawCharacters(game);
    this.drawHud(game);
    this.drawDialogue(game);
    this.drawInventory(game);
    if (game.dialogue.journalOpen) this.drawJournal(game);
  }

  drawRoom(game) {
    const ctx = this.ctx;
    const room = game.state.room;
    const dim = game.state.dim;
    if (room === 'arsip') {
      const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
      g.addColorStop(0, '#5a4028');
      g.addColorStop(1, '#2e2013');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      drawWood(ctx, 0, 0, VIEW_W, 300, '#6b4423', '#4a2f18');
      ctx.fillStyle = '#7a5a35';
      ctx.fillRect(0, 540, VIEW_W, 180);
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      for (let x = 0; x < VIEW_W; x += 90) ctx.fillRect(x, 540, 3, 180);
      // Rak buku
      ctx.fillStyle = '#3a2415';
      ctx.fillRect(60, 150, 240, 300);
      for (let shelf = 0; shelf < 4; shelf++) {
        const sy = 170 + shelf * 72;
        ctx.fillStyle = '#54341c';
        ctx.fillRect(68, sy + 52, 224, 8);
        for (let b = 0; b < 8; b++) {
          ctx.fillStyle = ['#7d2e3d', '#2e4a6b', '#5a6b2e', '#8a6d2f', '#4a2e5a'][ (shelf * 8 + b) % 5];
          ctx.fillRect(74 + b * 27, sy, 22, 52);
        }
      }
      // Meja + laci
      ctx.fillStyle = '#4a2f18';
      ctx.fillRect(890, 380, 240, 140);
      ctx.fillStyle = '#6b4423';
      ctx.fillRect(890, 380, 240, 18);
      ctx.fillStyle = '#54341c';
      ctx.fillRect(910, 410, 90, 60);
      ctx.fillStyle = PALETTE.gold;
      ctx.beginPath();
      ctx.arc(955, 440, 6, 0, Math.PI * 2);
      ctx.fill();
      if (game.state.flags.drawerOpen) {
        ctx.fillStyle = '#2a1a0e';
        ctx.fillRect(910, 410, 90, 60);
      }
      // Potret
      drawPortraitFrame(ctx, 560, 90, 160, 210, game.state.flags.portraitOpen);
      // Pintu lorong
      ctx.fillStyle = '#3a2415';
      ctx.fillRect(1150, 180, 110, 340);
      ctx.fillStyle = PALETTE.gold;
      ctx.beginPath();
      ctx.arc(1240, 350, 6, 0, Math.PI * 2);
      ctx.fill();
      // Jendela senja
      ctx.fillStyle = '#c96f2e';
      ctx.fillRect(330, 90, 130, 180);
      ctx.fillStyle = '#e8a54b';
      ctx.fillRect(340, 100, 110, 160);
      ctx.fillStyle = '#7d2e3d';
      ctx.beginPath();
      ctx.arc(395, 230, 34, 0, Math.PI * 2);
      ctx.fill();
      // Lentera gantung
      drawLampGlow(ctx, 640, 60, game.state.oil);
    } else if (room === 'lorong') {
      const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
      g.addColorStop(0, '#232c38');
      g.addColorStop(1, '#12161d');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      drawStone(ctx, 0, 300, VIEW_W, 240);
      ctx.fillStyle = '#2c3138';
      ctx.fillRect(0, 540, VIEW_W, 180);
      // Jendela bulan
      ctx.fillStyle = '#0c1420';
      ctx.fillRect(120, 110, 200, 260);
      ctx.fillStyle = PALETTE.moon;
      ctx.beginPath();
      ctx.arc(220, 190, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8fa8bc';
      ctx.beginPath();
      ctx.arc(206, 182, 10, 0, Math.PI * 2);
      ctx.arc(232, 200, 7, 0, Math.PI * 2);
      ctx.fill();
      if (game.state.dim) {
        ctx.fillStyle = '#9fe8a8';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('1962', 150, 330);
        ctx.fillStyle = 'rgba(159,232,168,0.35)';
        ctx.fillRect(140, 300, 160, 44);
      }
      // Peti besi
      ctx.fillStyle = '#3d434b';
      ctx.fillRect(520, 400, 240, 130);
      ctx.fillStyle = '#565e68';
      ctx.fillRect(520, 400, 240, 20);
      ctx.fillStyle = PALETTE.gold;
      ctx.fillRect(625, 440, 30, 40);
      if (game.state.flags.chestOpen) {
        ctx.fillStyle = '#14181d';
        ctx.fillRect(540, 420, 200, 90);
      }
      // Tangga menara
      ctx.fillStyle = '#4a4038';
      for (let s = 0; s < 6; s++) {
        ctx.fillRect(940 + s * 8, 520 - s * 58, 200 - s * 8, 58);
      }
      ctx.fillStyle = '#1a120c';
      ctx.fillRect(1060, 160, 80, 60);
      drawLampGlow(ctx, 640, 60, game.state.oil);
    } else {
      // menara
      const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
      g.addColorStop(0, '#3d2c22');
      g.addColorStop(1, '#1c130d');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      drawBrick(ctx, 0, 0, VIEW_W, 300);
      ctx.fillStyle = '#6b5636';
      ctx.fillRect(0, 540, VIEW_W, 180);
      // Peta dinding
      ctx.fillStyle = '#8a6d2f';
      ctx.fillRect(880, 100, 260, 220);
      ctx.fillStyle = PALETTE.paper;
      ctx.fillRect(890, 110, 240, 200);
      ctx.strokeStyle = '#2b2118';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(900, 290);
      ctx.quadraticCurveTo(980, 200, 1000, 140);
      ctx.quadraticCurveTo(1060, 180, 1120, 130);
      ctx.stroke();
      ctx.fillStyle = '#7d2e3d';
      ctx.beginPath();
      ctx.arc(1000, 140, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2b2118';
      ctx.font = '14px Georgia, serif';
      ctx.fillText('TANJUNG KARANG', 920, 300);
      // Meja log
      ctx.fillStyle = '#4a2f18';
      ctx.fillRect(480, 330, 320, 190);
      ctx.fillStyle = '#6b4423';
      ctx.fillRect(480, 330, 320, 16);
      ctx.fillStyle = PALETTE.paper;
      ctx.fillRect(560, 360, 160, 110);
      ctx.strokeStyle = '#2b2118';
      for (let l = 0; l < 5; l++) {
        ctx.beginPath();
        ctx.moveTo(570, 380 + l * 18);
        ctx.lineTo(700, 380 + l * 18);
        ctx.stroke();
      }
      if (game.state.dim && game.state.hasItem('logFragment')) {
        ctx.fillStyle = '#9fe8a8';
        ctx.font = 'bold 15px Georgia, serif';
        ctx.fillText('"Minyak habis. Cahaya padam."', 560, 430);
      }
      // Lentera besar
      ctx.fillStyle = '#3a2a18';
      ctx.fillRect(120, 120, 180, 300);
      ctx.fillStyle = game.state.flags.bigLampLit ? '#ffe9a8' : '#241a10';
      ctx.beginPath();
      ctx.arc(210, 250, 55, 0, Math.PI * 2);
      ctx.fill();
      if (game.state.flags.bigLampLit) drawLampGlow(ctx, 210, 250, 100);
      drawLampGlow(ctx, 640, 60, game.state.oil);
    }
    if (dim) {
      ctx.fillStyle = 'rgba(8,10,24,0.55)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    }
    drawGrain(ctx, VIEW_W, VIEW_H, 7);
  }

  drawHotspots(game) {
    const ctx = this.ctx;
    const room = ROOMS[game.state.room];
    for (const hs of room.hotspots) {
      const hovered = game.hover && game.hover.id === hs.id;
      ctx.save();
      ctx.strokeStyle = hovered ? '#ffd97a' : 'rgba(255,217,122,0.55)';
      ctx.lineWidth = hovered ? 3 : 1.5;
      ctx.setLineDash([8, 6]);
      roundRect(ctx, hs.x, hs.y, hs.w, hs.h, 10);
      ctx.stroke();
      ctx.setLineDash([]);
      // Ikon kecil + label selalu terlihat
      ctx.fillStyle = hovered ? '#ffd97a' : '#e8dcc0';
      ctx.font = 'bold 15px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText((hovered ? '▶ ' : '○ ') + hs.label, hs.x + hs.w / 2, hs.y - 8);
      ctx.restore();
    }
  }

  drawCharacters(game) {
    const ctx = this.ctx;
    if (game.state.room === 'arsip') {
      const talking = Date.now() - game.lastDialogueAt < 900;
      drawRani(ctx, 800, 560, 1.35, talking);
    }
    const b = game.state.bimo;
    drawBimo(ctx, b.x, b.y, 1.15, b.walking, b.dir);
  }

  drawHud(game) {
    const ctx = this.ctx;
    const st = game.state;
    // Bilah atas: judul, ruangan, minyak, korek, teka-teki
    ctx.fillStyle = 'rgba(10,8,6,0.72)';
    ctx.fillRect(0, 0, VIEW_W, 46);
    ctx.fillStyle = '#e8dcc0';
    ctx.font = 'bold 18px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${GAME_TITLE} — ${ROOMS[st.room].name}`, 16, 30);
    ctx.textAlign = 'right';
    ctx.fillText(`Teka-teki ${st.puzzlesSolved}/9  •  Petunjuk ${game.dialogue.cluesFound.length}/12`, 800, 30);
    // Meter minyak lentera
    ctx.fillStyle = '#2b2118';
    roundRect(ctx, 830, 12, 180, 22, 8);
    ctx.fill();
    const oilW = 176 * (st.oil / 100);
    ctx.fillStyle = st.dim ? '#ff7a3c' : '#ffb347';
    if (oilW > 2) { roundRect(ctx, 832, 14, oilW, 18, 6); ctx.fill(); }
    ctx.fillStyle = '#e8dcc0';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Minyak ${st.oil}%`, 1020, 29);
    ctx.fillText(`Korek ×${st.matches}`, 1080, 29);
    ctx.fillText('[J] Jurnal', 1180, 29);
    ctx.textAlign = 'left';
    // Pesan aksi (tengah atas)
    if (st.message && Date.now() < st.messageUntil) {
      ctx.fillStyle = 'rgba(10,8,6,0.8)';
      const w = Math.min(900, ctx.measureText(st.message).width + 40);
      roundRect(ctx, (VIEW_W - w) / 2, 56, w, 40, 10);
      ctx.fill();
      ctx.fillStyle = '#ffe9a8';
      ctx.font = '16px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(st.message, VIEW_W / 2, 82);
      ctx.textAlign = 'left';
    }
  }

  drawDialogue(game) {
    const ctx = this.ctx;
    // Bar dialog bawah: baris Rani + nama ruangan
    ctx.fillStyle = 'rgba(20,14,8,0.88)';
    roundRect(ctx, 16, 596, VIEW_W - 32, 54, 10);
    ctx.fill();
    ctx.strokeStyle = '#8a6d2f';
    ctx.lineWidth = 1.5;
    roundRect(ctx, 16, 596, VIEW_W - 32, 54, 10);
    ctx.stroke();
    ctx.fillStyle = '#ffd97a';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText('RANI — Arsiparis  •  klik Rani untuk bicara', 30, 616);
    ctx.fillStyle = '#f5ecd7';
    ctx.font = '16px Georgia, serif';
    ctx.fillText(game.dialogue.currentLine(), 30, 640, VIEW_W - 60);
  }

  drawInventory(game) {
    const ctx = this.ctx;
    const st = game.state;
    ctx.fillStyle = 'rgba(20,14,8,0.88)';
    roundRect(ctx, 16, 656, VIEW_W - 32, 52, 10);
    ctx.fill();
    ctx.fillStyle = '#ffd97a';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText('TAS', 30, 688);
    const items = st.inventory.length ? st.inventory : [null, null];
    items.forEach((id, i) => {
      const x = 90 + i * 150;
      ctx.fillStyle = st.selected === id ? '#5a4028' : '#2b2118';
      roundRect(ctx, x, 664, 140, 36, 8);
      ctx.fill();
      ctx.strokeStyle = st.selected === id ? '#ffd97a' : '#8a6d2f';
      ctx.lineWidth = 1.5;
      roundRect(ctx, x, 664, 140, 36, 8);
      ctx.stroke();
      ctx.fillStyle = '#f5ecd7';
      ctx.font = '15px Georgia, serif';
      ctx.fillText(id ? ITEM_DEFS[id].name : '— kosong —', x + 10, 688);
    });
    ctx.fillStyle = '#b8a888';
    ctx.font = '13px Georgia, serif';
    ctx.fillText('Klik objek untuk memilih • [D] redupkan • [R] ulang • [M] suara • [L] korek', 700, 688);
  }

  drawJournal(game) {
    const ctx = this.ctx;
    ctx.fillStyle = 'rgba(8,6,4,0.85)';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx.fillStyle = PALETTE.paper;
    roundRect(ctx, 240, 60, 800, 560, 12);
    ctx.fill();
    ctx.fillStyle = '#2b2118';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('JURNAL BIMO — Petunjuk', 640, 110);
    ctx.textAlign = 'left';
    ctx.font = '16px Georgia, serif';
    const clues = game.dialogue.clueTexts();
    if (!clues.length) ctx.fillText('Belum ada petunjuk. Periksa rak buku di Ruang Arsip.', 280, 160);
    clues.forEach((c, i) => ctx.fillText(`${i + 1}. ${c}`, 280, 160 + i * 36, 720));
    ctx.fillStyle = '#7d2e3d';
    ctx.font = '15px Georgia, serif';
    ctx.fillText('Tekan [J] atau klik di luar untuk menutup.', 280, 590);
    ctx.textAlign = 'left';
  }

  drawTitle(game) {
    const ctx = this.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    g.addColorStop(0, '#2c2118');
    g.addColorStop(1, '#120d08');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    drawWood(ctx, 0, 480, VIEW_W, 240, '#4a2f18', '#33200f');
    drawLampGlow(ctx, 640, 130, 90);
    drawPortraitFrame(ctx, 560, 200, 160, 210, false);
    drawRani(ctx, 300, 560, 1.5, false);
    drawBimo(ctx, 980, 560, 1.3, false, -1);
    ctx.fillStyle = '#e8dcc0';
    ctx.textAlign = 'center';
    ctx.font = 'bold 64px Georgia, serif';
    ctx.fillText(GAME_TITLE, 640, 120);
    ctx.fillStyle = '#d9a441';
    ctx.font = 'italic 28px Georgia, serif';
    ctx.fillText(GAME_SUBTITLE, 640, 162);
    ctx.fillStyle = '#f5ecd7';
    ctx.font = '17px Georgia, serif';
    ctx.fillText('Point-and-click misteri arsip: 3 ruangan • 9 teka-teki • 12 petunjuk • 24 dialog Rani • 2 akhir', 640, 470);
    ctx.fillText('Mekanik LENTERA: minyak meredup tiap aksi — dalam gelap, tinta fosfor bersinar.', 640, 498);
    ctx.fillStyle = '#ffd97a';
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillText('Klik untuk mulai  •  [M] suara  •  [J] jurnal  •  [R] ulang', 640, 560);
    ctx.textAlign = 'left';
  }

  drawWin(game) {
    const ctx = this.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    g.addColorStop(0, '#3d2c1a');
    g.addColorStop(1, '#120d08');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    drawLampGlow(ctx, 640, 160, 100);
    drawRani(ctx, 640, 420, 1.8, true);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffd97a';
    ctx.font = 'bold 44px Georgia, serif';
    ctx.fillText('LOG MERCUSUAR KEMBALI', 640, 110);
    ctx.fillStyle = '#f5ecd7';
    ctx.font = '20px Georgia, serif';
    const line = WIN_LINES[game.state.ending] || WIN_LINES.bright;
    ctx.fillText(line, 640, 500, 1000);
    ctx.fillStyle = '#e8dcc0';
    ctx.font = '17px Georgia, serif';
    ctx.fillText(`Teka-teki ${game.state.puzzlesSolved}/9  •  Petunjuk ${game.dialogue.cluesFound.length}/12  •  Korek tersisa ${game.state.matches}`, 640, 540);
    ctx.fillStyle = '#ffd97a';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('Tekan [R] untuk bermain lagi', 640, 600);
    ctx.textAlign = 'left';
  }
}
