import { readSaved, writeSaved } from "../storage/browserStorage.js";

// Little sound effects made in the browser, so there are no audio files to load.
// Sound is off until the user turns it on.
const STORAGE_KEY = "buildcoach-sound";

let soundOn = readSaved(STORAGE_KEY, false);
let audioContext = null;

// Each tune is a list of notes: [pitch in Hz, length in seconds].
const tunes = {
  step: [
    [523, 0.08],
    [784, 0.14],
  ],
  points: [[660, 0.08]],
  badge: [
    [523, 0.08],
    [659, 0.08],
    [784, 0.16],
  ],
  levelUp: [
    [523, 0.1],
    [659, 0.1],
    [784, 0.1],
    [1047, 0.24],
  ],
  ready: [
    [784, 0.08],
    [1047, 0.16],
  ],
  catch: [[880, 0.06]],
};

export function isSoundOn() {
  return soundOn;
}

export function setSoundOn(value) {
  soundOn = value;
  writeSaved(STORAGE_KEY, value);
}

export function playSound(name) {
  const notes = tunes[name];

  if (!soundOn || !notes) {
    return;
  }

  try {
    // Made once and reused. Browsers allow this because the user has already clicked something.
    if (audioContext === null) {
      audioContext = new AudioContext();
    }

    let startTime = audioContext.currentTime;
    for (const [pitch, length] of notes) {
      playNote(pitch, startTime, length);
      startTime += length;
    }
  } catch {
    // Some browsers block audio. A missing beep is not worth an error.
  }
}

function playNote(pitch, startTime, length) {
  const oscillator = audioContext.createOscillator();
  const volume = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = pitch;

  // Fade each note out, so it ends softly instead of with a click.
  volume.gain.setValueAtTime(0.15, startTime);
  volume.gain.exponentialRampToValueAtTime(0.001, startTime + length);

  oscillator.connect(volume);
  volume.connect(audioContext.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + length);
}
