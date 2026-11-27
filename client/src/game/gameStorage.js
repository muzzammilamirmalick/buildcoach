import { readSaved, writeSaved } from "../storage/browserStorage.js";

const STORAGE_KEY = "buildcoach-game";

// What a brand new player starts with.
export const freshGameProgress = {
  points: 0,
  counts: {},
  earnedBadges: [],
  streakDays: 0,
  lastActiveDate: null,
};

// Mixing in the fresh values means older saves still work if we add new fields later.
export function loadGameProgress() {
  const saved = readSaved(STORAGE_KEY, {});
  return { ...freshGameProgress, ...saved };
}

export function saveGameProgress(progress) {
  writeSaved(STORAGE_KEY, progress);
}
