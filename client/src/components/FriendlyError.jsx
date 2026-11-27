import { useState } from "react";
import { guideLines } from "../content/guideLines.js";
import { pickRandom } from "../utils/random.js";
import Guide from "./Guide.jsx";

// Errors still say exactly what went wrong, just with a calmer face on it.
export default function FriendlyError({ message }) {
  const [line] = useState(() => pickRandom(guideLines.error));

  return (
    <div className="friendly-error pop-in" role="alert">
      <Guide line={line} mood="oops" small />
      <p className="error">{message}</p>
    </div>
  );
}
