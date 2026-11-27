import { useEffect, useRef, useState } from "react";
import { scrollToElement } from "../utils/motion.js";
import FriendlyError from "./FriendlyError.jsx";
import Guide from "./Guide.jsx";
import WaitingRoom from "./WaitingRoom.jsx";

// The space under every tool's form. It shows one of four things:
// a friendly hint before you start, the waiting room, an error, or the result.
export default function ResultArea({ isLoading, errorMessage, hasResult, loadingText, emptyHint, onReveal, children }) {
  const [isRevealed, setIsRevealed] = useState(false);
  const resultRef = useRef(null);

  // A new request hides the old result until the new one is ready.
  useEffect(() => {
    if (isLoading) {
      setIsRevealed(false);
    }
  }, [isLoading]);

  useEffect(() => {
    if (isRevealed) {
      scrollToElement(resultRef.current);
    }
  }, [isRevealed]);

  function handleReveal() {
    setIsRevealed(true);

    if (onReveal) {
      onReveal();
    }
  }

  // The waiting room stays up after the answer arrives, until the user chooses to see it.
  const showWaitingRoom = isLoading || (hasResult && !isRevealed);

  if (showWaitingRoom) {
    return <WaitingRoom loadingText={loadingText} isReady={!isLoading} onReveal={handleReveal} />;
  }

  if (errorMessage) {
    return <FriendlyError message={errorMessage} />;
  }

  if (hasResult) {
    return (
      <div ref={resultRef} className="page-enter">
        {children}
      </div>
    );
  }

  return (
    <div className="empty-state">
      <Guide line={emptyHint} />
    </div>
  );
}
