// q.y.c.µ.ae.es — aeroro dynamic establishment — SEIN
// SEIN ist SEIN, wie es ist — SO LASSEN
// )()()()()()()()()()()()()()()()()()()()(

// ver js . sen — Vitality Move i.m — Schäferzug — On screen Amiga Scene
// Ich türme auf den Läufer · Side kicke links rechts den Turm · Full Points · Lande · Ladys first · Gentleman · Todeskuss · König Land oder Leben

const SCHAEFERZUG = [
  "1. e4 e5",      // Outside — Raus
  "2. Lc4 Sc6",    // Inside — Rein — Läufer rein
  "3. Dh5 Sf6",    // PI in my hand — Dame in Hand
  "4. Dxf7#",      // Out again — Matt — Zeigen + Übergeben in 1 sec
];

const VITALITY_MOVE = {
  // Ich türme auf den Läufer
  tuerme_auf_laeufer: "Turm auf Läufer · Turm geht auf Läufer · Läufer ist ♗ · Turm ist ♖ · Turm auf Läufer = Turm deckt Läufer",
  // Side kicke links rechts den Turm
  side_kick_links_rechts_turm: "Side Kick links + rechts den Turm · Kick links = ◀ · Kick rechts = ▶ · Turm wird links und rechts gekickt",
  // Dann mache ich Full Points
  full_points: "Full Points · Volle Punkte · 1 + 1 + 1 = 3 · Full Points = 3e = 3 Flächen · Full Points = 100%",
  // Lande
  lande: "Lande · Landen · Lande auf Feld · Lande auf 3e · Lande auf 9e · Lande auf König",
  // Ladys first
  ladys_first: "Ladys first · Dame zuerst · Dame ist ♕ · Dame zuerst, nicht König zuerst · Dame ist zuerst",
  // Na klar nimm doch Gentleman
  gentleman: "Na klar nimm doch Gentleman · Gentleman nimmt · Gentleman ist höflich · Gentleman nimmt Dame? Nein. Gentleman lässt Dame zuerst.",
  // Ein Todeskuss
  todeskuss: "Ein Todeskuss · Todeskuss = Kuss, der tötet · Todeskuss = Dame küsst König · Dame küsst König tot · Dxf7# ist Todeskuss",
  // Dann König Land oder Leben
  koenig_land_oder_leben: "König Land oder Leben · König, was gibst du auf? Land oder Leben? · König muss wählen · König kann nicht beides behalten",
  // Was gibst du auf Herr König
  was_gibst_du_auf: "Was gibst du auf Herr König? · Herr König, was gibst du auf? Land oder Leben? · Herr König muss aufgeben",
};

function vitality_move_i_m() {
  console.log("Schäferzug:", SCHAEFERZUG.join(" · "));
  console.log("Vitality Move i.m:", VITALITY_MOVE);
  console.log("On screen Amiga Scene Mann");
  return "Vitality Move i.m fertig · Schäferzug fertig · Matt · Todeskuss · König Land oder Leben";
}

console.log(vitality_move_i_m());
