// Saves the current plan and step in the browser so a refresh does not lose them.
// The user's API key is never saved here.

const STORAGE_KEY = "buildcoach-progress";

export function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    // Storage can be blocked or hold broken data. Starting fresh is fine.
    return null;
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // If saving fails the app still works, it just will not survive a refresh.
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to do.
  }
}
