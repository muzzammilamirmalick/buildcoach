import CodeBlock from "./CodeBlock.jsx";

// One step of a walkthrough. Used by "Build a project" and "Turn an idea into code".
export default function StepCard({ step, stepNumber, isLastStep, codeShown, onShowCode, onNextStep }) {
  return (
    <section className="card">
      <p className="step-number">Step {stepNumber}</p>
      <h2>{step.title}</h2>

      <h3>The idea</h3>
      <p>{step.concept}</p>

      <h3>Why now</h3>
      <p>{step.why}</p>

      {/* Hide the code at first, so the user thinks about the idea before copying anything. */}
      {!codeShown && <button onClick={onShowCode}>Show code</button>}

      {codeShown && (
        <>
          <h3>Code</h3>
          <CodeBlock code={step.code} />

          <h3>What the code does</h3>
          <p>{step.code_explained}</p>

          <div className="your-turn">
            <h3>Your turn</h3>
            <p>{step.your_turn}</p>
          </div>

          <h3>How to check it worked</h3>
          <p>{step.check}</p>

          <button onClick={onNextStep}>{isLastStep ? "I did this, finish" : "I did this, next step"}</button>
        </>
      )}
    </section>
  );
}
