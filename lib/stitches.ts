// Cross-stitch patterns. Each function maps a cell to a thread index:
// 0 = bare cloth, 1 = crimson, 2 = ochre, 3 = wine, 4 = ink.
export type StitchFn = (x: number, y: number, cols: number, rows: number) => number;

const inStar = (a: number, b: number, sq: number, di: number) => Math.max(a, b) <= sq || a + b <= di;

// The hero medallion: an eight-point star inside a diamond, framed. Odd size, 45 works best.
export const medallion: StitchFn = (x, y, n) => {
  const c = (n - 1) / 2;
  const ax = Math.abs(x - c), ay = Math.abs(y - c);
  const d1 = ax + ay, d2 = Math.max(ax, ay), mn = Math.min(ax, ay), d3 = Math.abs(ax - ay);

  // centre + eight-point star
  if (d1 <= 1) return 2;
  if (d1 <= 3) return 3;
  if (inStar(ax, ay, 6, 9)) {
    const edge = !(inStar(ax + 1, ay, 6, 9) && inStar(ax, ay + 1, 6, 9));
    if (edge) return 3;
    if (d1 === 6 || (d2 === 5 && mn >= 4)) return 2;
    return 1;
  }
  // eight satellites: on the axes and on the diagonals
  const sat = Math.min(Math.abs(ax - 16) + ay, ax + Math.abs(ay - 16));
  if (sat === 0) return 2;
  if (sat <= 2) return 3;
  const diag = Math.abs(ax - 11) + Math.abs(ay - 11);
  if (diag === 0) return 2;
  if (diag <= 2) return 1;
  // diamond ring around the star
  if (d1 === 12) return 1;
  if (d1 === 14 && d3 % 2 === 0 && d2 < 13) return 2;
  // outer frame
  if (d2 === c) return (ax + ay) % 2 === 0 ? 3 : 0;
  if (d2 === c - 1) return 0;
  if (d2 === c - 2) return 1;
  if (d2 === c - 4) return mn % 2 === 0 ? 2 : 0;
  // stepped corners
  if (d2 <= c - 5 && d1 >= 26) {
    if ((d1 - 26) % 4 === 0) return 3;
    if ((d1 - 26) % 4 === 2 && d3 <= 6) return 1;
  }
  return 0;
};

// Small eight-point star used as a section mark (9 × 9).
export const star: StitchFn = (x, y, n) => {
  const c = (n - 1) / 2;
  const ax = Math.abs(x - c), ay = Math.abs(y - c);
  if (ax + ay === 0) return 2;
  if (inStar(ax, ay, 2, 4)) return ax + ay <= 1 ? 2 : 1;
  return 0;
};

// Border band: a chain of diamonds between two dotted rows (7 rows tall).
export const bandDiamonds: StitchFn = (x, y, cols, rows) => {
  const mid = (rows - 1) / 2;
  if (y === 0 || y === rows - 1) return x % 2 === 0 ? 3 : 0;
  const px = ((x - Math.floor(cols / 2)) % 8 + 8) % 8;
  const d = Math.abs(px - 4) + Math.abs(y - mid);
  if (d === 0) return 2;
  if (d === 2) return 1;
  return 0;
};

// Border band: a double zigzag (5 rows tall).
export const bandZigzag: StitchFn = (x, y, cols) => {
  const t = ((x - Math.floor(cols / 2)) % 8 + 8) % 8;
  const z = t < 4 ? t : 8 - t; // 0..4
  if (y === z) return 1;
  if (y === z - 2 || y === z + 2) return 2;
  return 0;
};

// Unit chart: `filled` stitches out of cols × rows, reading left to right.
export const tally = (filled: number, ghost = true): StitchFn => (x, y, cols) => {
  const i = y * cols + x;
  if (i < Math.floor(filled)) return 1;
  if (i < filled) return 2; // the partial stitch
  return ghost ? 5 : 0;
};

// Three small stars in a row (for "3×"): 23 × 7.
export const threeStars: StitchFn = (x, y) => {
  const lx = x % 8;
  if (lx > 6) return 0;
  const ax = Math.abs(lx - 3), ay = Math.abs(y - 3);
  if (ax + ay === 0) return 2;
  if (inStar(ax, ay, 1, 3)) return 1;
  return 0;
};
