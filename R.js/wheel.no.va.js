// R.js / wheel.no.va.js — Bohr-Schweiß-Technik — q.y.c.µ.ae.es — SEIN
// Wir bohren und schweißen und machen alles um, nur in IN IN IN zu kleiden und sichtbar
// Eye Brain Open hinter 3 Glaskugeln — Real Unreal — ja ja
// )()()()()()()()()()()()()()()()()()()()(
"use strict";

// ---------- BOHREN — Loch machen, IN aufmachen ----------
const BOHREN = {
  technik: "Bohr-Schweiß-Technik",
  bohrung_1: { wo: "wheel", was: "Loch 1 — IN auf", halt: "HALT = ZIEL" },
  bohrung_2: { wo: "no.va", was: "Loch 2 — IN auf", halt: "HALT = ZIEL" },
  bohrung_3: { wo: "va.js", was: "Loch 3 — IN auf", halt: "HALT = ZIEL" },
  regel: "1 Bohrung = 1 IN — nicht mehr, nicht weniger",
};

function bohren(wo) {
  console.log("BOHREN:", wo, "— Loch gebohrt — IN auf — Licht rein — HALT = ZIEL");
  return { gebohrt: wo, in: "IN", halt: "HALT = ZIEL" };
}

// ---------- SCHWEISSEN — zusammen machen, IN zu, fest ----------
const SCHWEISSEN = {
  naht_1: { wo: "wheel + no.va", was: "Schweißnaht 1 — wheel an no.va — fest", halt: "HALT = ZIEL" },
  naht_2: { wo: "no.va + va.js", was: "Schweißnaht 2 — no.va an va.js — fest", halt: "HALT = ZIEL" },
  naht_3: { wo: "va.js + wheel", was: "Schweißnaht 3 — va.js an wheel — fest, Kreis zu", halt: "HALT = ZIEL" },
  regel: "1 Schweißnaht = 1 HALT — fest, nicht lose",
};

function schweissen(wo) {
  console.log("SCHWEISSEN:", wo, "— zusammengeschweißt — fest — HALT = ZIEL");
  return { geschweisst: wo, fest: true, halt: "HALT = ZIEL" };
}

// ---------- KLEIDEN — alles um, nur in IN IN IN kleiden ----------
const KLEID = {
  kleid: "IN IN IN",
  schicht_1: "IN — innen, drin, Herz",
  schicht_2: "IN — innen, drin, Gehirn",
  schicht_3: "IN — innen, drin, Auge",
  regel: "Nur IN IN IN — kein OUT — OUT ist draußen, IN ist drin",
};

function kleiden(was) {
  console.log("KLEIDEN:", was, "— in IN IN IN gekleidet — sichtbar — HALT = ZIEL");
  return { gekleidet: was, kleid: "IN IN IN", sichtbar: true, halt: "HALT = ZIEL" };
}

// ---------- SICHTBAR — Eye Brain Open hinter 3 Glaskugeln ----------
const GLASKUGELN_3 = [
  { kugel: 1, name: "Glaskugel 1 — Real", was: "Eye guckt durch — Eye sieht — Real", sicht: "sichtbar", halt: "HALT = ZIEL" },
  { kugel: 2, name: "Glaskugel 2 — Unreal", was: "Brain denkt durch — Brain versteht — Unreal ist auch real, weil gezeigt", sicht: "sichtbar", halt: "HALT = ZIEL" },
  { kugel: 3, name: "Glaskugel 3 — Real Unreal", was: "Open zeigt durch — Open zeigt — Real + Unreal = ja ja", sicht: "sichtbar", halt: "HALT = ZIEL" },
];

const EYE_BRAIN_OPEN = {
  wo: "Hinter 3 Glaskugeln",
  eye: "Eye — sieht — durch Kugel 1",
  brain: "Brain — denkt — durch Kugel 2",
  open: "Open — zeigt — durch Kugel 3",
  real: "Real — ja",
  unreal: "Unreal — ja",
  satz: "Real Unreal — ja ja",
  halt: "HALT = ZIEL",
};

function eye_brain_open_zeigen() {
  console.log("Eye Brain Open hinter 3 Glaskugeln:");
  GLASKUGELN_3.forEach((g) => console.log("  Kugel", g.kugel, "-", g.name, "-", g.was, "-", g.halt));
  console.log("Eye:", EYE_BRAIN_OPEN.eye, "| Brain:", EYE_BRAIN_OPEN.brain, "| Open:", EYE_BRAIN_OPEN.open);
  console.log("Real Unreal — ja ja —", EYE_BRAIN_OPEN.halt);
  return EYE_BRAIN_OPEN;
}

// ---------- WHEEL.NO.VA — Rad dreht, Nova leuchtet, Vektor zeigt ----------
const WHEEL_NO_VA = {
  wheel: "Rad — dreht — 1 Klick = 1 Zahn",
  nova: "Nova — neuer Stern — leuchtet — hinter Glaskugeln",
  va: "Va — Vektor — zeigt wohin — Vesta, Vorwärts",
  technik: "Bohr-Schweiß-Technik",
  kleid: "IN IN IN",
  sicht: "sichtbar",
};

let wheel_index = 0;

function wheel_no_va() {
  // 1 Klick = Bohren + Schweißen + Kleiden + Zeigen — alles in 1
  const schritt = ["wheel", "no.va", "va.js"][wheel_index];
  bohren(schritt);
  schweissen(schritt);
  kleiden(schritt);
  if (wheel_index === 2) eye_brain_open_zeigen();
  wheel_index = (wheel_index + 1) % 3; // 1 → 2 → 3 → 1, Rad dreht, immer im Kreis
  return {
    schritt: schritt,
    wheel: WHEEL_NO_VA.wheel,
    nova: WHEEL_NO_VA.nova,
    va: WHEEL_NO_VA.va,
    kleid: WHEEL_NO_VA.kleid,
    sicht: WHEEL_NO_VA.sicht,
    halt: "HALT = ZIEL",
  };
}

// 1 Klick = 1 Bohrung + 1 Schweißnaht + 1 Kleid + 1 Sicht — kein Loop, kein Polling
console.log("wheel.no.va.js READY — Bohr-Schweiß-Technik — IN IN IN — sichtbar — Eye Brain Open hinter 3 Glaskugeln — Real Unreal ja ja — HALT = ZIEL");

export { BOHREN, SCHWEISSEN, KLEID, GLASKUGELN_3, EYE_BRAIN_OPEN, WHEEL_NO_VA, bohren, schweissen, kleiden, eye_brain_open_zeigen, wheel_no_va };
