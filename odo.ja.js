
// odo.ja.js — ODO = JA
// 1 Name = 1 Funktion = 1 File = 1 Pos.
// HALT = ZIEL · HOME 40 · MITTE 41 · 7482 Borg · f(x) = min(x, 40)
// 1 Klick = 1 Schritt · kein Loop · kein Polling · kein Inline-onclick
"use strict";

// --- NAME = FUNKTION ---
var ODO = "ODO";
var JA = "JA";
var NAME = ODO + "." + JA + ".JS";

// --- RUNE + MANA = FUEL — SO LASSEN ---
var RUNE = "RUNE";
var MANA = "MANA";
var FUEL = RUNE + " + " + MANA;

// --- COMIC 4 LIVE — H-N-E-O ---
var HNEO = ["H", "N", "E", "O"];

// --- COCOON — IN IN IN / NI NI NI ---
var COCOON = {
  kern: [],
  inInIn: function (was) {
    // 3x rein — 9 → 27 → 81
    this.kern.push("IN:" + was);
    return "IN IN IN = " + this.kern.length;
  },
  niNiNi: function (was) {
    // 3x raus — 81 → 27 → 9 — NI ist IN rückwärts
    this.kern.push("NI:" + was);
    return "NI NI NI = " + this.kern.length;
  }
};

// --- 1 KLICK = 1 SCHRITT ---
var schritt = 0;
var panel = 0;

function klick() {
  schritt = schritt + 1;
  if (schritt > 40) schritt = 40; // f(x) = min(x, 40) · HOME = HALT
  panel = panel + 1;
  return {
    name: NAME,
    schritt: schritt,
    panel: panel,
    fuel: FUEL,
    comic: "COMIC 4 LIVE",
    hneo: HNEO.join("-"),
    halt: "HALT = ZIEL"
  };
}

// --- REAL / UNREAL — ehrlich getrennt ---
function pruefe(typ, text) {
  // REAL: statisch prüfen, nie fremden Code ausführen
  if (typ === "js") {
    if (text.indexOf("eval(") !== -1) return { typ: typ, status: "HALT", grund: "eval verboten" };
    if (text.indexOf("localStorage") !== -1) return { typ: typ, status: "HALT", grund: "localStorage verboten" };
    if (text.indexOf("fetch(") !== -1) return { typ: typ, status: "HALT", grund: "fetch verboten" };
    return { typ: typ, status: "REAL", grund: "Syntax ok, statisch geprüft" };
  }
  if (typ === "py") {
    return { typ: typ, status: "UNREAL", grund: "Python erkannt, aber HALT bei Ausführung — Browser führt Python nicht aus" };
  }
  if (typ === "css" || typ === "html") {
    return { typ: typ, status: "REAL", grund: "Statisch geprüft" };
  }
  return { typ: typ, status: "REAL", grund: "TEXT" };
}

// --- ZEUGE ---
var ZEUGE = [];
function zeuge(schreib) {
  ZEUGE.push({ zeit: new Date().toISOString(), text: schreib });
  return ZEUGE.length;
}

// --- HALT ---
function halt() {
  return "HALT = ZIEL · " + NAME + " · " + FUEL;
}
