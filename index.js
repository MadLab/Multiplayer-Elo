/** Expected score for the first player on the standard 400-point Elo scale. */
export function expectedScore(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new TypeError("Ratings must be finite numbers.");
  return 1 / (1 + 10 ** ((b - a) / 400));
}

/** Apply a whole field at once and return updated ratings in input order. */
export function rate(field, {k = 32} = {}) {
  if (!Array.isArray(field)) throw new TypeError("Field must be an array.");
  if (!Number.isFinite(k) || k < 0) throw new RangeError("K must be a finite nonnegative number.");
  for (const entrant of field) {
    if (!Number.isFinite(entrant?.rating)) throw new TypeError("Ratings must be finite numbers.");
    if (!Number.isSafeInteger(entrant.place) || entrant.place < 1) throw new RangeError("Places must be positive integers.");
  }
  if (field.length < 2) return field.map(entrant => entrant.rating);

  const changes = Array(field.length).fill(0);
  const weight = k / Math.sqrt(field.length - 1);
  for (const [index, a] of field.entries()) {
    for (let opponent = index + 1; opponent < field.length; opponent++) {
      const b = field[opponent];
      const actual = a.place === b.place ? 0.5 : Number(a.place < b.place);
      const change = weight * (actual - expectedScore(a.rating, b.rating));
      changes[index] += change;
      changes[opponent] -= change;
    }
  }
  return field.map(({rating}, index) => rating + changes[index]);
}
