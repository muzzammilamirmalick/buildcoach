import { useState } from "react";
import { guideLines } from "../content/guideLines.js";
import { useGame } from "../game/GameContext.jsx";
import { pickRandom } from "../utils/random.js";
import Confetti from "./Confetti.jsx";
import Guide from "./Guide.jsx";
import ProgressBar from "./ProgressBar.jsx";
import StepCard from "./StepCard.jsx";

// Shows a progress bar and one step at a time, and cheers when you finish one.
// The page that uses it keeps track of which step we are on, so it can save it if it wants to.
// finishAction is the game action to count when the last step is done, like "planDone".
export default function StepByStep({ steps, stepIndex, codeShown, onShowCode, onNextStep, finishAction, finishedContent }) {
  const { recordAction } = useGame();
  const [cheerLine, setCheerLine] = useState("");

  // Only true when the user finishes during this visit, so a refresh does not throw confetti again.
  const [justFinished, setJustFinished] = useState(false);

  const totalSteps = steps.length;
  const isFinished = stepIndex >= totalSteps;

  function handleStepDone() {
    recordAction("stepDone");

    if (stepIndex === totalSteps - 1) {
      recordAction(finishAction);
      setJustFinished(true);
    } else {
      setCheerLine(pickRandom(guideLines.stepDone));
    }

    onNextStep();
  }

  return (
    <>
      <ProgressBar completedSteps={stepIndex} totalSteps={totalSteps} />

      {isFinished && (
        <>
          {justFinished && <Confetti />}
          {finishedContent}
        </>
      )}

      {!isFinished && (
        <>
          {/* The key makes the cheer pop in again for every new step. */}
          {cheerLine && (
            <div key={stepIndex} className="step-cheer pop-in">
              <Guide line={cheerLine} small />
            </div>
          )}

          <StepCard
            key={stepIndex}
            step={steps[stepIndex]}
            stepNumber={stepIndex + 1}
            isLastStep={stepIndex === totalSteps - 1}
            codeShown={codeShown}
            onShowCode={onShowCode}
            onStepDone={handleStepDone}
          />
        </>
      )}
    </>
  );
}
