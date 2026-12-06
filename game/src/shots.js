// ARSIP TUA — staging screenshot: keadaan game yang nyata dan bisa diulang.
// Satu pekerjaan file ini: saat halaman dibuka dengan ?shot=cover|potret|
// lorong|akhir, susun keadaan game yang sebenarnya (bukan gambar tempelan)
// dan tahan diam untuk kamera. Screenshot diambil dari game yang jalan.

export function stageShot(game, name) {
  const st = game.state;
  const dlg = game.dialogue;
  game.screen = 'play';
  if (name === 'cover') {
    // Sampul: arsip, Rani, 3 hotspot, dialog, inventory berisi 2 objek.
    st.room = 'arsip';
    st.flags.codeKnown = true;
    st.flags.fragments = 1;
    st.inventory = ['brassKey', 'tornLetter'];
    dlg.stage = 'key';
    dlg.lineIndex = 0;
    dlg.cluesFound = [0, 1, 2];
    st.puzzlesSolved = 2;
    st.oil = 82;
    st.bimo.x = 640;
    game.hover = { id: 'drawer', label: 'Buka laci', x: 1010, y: 450 };
    game.lastDialogueAt = Date.now();
    return;
  }
  if (name === 'potret') {
    // Potret terbuka dalam gelap: tinta fosfor dan kunci kuningan.
    st.room = 'arsip';
    st.flags.codeKnown = true;
    st.flags.portraitOpen = true;
    st.inventory = ['brassKey', 'tornLetter'];
    dlg.stage = 'key';
    dlg.lineIndex = 1;
    dlg.cluesFound = [0, 1, 2];
    st.puzzlesSolved = 2;
    st.oil = 30;
    st.bimo.x = 620;
    game.hover = { id: 'portrait', label: 'Periksa potret', x: 640, y: 200 };
    game.lastDialogueAt = Date.now();
    return;
  }
  if (name === 'lorong') {
    // Lorong tangga: jendela bulan, peti besi, angka fosfor 1962.
    st.room = 'lorong';
    st.flags.codeKnown = true;
    st.flags.drawerOpen = true;
    st.flags.fragments = 2;
    st.inventory = ['brassKey', 'tornLetter', 'matches', 'logFragment'];
    dlg.stage = 'drawer';
    dlg.lineIndex = 0;
    dlg.cluesFound = [0, 1, 2, 3, 4, 5, 6];
    st.puzzlesSolved = 4;
    st.oil = 28;
    st.bimo.x = 700;
    game.hover = { id: 'chest', label: 'Buka peti', x: 640, y: 465 };
    game.lastDialogueAt = Date.now();
    return;
  }
  if (name === 'akhir') {
    // Layar menang: Akhir Terang, log kembali ke Rani.
    st.room = 'arsip';
    st.flags.codeKnown = true;
    st.flags.portraitOpen = true;
    st.flags.drawerOpen = true;
    st.flags.chestOpen = true;
    st.flags.mapTaken = true;
    st.flags.logRead = true;
    st.flags.logGiven = true;
    st.flags.bigLampLit = true;
    st.flags.fragments = 3;
    st.inventory = ['tornLetter', 'matches', 'towerKey', 'map', 'lighthouseLog'];
    dlg.stage = 'win';
    dlg.lineIndex = 0;
    dlg.cluesFound = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    st.puzzlesSolved = 9;
    st.oil = 64;
    st.matches = 2;
    st.won = true;
    st.ending = 'bright';
    game.lastDialogueAt = Date.now();
  }
}
