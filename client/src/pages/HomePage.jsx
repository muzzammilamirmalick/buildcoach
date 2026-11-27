import { tools } from "../tools.js";

export default function HomePage() {
  return (
    <main className="page">
      <h1>buildcoach</h1>
      <p className="lead">Learn to code by building and understanding things yourself.</p>

      <p>
        You can ask any AI chat to write code for you, and it will. The trouble is you end up with code you cannot
        explain, and you have not learned much from it.
      </p>
      <p>
        buildcoach works differently. It explains things in plain, beginner friendly words, one small piece at a time,
        and it leaves the building to you. You type the code, you fix the bug, you make the change. That is how it
        sticks.
      </p>

      <h2>Pick a tool</h2>
      <div className="tool-grid">
        {tools.map((tool) => (
          <a key={tool.page} className="tool-card" href={`#/${tool.page}`}>
            <strong>{tool.name}</strong>
            <span>{tool.blurb}</span>
          </a>
        ))}
      </div>
    </main>
  );
}
