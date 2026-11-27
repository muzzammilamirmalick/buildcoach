import ProgressBar from "./ProgressBar.jsx";
import StepCard from "./StepCard.jsx";

export default function PlanView({ plan, stepIndex, codeShown, onShowCode, onNextStep, onStartOver }) {
  const totalSteps = plan.steps.length;
  const isFinished = stepIndex >= totalSteps;

  return (
    <>
      <ProgressBar completedSteps={stepIndex} totalSteps={totalSteps} />

      <main className="page">
        <h1>{plan.projectTitle}</h1>
        <p className="lead">{plan.overview}</p>

        {isFinished ? (
          <section className="step-card">
            <h2>You built it</h2>
            <p>You worked through every step yourself. Try adding a feature of your own next.</p>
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
