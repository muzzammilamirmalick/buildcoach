import ProgressBar from "./ProgressBar.jsx";
import StepCard from "./StepCard.jsx";

// Shows a progress bar and one step at a time.
// The page that uses it keeps track of which step we are on, so it can save it if it wants to.
export default function StepByStep({ steps, stepIndex, codeShown, onShowCode, onNextStep, finishedContent }) {
  const totalSteps = steps.length;
  const isFinished = stepIndex >= totalSteps;

  return (
    <>
      <ProgressBar completedSteps={stepIndex} totalSteps={totalSteps} />

      {isFinished ? (
        finishedContent
      ) : (
        <StepCard
          step={steps[stepIndex]}
          stepNumber={stepIndex + 1}
          isLastStep={stepIndex === totalSteps - 1}
          codeShown={codeShown}
          onShowCode={onShowCode}
          onNextStep={onNextStep}
        />
      )}
    </>
  );
}
