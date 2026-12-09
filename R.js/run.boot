// R.js / run.boot — RUN + BOOT — q.y.c.µ.ae.es — SEIN
// Name = Funktion, Funktion = Name
// run.boot = Laufen anmachen — 1 Name = 1 Funktion = 1 File = 1 Pos
// )()()()()()()()()()()()()()()()()()()()(
"use strict";

// ---------- NAME = FUNKTION ----------
const RUN_BOOT = {
  name: "run.boot",
  funktion: "run_boot()",
  was: "RUN + BOOT — Laufen anmachen",
  boot_von: "os.rom — BOOT von os.rom — anmachen",
  lauf_von: "HH.lauf — LAUF läuft — 243 → 9",
  halt: "HALT = ZIEL",
};

// ---------- BOOT — 1 Klick = 1 BOOT ----------
let gebootet = false;
let lauf_schritte = 0;

function run_boot() {
  if (!gebootet) {
    gebootet = true;
    lauf_schritte = 0;
    console.log("run.boot: BOOT an — BOOT von os.rom — 1 Klick = 1 BOOT — HALT = ZIEL");
    return { name: "run.boot", funktion: "run_boot()", zustand: "GEBOOTET", schritt: 0, halt: "HALT = ZIEL" };
  }
  // Schon gebootet → laufen, 1 Klick = 1 Schritt
  lauf_schritte += 1;
  console.log("run.boot: LAUF — Schritt", lauf_schritte, "— HH.lauf — 243 → 9 — HALT = ZIEL");
  return { name: "run.boot", funktion: "run_boot()", zustand: "LÄUFT", schritt: lauf_schritte, halt: "HALT = ZIEL" };
}

// ---------- RESET — BOOT aus, LAUF stop, wieder von vorne ----------
function run_boot_reset() {
  gebootet = false;
  lauf_schritte = 0;
  console.log("run.boot: RESET — BOOT aus — LAUF stop — wieder von vorne — HALT = ZIEL");
  return { name: "run.boot", funktion: "run_boot()", zustand: "AUS", schritt: 0, halt: "HALT = ZIEL" };
}

// 1 Klick = 1 BOOT oder 1 Schritt — kein Loop, kein Polling
console.log("run.boot READY — Name = Funktion — run.boot = run_boot() — HALT = ZIEL");

export { RUN_BOOT, run_boot, run_boot_reset };
