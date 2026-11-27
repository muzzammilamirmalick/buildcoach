import { useState } from "react";

const stackOptions = [
  "HTML, CSS and JavaScript",
  "React (JavaScript)",
  "Node.js with Express",
  "Python",
  "Python with Flask",
  "C# with ASP.NET Core",
  "Java with Spring Boot",
];

// The values must match the levels the backend accepts.
const levelOptions = [
  { value: "beginner", label: "Beginner" },
  { value: "some experience", label: "Some experience" },
  { value: "confident", label: "Confident" },
];

export default function IdeaForm({ onSubmit, isLoading }) {
  const [idea, setIdea] = useState("");
  const [stack, setStack] = useState(stackOptions[0]);
  const [level, setLevel] = useState(levelOptions[0].value);
  const [userApiKey, setUserApiKey] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({ idea, stack, level, userApiKey });
  }

  return (
    <form className="idea-form" onSubmit={handleSubmit}>
      <label htmlFor="idea">What do you want to build?</label>
      <textarea
        id="idea"
        rows={4}
        value={idea}
        onChange={(event) => setIdea(event.target.value)}
        placeholder="For example: a to-do list where I can tick off tasks"
        required
      />

      <label htmlFor="stack">Stack</label>
      <select id="stack" value={stack} onChange={(event) => setStack(event.target.value)}>
        {stackOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <label htmlFor="level">Skill level</label>
      <select id="level" value={level} onChange={(event) => setLevel(event.target.value)}>
        {levelOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <label htmlFor="api-key">Use my own API key (optional)</label>
      <input
        id="api-key"
        type="password"
        autoComplete="off"
        value={userApiKey}
        onChange={(event) => setUserApiKey(event.target.value)}
        placeholder="sk-ant-..."
      />
      <p className="hint">
        Without a key you get 5 free plans. Your key is only used for this request and is never saved.
      </p>

      <button type="submit" disabled={isLoading}>
        {isLoading ? "Making your plan..." : "Make my plan"}
      </button>
    </form>
  );
}
