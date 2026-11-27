// Small helpers around localStorage.
// Storage can be blocked (private windows) or hold broken data, so every call is wrapped in try/catch.
// If storage fails, the app still works. It just forgets things on refresh.

export function readSaved(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved === null ? fallback : JSON.parse(saved);
  } catch {
    return fallback;
  }
}

export function writeSaved(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Nothing else to do. See the note at the top.
  }
}

export function removeSaved(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Nothing else to do.
  }
}
