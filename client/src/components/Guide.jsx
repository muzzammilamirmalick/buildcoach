import { guideName } from "../content/guideLines.js";
import PipFace from "./PipFace.jsx";

// Pip with a speech bubble.
export default function Guide({ line, mood = "happy", small = false }) {
  return (
    <div className={small ? "guide guide-small" : "guide"}>
      <PipFace mood={mood} />
      <p className="speech">
        <span className="sr-only">{guideName} says: </span>
        {line}
      </p>
    </div>
  );
}
