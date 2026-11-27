import ProgressBar from "./ProgressBar.jsx";
import SimpleList from "./SimpleList.jsx";
import StepCard from "./StepCard.jsx";

export default function PlanView({ plan, stepIndex, codeShown, onShowCode, onNextStep, onStartOver }) {
  const totalSteps = plan.steps.length;
  const isFinished = stepIndex >= totalSteps;

  return (
    <>
      <ProgressBar completedSteps={stepIndex} totalSteps={totalSteps} />

      <main className="page">
        <h1>{plan.project}</h1>
        <p className="lead">{plan.summary}</p>

        {/* Only show what to install before the first step, so it does not get in the way later. */}
        {stepIndex === 0 && (
          <section className="step-card">
            <SimpleList heading="Before you start, make sure you have" items={plan.prerequisites} />
          </section>
        )}

        {isFinished ? (
          <section className="step-card">
            <h2>You built it</h2>
            <p>You worked through every step yourself.</p>
            <SimpleList heading="Ideas for what to add next" items={plan.next_ideas} />
          </section>
        ) : (
          <StepCard
            step={plan.steps[stepIndex]}
            stepNumber={stepIndex + 1}
            isLastStep={stepIndex === totalSteps - 1}
            codeShown={codeShown}
            onShowCode={onShowCode}
            onNextStep={onNextStep}
          />
        )}

        <button className="secondary" onClick={onStartOver}>
          Start a new project
        </button>
      </main>
    </>
  );
}
