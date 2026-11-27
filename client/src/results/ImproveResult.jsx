import CodeBlock from "../components/CodeBlock.jsx";
import SimpleList from "../components/SimpleList.jsx";

// Shows the reply from ImprovePrompt.txt: score, overall line, suggestions, and what to keep.
export default function ImproveResult({ review }) {
  return (
    <section className="result">
      <div className="card score-card">
        <p className="score">
          {review.score}
          <span className="score-out-of">/10</span>
        </p>
        <div>
          <p>
            <strong>{review.score_reason}</strong>
          </p>
          <p className="hint">The score is a guide to help you, not a hard rule.</p>
        </div>
      </div>

      <p className="lead">{review.overall}</p>

      {review.suggestions.length > 0 && <h2>Suggestions</h2>}
      {review.suggestions.map((suggestion, index) => (
        <Suggestion key={index} suggestion={suggestion} />
      ))}

      <section className="card">
        <SimpleList heading="Keep doing this" items={review.keep} />
      </section>
    </section>
  );
}

function Suggestion({ suggestion }) {
  return (
    <div className="card">
      <h3>{suggestion.issue}</h3>
      <p>{suggestion.why}</p>

      <div className="before-after">
        <div>
          <p className="label">Before</p>
          <CodeBlock code={suggestion.before} />
        </div>
        <div>
          <p className="label">After</p>
          <CodeBlock code={suggestion.after} />
        </div>
      </div>

      <p>{suggestion.plain}</p>
    </div>
  );
}
