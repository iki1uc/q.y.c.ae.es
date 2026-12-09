// rune.mana.fuel.js — q.y.c.µ.ae.es — SEIN
// Rune + Mana = Fuel — Comic 4 Live — Marschieren, Deuten, Wetterisieren

const RUNE_MANA = [
  { panel: 1, rune: "H", mana: 3, ort: "Houston", fuel: 1, wetter: "Gewitter", deutung: "Boden, steuern, Problem sehen — HALT" },
  { panel: 2, rune: "N", mana: 9, ort: "Nevada / Evo Tal", fuel: 1, wetter: "Heiß, trocken", deutung: "Wüste, testen — 3x Cocoon zu" },
  { panel: 3, rune: "E", mana: 27, ort: "Evocity", fuel: 1, wetter: "Wind, Stadtwind", deutung: "Stadt, zeigen — 3x Wach, Wissen" },
  { panel: 4, rune: "O", mana: 81, ort: "Nirvana", fuel: 1, wetter: "Klar, still", deutung: "Ruhe, Frieden — 3x Glaskugel Real — Ya" },
];

let comic_index = 0;

function comic_4_live() {
  const c = RUNE_MANA[comic_index];
  console.log("Comic", c.panel, "Rune", c.rune, "Mana", c.mana, "Fuel", c.fuel, "Ort", c.ort, "Wetter", c.wetter, "—", c.deutung);
  comic_index = (comic_index + 1) % 4; // Marschieren: 1 → 2 → 3 → 4 → 1
  return c;
}

// 1 Klick = 1 Panel = 1 Rune + 1 Mana = 1 Fuel = 1 Marsch
