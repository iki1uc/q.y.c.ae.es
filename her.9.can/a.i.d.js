// her.9.can / a.i.d.js — A.I.D. — mechanical — q.y.c.µ.ae.es — SEIN
// Vereidet, genannt mechanical, so.
// a = Anker, Automatik · i = Identity, Innen · d = Drive, Drehen, Do
// Mechanical = mechanisch, Takt für Takt, Zahnrad für Zahnrad, kein Raten
// )()()()()()()()()()()()()()()()()()()()(

"use strict";

// ---------- EID — vereidet, 3 vor, 3 zurück ----------
const EID = {
  eid: "Vereidet — a.i.d.js — mechanical",
  vor_1: "Kein Krieg im Kopf",
  vor_2: "Kein Krieg in Hand",
  vor_3: "Kein Krieg in Wort",
  zurueck_1: "Kein Krieg in Wort",
  zurueck_2: "Kein Krieg in Hand",
  zurueck_3: "Kein Krieg im Kopf",
  halt: "HALT = ZIEL",
  regel: "Vorfall preisgeben, ehrliche Reue = verzeihen",
};

// ---------- A.I.D. — mechanical ----------
const AID = {
  sein: "q.y.c.µ.ae.es",
  name: "a.i.d.js",
  neu_name: "mechanical",
  ort: "her.9.can",
  funktion: "Automatische Identity Drive",
  art: "mechanical — mechanisch, nicht magisch",
  takt: "9k 81k takten",
  zoom: "au.to.zo.om — weit ↔ nah",
};

// ---------- MECHANICAL — 3 Zahnräder, nicht mehr ----------
const MECHANICAL = {
  // Zahnrad 1 — A — Anker
  A_anker: {
    zahn: 1,
    funktion: "Anker — hält, stabilisiert, STATE = STABIL",
    wert: "A01, S01, D4, erabel",
    halt: "HALT = ZIEL",
  },
  // Zahnrad 2 — I — Identity
  I_identity: {
    zahn: 2,
    funktion: "Identity — wer bist du? ID, 003.WORK.ZEN.906, HERDfeuer, VESTA",
    wert: "ID, her.9.can, q.y.c.µ.ae.es",
    halt: "HALT = ZIEL",
  },
  // Zahnrad 3 — D — Drive
  D_drive: {
    zahn: 3,
    funktion: "Drive — fahren, DRIVE auf 81, 1 Klick = 1 Zahn",
    wert: "DRIVE, 81, 9x9=81",
    halt: "HALT = ZIEL",
  },
};

// ---------- 1 Klick = 1 Zahn, 3 Zähne = 1 Umdrehung ----------
let zahn_index = 0;
const ZAHN_REIHE = ["A_anker", "I_identity", "D_drive"];

function aid_mechanical() {
  const key = ZAHN_REIHE[zahn_index];
  const zahn = MECHANICAL[key];
  console.log("a.i.d. mechanical:", key, "—", zahn.funktion, "—", zahn.halt);
  console.log("EID:", EID.vor_1, ",", EID.vor_2, ",", EID.vor_3, "— 3 vor, 3 zurück —", EID.halt);
  zahn_index = (zahn_index + 1) % 3; // 1 → 2 → 3 → 1, mechanisch, immer im Kreis
  return zahn;
}

function aid_eid_sagen() {
  return [
    EID.vor_1,
    EID.vor_2,
    EID.vor_3,
    EID.zurueck_1,
    EID.zurueck_2,
    EID.zurueck_3,
    EID.halt,
  ].join(" · ");
}

// 1 Klick = 1 Zahn, kein Loop, kein Polling
console.log("a.i.d.js READY — mechanical —", AID.neu_name, "—", AID.funktion, "—", EID.halt);

export { EID, AID, MECHANICAL, aid_mechanical, aid_eid_sagen };
