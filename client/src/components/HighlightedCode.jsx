import { splitIntoTokens } from "../utils/syntaxColors.js";

// Code with basic colors. Each piece is its own span, so the CSS can color it by type.
export default function HighlightedCode({ code }) {
  const tokens = splitIntoTokens(code ?? "");

  return (
    <pre className="code">
      <code>
        {tokens.map((token, index) => (
          <span key={index} className={`token-${token.type}`}>
            {token.text}
          </span>
        ))}
      </code>
    </pre>
  );
}
