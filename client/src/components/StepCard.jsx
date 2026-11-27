export default function StepCard({ step, stepNumber, isLastStep, codeShown, onShowCode, onNextStep }) {
  return (
    <section className="step-card">
      <p className="step-number">Step {stepNumber}</p>
      <h2>{step.title}</h2>

      <h3>The idea</h3>
      <p>{step.concept}</p>

      <h3>Why it matters</h3>
      <p>{step.why}</p>

      {/* Hide the code at first, so the user thinks about the idea before copying anything. */}
      {!codeShown && <button onClick={onShowCode}>Show code</button>}

      {codeShown && (
        <>
          <h3>Code</h3>
          <pre className="code">
            <code>{step.code}</code>
          </pre>

          <h3>What the code does</h3>
          <p>{step.codeExplanation}</p>

          <button onClick={onNextStep}>{isLastStep ? "I did this, finish" : "I did this, next step"}</button>
        </>
      )}
    </section>
  );
}
