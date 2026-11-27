import { readSaved, removeSaved, writeSaved } from "./browserStorage.js";

// Saves the current "Build a project" plan and step, so a refresh does not lose them.
// The user's API key is never saved here.
const STORAGE_KEY = "buildcoach-progress";

export function loadProgress() {
  return readSaved(STORAGE_KEY, null);
}

export function saveProgress(progress) {
  writeSaved(STORAGE_KEY, progress);
}

export function clearProgress() {
  removeSaved(STORAGE_KEY);
}
