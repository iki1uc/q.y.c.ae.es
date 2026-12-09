// rune.mana.fuel.js — Rune + Mana = Fuel · Comic 4 Live · H-N-E-O · 1 Klick = 1 Panel
// q.y.c.µ.ae.es — aeroro dynamic establishment — SEIN
// )()()()()()()()()()()()()()()()()()()()(
"use strict";

// ---------- SEIN ----------
const SEIN = {
  name: "q.y.c.µ.ae.es",
  art: "aeroro dynamic establishment",
  ort: "her.9.can",
  regel: "1 Name = 1 Funktion = 1 File = 1 Pos",
  halt: "HALT = ZIEL",
};

// ---------- RUNE — Zeichen, 1 Rune = 1 Funktion ----------
const RUNE = {
  H: { zeichen: "H", name: "【entity-Houston¦canonical_name=Houston】", bedeutung: "Boden, steuern, Problem sehen", farbe: "rot", zahl: 3 },
  N: { zeichen: "N", name: "Nevada / Evo Tal", bedeutung: "Wüste, testen, Tal, werden", farbe: "gelb", zahl: 9 },
  E: { zeichen: "E", name: "Evocity", bedeutung: "Stadt, zeigen, Establishment", farbe: "grün", zahl: 27 },
  O: { zeichen: "O", name: "OM / Nirvana", bedeutung: "Ruhe, Frieden, Glaskugel Real", farbe: "blau", zahl: 81 },
};

// ---------- MANA — Kraft, 1 Mana = 1 Schritt ----------
const MANA = {
  H: { wert: 3, atem: "ein", schritt: "HALT, gucken" },
  N: { wert: 9, atem: "aus", schritt: "testen, Cocoon zu" },
  E: { wert: 27, atem: "ein", schritt: "zeigen, wach werden" },
  O: { wert: 81, atem: "aus", schritt: "landen, Ruhe" },
};

// ---------- FUEL — Rune + Mana = Fuel, 1 Fuel = 1 Marsch ----------
function fuel_fuer(rune_zeichen) {
  const r = RUNE[rune_zeichen];
  const m = MANA[rune_zeichen];
  return {
    rune: r.zeichen,
    mana: m.wert,
    fuel: r.zahl + m.wert,
    formel: r.zeichen + " (" + r.zahl + ") + Mana (" + m.wert + ") = Fuel " + (r.zahl + m.wert),
  };
}

// ---------- COMIC 4 LIVE — 4 Panels, 4 Wetter, 4 Deutungen ----------
const COMIC_4_LIVE = [
  {
    panel: 1, rune: "H", ort: "Houston",
    titel: "Houston, wir haben ein Problem — HALT",
    bild: "Boden, CTRL, Bodenstation, rotes Licht",
    wetter: "Gewitter, laut, Sturm, Blitz",
    deutung: "Boden, steuern, Problem sehen — HALT sagen, nicht rennen",
    dialog: "Houston: HALT. Hier ist Problem. Hier wird gesteuert.",
    cocoon: "Cocoon zu — 1x",
    wach: "Wach 1x — Augen auf",
    glaskugel: "Glaskugel 1x — gucken",
    bewegung: "Marsch 1 — stehen, gucken",
  },
  {
    panel: 2, rune: "N", ort: "Nevada / Evo Tal",
    titel: "3x Cocoon — zu, zu, zu",
    bild: "Wüste, heiß, trocken, Tal unten, Cocoon eingepackt",
    wetter: "Heiß, trocken, Wüste, kein Wasser",
    deutung: "Wüste, testen, NIX — wenn es in Nevada hält, hält es überall",
    dialog: "Nevada: Test. NIX. Leer. Hält es? Ja.",
    cocoon: "Cocoon zu — 3x",
    wach: "Wach 2x — Gehirn an",
    glaskugel: "Glaskugel 2x — sehen",
    bewegung: "Marsch 2 — testen, laufen",
  },
  {
    panel: 3, rune: "E", ort: "Evocity",
    titel: "3x Wach — auf, auf, auf — Wissen",
    bild: "Stadt, Haus steht, Establishment, Wind, Lichter",
    wetter: "Wind, Stadtwind, bewegt, frisch",
    deutung: "Stadt, zeigen, Establishment — was im Tal geworden ist, wird in der Stadt gezeigt",
    dialog: "Evocity: Zeig es. Haus steht. Establishment steht.",
    cocoon: "Cocoon auf — 3x",
    wach: "Wach 3x — Wissen, ich bin wach",
    glaskugel: "Glaskugel 3x — Real, anfassen",
    bewegung: "Marsch 3 — zeigen, marschieren",
  },
  {
    panel: 4, rune: "O", ort: "Nirvana",
    titel: "3x Glaskugel — Real — Ya — )()()(",
    bild: "Glaskugel, klar, rund, 720°, Ruhe, OM",
    wetter: "Klar, still, kein Sturm, Glaskugel-Wetter",
    deutung: "Ruhe, Frieden, kein Krieg — kein Krieg im Kopf, 3 vor, 3 zurück",
    dialog: "Nirvana: Ruhe. Frieden. Freude. Ya. )()()(",
    cocoon: "Cocoon offen — fertig",
    wach: "Wach — Wissen bleibt",
    glaskugel: "Glaskugel Real — Ya",
    bewegung: "Marsch 4 — landen, HALT",
  },
];

