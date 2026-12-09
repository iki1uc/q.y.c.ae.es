// her.9.can / au.to.zo.om.js
// q.y.c.µ.ae.es — aeroro dynamic establishment — SEIN
// au.to.zo.om = Auto zum Zoom, OM — 1 Name = 1 Funktion = 1 File = 1 Pos
// )()()()()()()()()()()()()()()()()()()()(

// AU = Augen auf, TO = zum Ziel, ZO = Zoom, OM = Kreis, HALT
const AU_TO_ZO_OM = {
  sein: "q.y.c.µ.ae.es",
  ort: "her.9.can",
  funktion: "au.to.zo.om",
  regel: "1 Name = 1 Funktion = 1 File = 1 Pos",
  halt: "HALT = ZIEL",
};

// ZOOM-Stufen — Houston → Nevada → Evo Tal → Evocity → Nirvana
// 0 = ganz raus, 730 FREI, 1 = ganz rein, 003.WORK.ZEN.906
const ZOOM_STUFEN = [
  { stufe: 0, name: "FREI", wert: 730, ort: "Nirvana", aktion: "raus, weit, OM" },
  { stufe: 1, name: "HOUSTON", wert: 3, ort: "Houston", aktion: "Boden, steuern, Problem sehen" },
  { stufe: 2, name: "NEVADA", wert: 9, ort: "Nevada", aktion: "Wüste, testen, NIX" },
  { stufe: 3, name: "EVO_TAL", wert: 27, ort: "Evo Tal", aktion: "Tal, werden, Cocoon" },
  { stufe: 4, name: "EVOCITY", wert: 81, ort: "Evocity", aktion: "Stadt, zeigen, Establishment" },
  { stufe: 5, name: "HER", wert: 243, ort: "her.9.can", aktion: "HERDfeuer, VESTA, 003.WORK.ZEN.906" },
];

// AUTO-ZOOM — nicht manuell, auto. 1 Klick = 1 Stufe weiter, dann HALT
let zoom_index = 0;

function au_to_zo_om() {
  const z = ZOOM_STUFEN[zoom_index];
  console.log("au.to.zo.om:", z.stufe, z.name, "wert:", z.wert, "ort:", z.ort, "-", z.aktion);
  // Nächste Stufe, dann wieder von vorne, immer im Kreis, )()(
  zoom_index = (zoom_index + 1) % ZOOM_STUFEN.length;
  return z;
}

function au_to_zo_om_reset() {
  zoom_index = 0;
  console.log("au.to.zo.om RESET — zurück auf FREI, 730, Nirvana, OM");
  return ZOOM_STUFEN[0];
}

// 1 Klick = 1 Zoom, nicht mehr, kein Loop, nur auf Klick
console.log("au.to.zo.om READY —", AU_TO_ZO_OM.sein, "-", AU_TO_ZO_OM.ort, "- 1 Klick = 1 Zoom");
