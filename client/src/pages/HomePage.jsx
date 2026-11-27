import { useState } from "react";
import Guide from "../components/Guide.jsx";
import { guideLines } from "../content/guideLines.js";
import { landingTips } from "../content/landingTips.js";
import { readSaved, writeSaved } from "../storage/browserStorage.js";
import { tools } from "../tools.js";
import { pickRandom } from "../utils/random.js";

const TIP_KEY = "buildcoach-tip";

// Moves on to the next tip each visit, so you do not see the same one twice in a row.
function pickTipForThisVisit() {
  const lastIndex = readSaved(TIP_KEY, -1);
  const nextIndex = (lastIndex + 1) % landingTips.length;
  writeSaved(TIP_KEY, nextIndex);
  return landingTips[nextIndex];
}

export default function HomePage() {
  const [tip] = useState(pickTipForThisVisit);
  const [welcome] = useState(() => pickRandom(guideLines.welcome));

  return (
    <main className="page">
      <section className="hero">
        <Guide line={welcome} />
        <h1>Learn to code by building it yourself.</h1>
        <p className="lead">
          You can ask any AI chat to write code for you, and it will. The trouble is you end up with code you cannot
          explain, and you have not learned much from it.
        </p>
        <p>
          buildcoach works differently. It explains things in plain, beginner friendly words, one small piece at a
          time, and it leaves the building to you. You type the code, you fix the bug, you make the change. That is
          how it sticks.
        </p>
      </section>

      <p className="tip-of-the-day">
        <span aria-hidden="true">💡</span> <strong>Tip:</strong> {tip}
      </p>

      <h2>Pick a tool</h2>
      <div className="tool-grid">
        {tools.map((tool) => (
          <a key={tool.page} className="tool-card" href={`#/${tool.page}`}>
            <span className="tool-card-emoji" aria-hidden="true">
              {tool.emoji}
            </span>
            <strong>{tool.name}</strong>
            <span className="tool-card-blurb">{tool.blurb}</span>
          </a>
        ))}
      </div>

      <p className="home-footer">
        Every step you finish earns points. <a href="#/achievements">See your badges and level</a>.
      </p>
    </main>
  );
}