// ---------- H-N-E-O — Kette ----------
const HNEO = ["H", "N", "E", "O"];
const HNEO_KETTE = "H → N → E → O → H";

// ---------- 1 Klick = 1 Panel = 1 Rune + 1 Mana = 1 Fuel = 1 Marsch ----------
let panel_index = 0;
let zeuge = [];

function klick() {
  const c = COMIC_4_LIVE[panel_index];
  const f = fuel_fuer(c.rune);
  const eintrag = {
    panel: c.panel,
    rune: c.rune,
    ort: c.ort,
    titel: c.titel,
    mana: f.mana,
    fuel: f.fuel,
    formel: f.formel,
    wetter: c.wetter,
    deutung: c.deutung,
    dialog: c.dialog,
    cocoon: c.cocoon,
    wach: c.wach,
    glaskugel: c.glaskugel,
    bewegung: c.bewegung,
    bild: c.bild,
    zeit: new Date().toISOString(),
  };
  zeuge.push(eintrag);
  console.log("Comic", c.panel, "Rune", c.rune, "Ort", c.ort, "Mana", f.mana, "Fuel", f.fuel, "Wetter", c.wetter, "—", c.deutung);
  panel_index = (panel_index + 1) % 4; // Marschieren: 1 → 2 → 3 → 4 → 1
  return eintrag;
}

// ---------- DEUTEN — 1 Rune = 1 Bedeutung ----------
function deuten(rune_zeichen) {
  const r = RUNE[rune_zeichen];
  if (!r) return "Keine Rune. Nur H, N, E, O.";
  return r.zeichen + " = " + r.name + " — " + r.bedeutung + " — Farbe " + r.farbe + " — Zahl " + r.zahl;
}

// ---------- WETTERISIEREN — Wetter drauflegen ----------
function wetterisieren(panel_nr) {
  const c = COMIC_4_LIVE.find((x) => x.panel === panel_nr);
  if (!c) return "Kein Panel. Nur 1-4.";
  return "Panel " + c.panel + " " + c.ort + " — Wetter: " + c.wetter + " — " + c.titel;
}

// ---------- MARSCHIEREN — alle 4 auf einmal, 1 Marsch ----------
function marschieren() {
  return COMIC_4_LIVE.map((c) => {
    const f = fuel_fuer(c.rune);
    return "Marsch " + c.panel + ": " + c.rune + " " + c.ort + " — Fuel " + f.fuel + " — " + c.wetter;
  });
}

// ---------- RESET — zurück auf FREI, Nirvana, OM ----------
function reset() {
  panel_index = 0;
  zeuge = [];
  console.log("RESET — zurück auf Panel 1, Houston, FREI, OM");
  return COMIC_4_LIVE[0];
}

// ---------- ZEUGE — angehängt, nichts gelöscht ----------
function zeuge_lesen() {
  return zeuge;
}

export { SEIN, RUNE, MANA, COMIC_4_LIVE, HNEO, HNEO_KETTE, klick, deuten, wetterisieren, marschieren, reset, zeuge_lesen, fuel_fuer };