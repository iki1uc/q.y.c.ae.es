function aid_mechanical() { // )
  const key = ZAHN_REIHE[zahn_index];
  const zahn = MECHANICAL[key];
  zahn_index = (zahn_index + 1) % 3; // 1 → 2 → 3 → 1
  return zahn;
} // (
