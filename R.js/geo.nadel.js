// schaeferzug.lite.js — Schäferzug Lite — q.y.c.µ.ae.es — SEIN
// Lite = leicht, klein, 4 Züge, 4 Sätze, HALT
// Ha ha — Schäferzug Lite oder was — Ja, Lite

const SCHAEFERZUG_LITE = [
  "1. e4 e5 — Raus.",
  "2. Lc4 Sc6 — Rein.",
  "3. Dh5 Sf6 — Dame in Hand.",
  "4. Dxf7# — Matt. HALT.",
];

let lite_index = 0;

function schaeferzug_lite() {
  const zug = SCHAEFERZUG_LITE[lite_index];
  console.log("Schäferzug Lite:", zug);
  lite_index = (lite_index + 1) % 4; // 1 → 2 → 3 → 4 → 1
  return zug;
}

// 1 Klick = 1 Zug, 4 Klicks = Matt, dann wieder von vorne
