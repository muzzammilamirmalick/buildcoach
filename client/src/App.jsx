import { useEffect, useState } from "react";
import LandingPage from "./components/LandingPage.jsx";
import PlanView from "./components/PlanView.jsx";
import { requestPlan } from "./api/planApi.js";
import { loadProgress, saveProgress, clearProgress } from "./storage/savedProgress.js";

const emptyProgress = { plan: null, stepIndex: 0, codeShown: false };

export default function App() {
  // Start from whatever was saved last time, if anything.
  const [progress, setProgress] = useState(() => loadProgress() ?? emptyProgress);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Save every time progress changes.
  useEffect(() => {
    if (progress.plan) {
      saveProgress(progress);
    }
  }, [progress]);

  async function handleFormSubmit(formValues) {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const plan = await requestPlan(formValues);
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
      <PlanView
        plan={progress.plan}
        stepIndex={progress.stepIndex}
        codeShown={progress.codeShown}
        onShowCode={handleShowCode}
        onNextStep={handleNextStep}
        onStartOver={handleStartOver}
      />
    );
  }

  return <LandingPage onSubmit={handleFormSubmit} isLoading={isLoading} errorMessage={errorMessage} />;
}
