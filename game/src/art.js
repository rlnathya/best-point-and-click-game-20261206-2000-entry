// ARSIP TUA — seni prosedural: semua gambar digambar dengan canvas 2D.
// Satu pekerjaan file ini: palet senja, tekstur kayu/kertas/batu, tokoh Rani
// dan Bimo yang terbaca lewat siluet, dan cahaya lentera. Tanpa gambar luar.

export const PALETTE = {
  wall: '#4a3423',
  wallDark: '#33241a',
  wood: '#6b4423',
  woodDark: '#4a2f18',
  gold: '#d9a441',
  paper: '#e8dcc0',
  ink: '#2b2118',
  dusk: '#1c2733',
  moon: '#cfe3ef',
  glow: '#ffb347',
  raniDress: '#7d2e3d',
  bimoCoat: '#2e4a6b',
};

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Papan kayu vertikal dengan urat.
export function drawWood(ctx, x, y, w, h, base, dark) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = dark;
  ctx.lineWidth = 1;
  for (let px = x + 8; px < x + w; px += 22) {
    ctx.beginPath();
    ctx.moveTo(px, y);
    ctx.bezierCurveTo(px + 4, y + h * 0.3, px - 4, y + h * 0.6, px + 2, y + h);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(x, y, w, 6);
}

// Lantai batu lorong.
export function drawStone(ctx, x, y, w, h) {
  ctx.fillStyle = '#3a3f45';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#23262b';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    const ry = y + (row * h) / 4;
    ctx.beginPath();
    ctx.moveTo(x, ry);
    ctx.lineTo(x + w, ry);
    ctx.stroke();
    for (let col = 0; col < 5; col++) {
      const cx = x + ((col + (row % 2) * 0.5) * w) / 5;
      ctx.beginPath();
      ctx.moveTo(cx, ry);
      ctx.lineTo(cx, ry + h / 4);
      ctx.stroke();
    }
  }
}

// Dinding bata menara.
export function drawBrick(ctx, x, y, w, h) {
  ctx.fillStyle = '#5a3a30';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#3d2721';
  ctx.lineWidth = 2;
  const bh = 26;
  for (let row = 0; row * bh < h; row++) {
    const ry = y + row * bh;
    ctx.beginPath();
    ctx.moveTo(x, ry);
    ctx.lineTo(x + w, ry);
    ctx.stroke();
    const off = (row % 2) * 40;
    for (let cx = x + off; cx < x + w; cx += 80) {
      ctx.beginPath();
      ctx.moveTo(cx, ry);
      ctx.lineTo(cx, ry + bh);
      ctx.stroke();
    }
  }
}

