import { useEffect, useState } from "react";
import { playSound } from "../sound/sounds.js";

// How long the bug stays in one place before it runs somewhere else.
const BUG_MOVE_MS = 1100;

// A spot inside the play area, as percentages, kept away from the edges so the bug never hides.
function randomSpot() {
  return { left: 5 + Math.random() * 80, top: 8 + Math.random() * 70 };
}

function cheerFor(score) {
  if (score >= 20) return "Twenty bugs. Nothing gets past you.";
  if (score >= 10) return "Ten bugs! You would make a great tester.";
  if (score >= 5) return "Five already. Nice reflexes.";
  return "";
}

// A quick click game: catch the bug before it moves.
export default function CatchTheBug() {
  const [spot, setSpot] = useState(randomSpot);
  const [score, setScore] = useState(0);

  // Restart the timer after every catch, so the bug gets a full turn at its new spot.
  useEffect(() => {
    const timer = setInterval(() => setSpot(randomSpot()), BUG_MOVE_MS);
    return () => clearInterval(timer);
  }, [score]);

  function handleCatch() {
    setScore(score + 1);
    setSpot(randomSpot());
    playSound("catch");
  }

  const cheer = cheerFor(score);

  return (
    <div className="mini-game">
      <div className="mini-game-header">
        <h3>Catch the bug</h3>
        <span className="mini-score">Caught: {score}</span>
      </div>
      <p className="hint">Click the bug before it scurries away.</p>

      <div className="bug-area">
        <button
          type="button"
          className="bug"
          style={{ left: `${spot.left}%`, top: `${spot.top}%` }}
          onClick={handleCatch}
          aria-label="Catch the bug"
        >
          🐛
        </button>
      </div>

      {cheer && <p className="mini-cheer">{cheer}</p>}
    </div>
  );
}
