import { useEffect, useRef, useState } from "react";
import { funFacts } from "../content/funFacts.js";
import { suggestions } from "../content/suggestions.js";
import useRotatingItem from "../hooks/useRotatingItem.js";
import { pickMiniGame } from "../minigames/pickMiniGame.js";
import { playSound } from "../sound/sounds.js";
import { scrollToElement } from "../utils/motion.js";
import ReadyBanner from "./ReadyBanner.jsx";

const FACT_EVERY_MS = 8000;
const SUGGESTION_EVERY_MS = 11000;

// Something to read and play while a tool is working, since plans can take a while.
// It stays on screen once the answer is ready, so nobody gets cut off mid game.
export default function WaitingRoom({ loadingText, isReady, onReveal }) {
  const fact = useRotatingItem(funFacts, FACT_EVERY_MS);
  const suggestion = useRotatingItem(suggestions, SUGGESTION_EVERY_MS);

  // Picked once, so the game does not swap halfway through.
  const [MiniGame] = useState(pickMiniGame);
  const roomRef = useRef(null);

  useEffect(() => {
    scrollToElement(roomRef.current);
  }, []);

  useEffect(() => {
    if (isReady) {
      playSound("ready");
    }
  }, [isReady]);

  return (
    <section ref={roomRef} className="waiting-room page-enter" aria-live="polite">
      {isReady ? (
        <ReadyBanner onReveal={onReveal} />
      ) : (
        <div className="loading">
          <span className="spinner" aria-hidden="true" />
          <div>
            <p className="loading-text">{loadingText}</p>
            <p className="hint">This can take up to a minute. Here is something to do while you wait.</p>
          </div>
        </div>
      )}

      <div className="waiting-grid">
        <div className="card soft-card">
          <p className="label">Did you know?</p>
          <p key={fact} className="fade-in">
            {fact}
          </p>
        </div>
        <div className="card soft-card">
          <p className="label">Something to try</p>
          <p key={suggestion} className="fade-in">
            {suggestion}
          </p>
        </div>
      </div>

      <div className="card">
        <MiniGame />
      </div>
    </section>
  );
}
