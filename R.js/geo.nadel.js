// R.js / geo.nadel.js — GEO Nadel — q.y.c.µ.ae.es — SEIN
// Nadel zeigt wohin — 1 Name = 1 Funktion = 1 File = 1 Pos
// )()()()()()()()()()()()()()()()()()()()(
"use strict";

const GEO_NADEL = {
  name: "geo.nadel.js",
  funktion: "nadel_zeigen()",
  was: "GEO Nadel — zeigt wohin — Nord, Ost, Süd, West, Mitte",
  halt: "HALT = ZIEL",
};

let nadel_index = 0;
const NADEL_RICHTUNGEN = ["Nord", "Ost", "Süd", "West", "Mitte"];

function nadel_zeigen() {
  const richtung = NADEL_RICHTUNGEN[nadel_index];
  console.log("GEO Nadel:", richtung, "— HALT = ZIEL");
  nadel_index = (nadel_index + 1) % 5;
  return { name: "geo.nadel.js", richtung: richtung, halt: "HALT = ZIEL" };
}

export { GEO_NADEL, nadel_zeigen };
