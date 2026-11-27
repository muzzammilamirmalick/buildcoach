import { findTool } from "../tools.js";

// The title and short intro at the top of every tool page.
export default function ToolIntro({ page }) {
  const tool = findTool(page);

  return (
    <header className="tool-intro">
      <h1>
        <span className="tool-emoji" aria-hidden="true">
          {tool.emoji}
        </span>{" "}
        {tool.name}
      </h1>
      <p className="lead">{tool.blurb}</p>
      <p className="why-line">
        Why not just ask an AI chat? This explains things in plain, beginner friendly words and helps you understand
        and build it yourself, instead of doing it for you.
      </p>
    </header>
  );
}
