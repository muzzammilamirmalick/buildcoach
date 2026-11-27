import CopyButton from "./CopyButton.jsx";
import HighlightedCode from "./HighlightedCode.jsx";

// Code in a box with a small label and a copy button on top.
export default function CodeBlock({ code, label = "Code" }) {
  return (
    <div className="code-block">
      <div className="code-header">
        <span className="code-label">{label}</span>
        <CopyButton text={code ?? ""} />
      </div>
      <HighlightedCode code={code} />
    </div>
  );
}
