import { useState } from "react";
import { guideLines } from "../content/guideLines.js";
import { pickRandom } from "../utils/random.js";
import Guide from "./Guide.jsx";

// Shown in the waiting room once the answer has arrived.
// The button gets focus straight away, so pressing Enter is enough to see the result.
export default function ReadyBanner({ onReveal }) {
  const [line] = useState(() => pickRandom(guideLines.ready));

  return (
    <div className="ready-banner pop-in">
      <Guide line={line} small />
      <button type="button" className="big-button" onClick={onReveal} autoFocus>
        Your result is ready. Show me!
      </button>
    </div>
  );
}
