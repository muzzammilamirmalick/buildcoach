import { useEffect, useState } from "react";
import BuildForm from "../components/BuildForm.jsx";
import PlanView from "../components/PlanView.jsx";
import ResultArea from "../components/ResultArea.jsx";
import ToolIntro from "../components/ToolIntro.jsx";
import useToolRequest from "../hooks/useToolRequest.js";
import { clearProgress, loadProgress, saveProgress } from "../storage/savedProgress.js";
import { findTool } from "../tools.js";

const emptyProgress = { plan: null, stepIndex: 0, codeShown: false };

// The app needs at least one step to work with.
function isUsablePlan(plan) {
  return plan !== null && Array.isArray(plan.steps) && plan.steps.length > 0;
}

export default function BuildPage({ userApiKey, onApiKeyChange }) {
  // Start from whatever was saved last time, if anything.
  const [progress, setProgress] = useState(() => loadProgress() ?? emptyProgress);
  const { result, isLoading, errorMessage, run } = useToolRequest("/api/plan", isUsablePlan, "planMade");

  // Save every time progress changes, so a refresh does not lose your place.
  useEffect(() => {
    if (progress.plan) {
      saveProgress(progress);
    }
  }, [progress]);

  // Called when the user clicks "your result is ready" in the waiting room.
  function handleReveal() {
    setProgress({ plan: result, stepIndex: 0, codeShown: false });
  }

  function handleShowCode() {
    setProgress({ ...progress, codeShown: true });
  }

  function handleNextStep() {
    setProgress({ ...progress, stepIndex: progress.stepIndex + 1, codeShown: false });
  }

  function handleStartOver() {
    clearProgress();
    setProgress(emptyProgress);
  }

  if (progress.plan) {
    return (
      <main className="page">
        <PlanView
          plan={progress.plan}
          stepIndex={progress.stepIndex}
          codeShown={progress.codeShown}
          onShowCode={handleShowCode}
          onNextStep={handleNextStep}
          onStartOver={handleStartOver}
        />
      </main>
    );
  }

  return (
    <main className="page">
      <ToolIntro page="build" />
      <BuildForm
        onSubmit={(formValues) => run(formValues, userApiKey)}
        isLoading={isLoading}
        userApiKey={userApiKey}
        onApiKeyChange={onApiKeyChange}
      />
      <ResultArea
        isLoading={isLoading}
        errorMessage={errorMessage}
        hasResult={result !== null}
        loadingText="Putting your plan together..."
        emptyHint={findTool("build").emptyHint}
        onReveal={handleReveal}
      />
    </main>
  );
}
