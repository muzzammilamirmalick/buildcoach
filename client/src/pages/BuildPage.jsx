import { useEffect, useState } from "react";
import { postToApi } from "../api/apiClient.js";
import BuildForm from "../components/BuildForm.jsx";
import PlanView from "../components/PlanView.jsx";
import RequestStatus from "../components/RequestStatus.jsx";
import ToolIntro from "../components/ToolIntro.jsx";
import { clearProgress, loadProgress, saveProgress } from "../storage/savedProgress.js";

const emptyProgress = { plan: null, stepIndex: 0, codeShown: false };

// The app needs at least one step to work with.
function isUsablePlan(plan) {
  return plan !== null && Array.isArray(plan.steps) && plan.steps.length > 0;
}

export default function BuildPage({ userApiKey, onApiKeyChange }) {
  // Start from whatever was saved last time, if anything.
  const [progress, setProgress] = useState(() => loadProgress() ?? emptyProgress);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Save every time progress changes, so a refresh does not lose your place.
  useEffect(() => {
    if (progress.plan) {
      saveProgress(progress);
    }
  }, [progress]);

  async function handleFormSubmit(formValues) {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const plan = await postToApi("/api/plan", formValues, userApiKey);

      if (!isUsablePlan(plan)) {
        throw new Error("The plan came back in a shape this app does not understand. Please try again.");
      }

      setProgress({ plan, stepIndex: 0, codeShown: false });
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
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
        onSubmit={handleFormSubmit}
        isLoading={isLoading}
        userApiKey={userApiKey}
        onApiKeyChange={onApiKeyChange}
      />
      <RequestStatus
        isLoading={isLoading}
        errorMessage={errorMessage}
        loadingText="Putting your plan together..."
      />
    </main>
  );
}
