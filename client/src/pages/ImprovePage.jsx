import { useState } from "react";
import ApiKeyField from "../components/ApiKeyField.jsx";
import CodeInput from "../components/CodeInput.jsx";
import ResultArea from "../components/ResultArea.jsx";
import SelectField from "../components/SelectField.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import ToolIntro from "../components/ToolIntro.jsx";
import useToolRequest from "../hooks/useToolRequest.js";
import { languageOptions } from "../options.js";
import ImproveResult from "../results/ImproveResult.jsx";
import { findTool } from "../tools.js";
import { submitOnCtrlEnter } from "../utils/keyboard.js";

function isUsableReview(data) {
  return data !== null && typeof data.score === "number" && Array.isArray(data.suggestions);
}

export default function ImprovePage({ userApiKey, onApiKeyChange }) {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("");
  const { result, isLoading, errorMessage, run } = useToolRequest("/api/improve", isUsableReview, "improve");

  function handleSubmit(event) {
    event.preventDefault();
    run({ code, language }, userApiKey);
  }

  return (
    <main className="page">
      <ToolIntro page="improve" />

      <form className="tool-form" onSubmit={handleSubmit} onKeyDown={submitOnCtrlEnter}>
        <CodeInput id="code" label="Your code" value={code} onChange={setCode} />
        <SelectField id="language" label="Language" value={language} options={languageOptions} onChange={setLanguage} />
        <ApiKeyField value={userApiKey} onChange={onApiKeyChange} />

        <SubmitButton isLoading={isLoading} label="Check my code" />
      </form>

      <ResultArea
        isLoading={isLoading}
        errorMessage={errorMessage}
        hasResult={result !== null}
        loadingText="Looking over your code..."
        emptyHint={findTool("improve").emptyHint}
      >
        {result && <ImproveResult review={result} />}
      </ResultArea>
    </main>
  );
}
