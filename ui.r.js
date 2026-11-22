const REIHEN = [
  ["X³", "X²", "X", "1"], // X³ → X² → X → 1
  ["1", "X", "X²", "X³"], // 1 → X → X² → X³
  ["X²", "1", "X³", "X"], // X² → 1 → X³ → X
];
console.log("720° =", GRAD, "· Z =", Z);
console.log("Fixpunkt =", fixpunkt(X)); // 0,777
console.log("Mittelwert (1+X+X²+X³)/4 =", mittelwert(X)); // 0,712322 — arithmetisch, nicht Fixpunkt
console.log("REIHEN:", REIHEN);

Weniger anzeigen