// Bingkai potret berukir emas.
export function drawPortraitFrame(ctx, x, y, w, h, open) {
  ctx.fillStyle = '#8a6d2f';
  ctx.fillRect(x - 8, y - 8, w + 16, h + 16);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
  if (open) {
    // Kanvas terangkat: brankas baja di baliknya, terbaca jelas.
    ctx.fillStyle = '#17100a';
    ctx.fillRect(x, y, w, h);
    // Pintu brankas baja
    ctx.fillStyle = '#4a4f55';
    ctx.fillRect(x + 12, y + 14, w - 24, h - 28);
    ctx.strokeStyle = '#2c3036';
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 12, y + 14, w - 24, h - 28);
    // Paku keling di sudut pintu
    ctx.fillStyle = '#8a8f96';
    for (const [rx, ry] of [[x + 22, y + 24], [x + w - 22, y + 24], [x + 22, y + h - 24], [x + w - 22, y + h - 24]]) {
      ctx.beginPath();
      ctx.arc(rx, ry, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    // Roda pemutar + gagang
    ctx.fillStyle = '#2c3036';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h * 0.42, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c8ccd2';
    ctx.lineWidth = 3;
    for (let a = 0; a < 4; a++) {
      const t = (a * Math.PI) / 2 + 0.4;
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y + h * 0.42);
      ctx.lineTo(x + w / 2 + Math.cos(t) * 20, y + h * 0.42 + Math.sin(t) * 20);
      ctx.stroke();
    }
    ctx.fillStyle = '#c8ccd2';
    ctx.fillRect(x + w / 2 - 30, y + h * 0.66, 60, 7);
    // Lubang kunci berpendar fosfor
    ctx.save();
    ctx.shadowColor = '#7dff9a';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#9fe8a8';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h * 0.8, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }
  // Lukisan penjaga mercusuar: langit senja, laut, dan lentera.
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#e8a54b');
  g.addColorStop(0.45, '#2c4a6b');
  g.addColorStop(1, '#101c28');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  // Bintang
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  for (const [sx, sy] of [[x + w * 0.2, y + h * 0.12], [x + w * 0.8, y + h * 0.08], [x + w * 0.62, y + h * 0.18]]) {
    ctx.fillRect(sx, sy, 2, 2);
  }
  // Laut bergelombang
  ctx.strokeStyle = 'rgba(207,227,239,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + h * 0.82);
  ctx.quadraticCurveTo(x + w * 0.3, y + h * 0.78, x + w * 0.55, y + h * 0.84);
  ctx.quadraticCurveTo(x + w * 0.8, y + h * 0.9, x + w, y + h * 0.82);
  ctx.stroke();
  // Mercusuar kecil di kejauhan
  ctx.fillStyle = '#0c1420';
  ctx.fillRect(x + w * 0.74, y + h * 0.42, 10, h * 0.4);
  ctx.fillStyle = '#7d2e3d';
  ctx.fillRect(x + w * 0.74, y + h * 0.42, 10, 8);
  // Penjaga: jubah, wajah, janggut, lentera menyala
  ctx.fillStyle = '#0c1420';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.2, y + h);
  ctx.quadraticCurveTo(x + w * 0.38, y + h * 0.5, x + w * 0.58, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(x + w * 0.38, y + h * 0.4, w * 0.11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8d8d8';
  ctx.beginPath();
  ctx.arc(x + w * 0.38, y + h * 0.48, w * 0.09, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = PALETTE.glow;
  ctx.beginPath();
  ctx.arc(x + w * 0.62, y + h * 0.6, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,179,71,0.25)';
  ctx.beginPath();
  ctx.arc(x + w * 0.62, y + h * 0.6, 24, 0, Math.PI * 2);
  ctx.fill();
}

// Rani, arsiparis muda: gaun merah marun, rambut disanggul, siluet jelas.
export function drawRani(ctx, x, y, s, talking) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // Gaun dengan lipatan + sabuk emas
  ctx.fillStyle = PALETTE.raniDress;
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.quadraticCurveTo(-20, -52, -8, -62);
  ctx.lineTo(8, -62);
  ctx.quadraticCurveTo(20, -52, 16, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-6, -58);
  ctx.quadraticCurveTo(-8, -30, -6, -4);
  ctx.moveTo(6, -58);
  ctx.quadraticCurveTo(8, -30, 6, -4);
  ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(-14, -34, 28, 4);
  // Kerah putih
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(-8, -62);
  ctx.lineTo(0, -54);
  ctx.lineTo(8, -62);
  ctx.lineTo(0, -66);
  ctx.closePath();
  ctx.fill();
  // Kepala + sanggul + jepit emas + wajah
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -76, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241811';
  ctx.beginPath();
  ctx.arc(0, -80, 11, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -88, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(5, -88, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241811';
  ctx.beginPath();
  ctx.arc(-4, -77, 1.6, 0, Math.PI * 2);
  ctx.arc(4, -77, 1.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a4a3a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-2, -70);
  ctx.quadraticCurveTo(0, -68, 2, -70);
  ctx.stroke();
  // Lengan menunjuk / memegang buku
  ctx.strokeStyle = '#e8b98a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-8, -56);
  ctx.lineTo(-22, -40);
  ctx.stroke();
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(-30, -44, 14, 18);
  if (talking) {
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(14, -84, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Bimo, penyelidik: mantel biru, topi, berjalan ke hotspot.
export function drawBimo(ctx, x, y, s, walking, dir) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * dir, s);
  const bob = walking ? Math.sin(Date.now() / 90) * 2 : 0;
  ctx.translate(0, bob);
  ctx.fillStyle = PALETTE.bimoCoat;
  ctx.beginPath();
  ctx.moveTo(-12, 0);
  ctx.quadraticCurveTo(-14, -40, -6, -48);
  ctx.lineTo(6, -48);
  ctx.quadraticCurveTo(14, -40, 12, 0);
  ctx.closePath();
  ctx.fill();
  // Kancing mantel + saku
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(0, -38, 2, 0, Math.PI * 2);
  ctx.arc(0, -28, 2, 0, Math.PI * 2);
  ctx.arc(0, -18, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -60, 10, 0, Math.PI * 2);
  ctx.fill();
  // Mata + kumis
  ctx.fillStyle = '#241811';
  ctx.beginPath();
  ctx.arc(-3.5, -61, 1.5, 0, Math.PI * 2);
  ctx.arc(3.5, -61, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a18';
  ctx.fillRect(-5, -56, 10, 2.5);
  ctx.fillStyle = '#2e4a6b';
  ctx.fillRect(-13, -68, 26, 6);
  ctx.beginPath();
  ctx.arc(0, -66, 11, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(-13, -64, 26, 2);
  ctx.restore();
}

// Lentera gantung: cahaya hangat dengan radius sesuai minyak.
export function drawLampGlow(ctx, x, y, oil) {
  const r = 60 + (oil / 100) * 160;
  const g = ctx.createRadialGradient(x, y, 10, x, y, r);
  const a = 0.35 + (oil / 100) * 0.3;
  g.addColorStop(0, `rgba(255,179,71,${a})`);
  g.addColorStop(1, 'rgba(255,179,71,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a18';
  ctx.fillRect(x - 2, y - 60, 4, 26);
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.moveTo(x - 14, y - 34);
  ctx.lineTo(x + 14, y - 34);
  ctx.lineTo(x + 9, y - 8);
  ctx.lineTo(x - 9, y - 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(x, y - 20, 6 + (oil / 100) * 4, 0, Math.PI * 2);
  ctx.fill();
}

// Butir debu / grain supaya lukisan tidak datar.
export function drawGrain(ctx, w, h, seed) {
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.fillStyle = '#000';
  let s = seed;
  for (let i = 0; i < 220; i++) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const x = (s % w);
    s = (s * 1664525 + 1013904223) >>> 0;
    const y = (s % h);
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.restore();
}
