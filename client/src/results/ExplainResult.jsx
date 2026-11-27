import CodeBlock from "../components/CodeBlock.jsx";

// Shows the reply from ExplainPrompt.txt: summary, then each block, then the beginner note.
export default function ExplainResult({ explanation }) {
  return (
    <section className="result">
      <h2>What this code does</h2>
      <p className="lead">{explanation.summary}</p>

      {explanation.blocks.map((block, index) => (
        <div key={index} className="card">
          <p className="step-number">Part {index + 1}</p>
          <CodeBlock code={block.code} />
          <p>{block.plain}</p>
          <TermList terms={block.terms} />
        </div>
      ))}

      {explanation.beginner_note && (
        <div className="your-turn">
          <h3>Good to know</h3>
          <p>{explanation.beginner_note}</p>
        </div>
      )}
    </section>
  );
}

// Technical words used in a block, each with a one line meaning.
function TermList({ terms }) {
  if (!Array.isArray(terms) || terms.length === 0) {
    return null;
  }

  return (
    <>
      <h3>Words to know</h3>
      <ul>
        {terms.map((term) => (
          <li key={term.word}>
            <strong>{term.word}</strong>: {term.meaning}
          </li>
        ))}
      </ul>
    </>
  );
}
