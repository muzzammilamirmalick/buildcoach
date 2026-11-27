export function pickRandomIndex(list) {
  return Math.floor(Math.random() * list.length);
}

export function pickRandom(list) {
  return list[pickRandomIndex(list)];
}
