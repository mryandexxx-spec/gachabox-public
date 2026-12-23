// Distances are percentages of a bun width. Only the visible end of a tall
// stack is needed for contacts, drawing and resuming a game.
const fillings = ['patty', 'cheese', 'tomato', 'lettuce', 'patty', 'onion', 'cheese', 'pickle'];
const windowSize = 32;
export const total = level => level + 2;
export const ingredient = (level, index) =>
  index === total(level) - 1 ? 'crown' : fillings[index % fillings.length];

export function newBurger(level = 1, score = 0) {
  return {level, score, points: 0, count: 0, offsets: []};
}

export function nextBurger(game) {
  return game.count === total(game.level) ? newBurger(game.level + 1, game.score) : game;
}

export function land(game, x) {
  if (game.count === total(game.level)) return game;
  const previous = game.offsets.at(-1) ?? 0;
  // A small fixed bullseye makes perfect landings possible with touch input.
  const offset = Math.abs(x) <= 3 ? 0 : Math.round(x);
  const gap = Math.abs(offset - previous);
  if (Math.abs(offset) > 66 || gap > 70) return game;
  const gain = Math.max(1, 100 - Math.round(Math.abs(offset) + gap * 0.45));
  return {
    level: game.level, score: game.score + gain, points: game.points + gain,
    count: game.count + 1, offsets: [...game.offsets, offset].slice(-windowSize)
  };
}

export function resumeBurger(json) {
  try {
    const data = JSON.parse(json);
    const {level, score, count, points, offsets} = data;
    if ([level, score, count, points].every(n => Number.isSafeInteger(n) && n >= 0)
      && level > 0 && count <= total(level) && points <= count * 100 && points <= score
      && Array.isArray(offsets) && offsets.length === Math.min(count, windowSize)
      && offsets.every(x => Number.isInteger(x) && Math.abs(x) <= 66)) return data;
  } catch { /* Optional local score. Never read or edit the wallet here. */ }
  return newBurger();
}
