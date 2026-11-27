import { useState } from "react";
import Guide from "../components/Guide.jsx";
import StepByStep from "../components/StepByStep.jsx";
import { guideLines } from "../content/guideLines.js";
import { pickRandom } from "../utils/random.js";

// Shows the reply from TranslatePrompt.txt one step at a time, using the same steps as "Build a project".
export default function TranslateResult({ walkthrough }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [codeShown, setCodeShown] = useState(false);
  const [doneLine] = useState(() => pickRandom(guideLines.walkthroughDone));

  function handleNextStep() {
    setStepIndex(stepIndex + 1);
    setCodeShown(false);
  }

  const finishedContent = (
    <section className="card celebrate-card pop-in">
      <Guide line={doneLine} />
      <h2>You wrote it 🎉</h2>
      {walkthrough.note && <p>{walkthrough.note}</p>}
    </section>
  );

  return (
    <section className="result">
      <h2>How to build it</h2>
      <p className="lead">{walkthrough.summary}</p>

      <StepByStep
        steps={walkthrough.steps}
        stepIndex={stepIndex}
        codeShown={codeShown}
        onShowCode={() => setCodeShown(true)}
        onNextStep={handleNextStep}
        finishAction="walkthroughDone"
        finishedContent={finishedContent}
      />
    </section>
  );
}
