// Shows the reply from DebugPrompt.txt: likely cause, how it happens, how to find it, the fix, and a tip.
export default function DebugResult({ diagnosis }) {
  const fix = diagnosis.the_fix ?? {};

  return (
    <section className="result">
      <div className="card">
        <h2>Most likely cause</h2>
        <p className="lead">{diagnosis.likely_cause}</p>

        <h3>How it happens</h3>
        <p>{diagnosis.how_it_happens}</p>
      </div>

      <FindItSteps steps={diagnosis.find_it} />

      <div className="card">
        <h2>The fix</h2>
        <p>{fix.explain}</p>

        <h3>Where to look</h3>
        <p>{fix.hint}</p>

        <div className="your-turn">
          <h3>Your turn</h3>
          <p>{fix.your_turn}</p>
        </div>
      </div>

      {diagnosis.prevent && (
        <div className="card">
          <h3>Next time</h3>
          <p>{diagnosis.prevent}</p>
        </div>
      )}
    </section>
  );
}

// Numbered, because these are steps to do in order.
function FindItSteps({ steps }) {
  if (!Array.isArray(steps) || steps.length === 0) {
    return null;
  }

  return (
    <div className="card">
      <h2>Find it yourself</h2>
      <ol>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}
