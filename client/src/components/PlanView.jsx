import SimpleList from "./SimpleList.jsx";
import StepByStep from "./StepByStep.jsx";

// The "Build a project" plan once it has loaded.
export default function PlanView({ plan, stepIndex, codeShown, onShowCode, onNextStep, onStartOver }) {
  const finishedContent = (
    <section className="card">
      <h2>You built it</h2>
      <p>You worked through every step yourself.</p>
      <SimpleList heading="Ideas for what to add next" items={plan.next_ideas} />
    </section>
  );

  return (
    <>
      <h1>{plan.project}</h1>
      <p className="lead">{plan.summary}</p>

      {/* Only show what to install before the first step, so it does not get in the way later. */}
      {stepIndex === 0 && (
        <section className="card">
          <SimpleList heading="Before you start, make sure you have" items={plan.prerequisites} />
        </section>
      )}

      <StepByStep
        steps={plan.steps}
        stepIndex={stepIndex}
        codeShown={codeShown}
        onShowCode={onShowCode}
        onNextStep={onNextStep}
        finishedContent={finishedContent}
      />

      <button className="secondary spaced" onClick={onStartOver}>
        Start a new project
      </button>
    </>
  );
}
