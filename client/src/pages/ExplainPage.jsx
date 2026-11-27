import { useState } from "react";
import ApiKeyField from "../components/ApiKeyField.jsx";
import CodeInput from "../components/CodeInput.jsx";
import ResultArea from "../components/ResultArea.jsx";
import SelectField from "../components/SelectField.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import ToolIntro from "../components/ToolIntro.jsx";
import useToolRequest from "../hooks/useToolRequest.js";
import { languageOptions } from "../options.js";
import ExplainResult from "../results/ExplainResult.jsx";
import { findTool } from "../tools.js";
import { submitOnCtrlEnter } from "../utils/keyboard.js";

function isUsableExplanation(data) {
  return data !== null && Array.isArray(data.blocks);
}

export default function ExplainPage({ userApiKey, onApiKeyChange }) {
  const [code, setCode] = useState("");
  const [selection, setSelection] = useState("");
  const [language, setLanguage] = useState("");
  const { result, isLoading, errorMessage, run } = useToolRequest("/api/explain", isUsableExplanation, "explain");

  // Keep track of whatever part of the code is highlighted right now.
  function handleSelect(event) {
    const { selectionStart, selectionEnd, value } = event.target;
    setSelection(value.slice(selectionStart, selectionEnd));
  }

  function handleSubmit(event) {
    event.preventDefault();
    run({ code, selection, language }, userApiKey);
  }

  const hasSelection = selection.trim() !== "";

  return (
    <main className="page">
      <ToolIntro page="explain" />

      <form className="tool-form" onSubmit={handleSubmit} onKeyDown={submitOnCtrlEnter}>
        <CodeInput id="code" label="Your code" value={code} onChange={setCode} onSelect={handleSelect} />
        <p className="hint">
          {hasSelection
            ? `Only the part you highlighted will be explained (${selection.length} characters). Click in the box to clear it.`
            : "Tip: highlight part of the code to explain just that part. Otherwise the whole thing is explained."}
        </p>

        <SelectField id="language" label="Language" value={language} options={languageOptions} onChange={setLanguage} />
        <ApiKeyField value={userApiKey} onChange={onApiKeyChange} />

        <SubmitButton isLoading={isLoading} label={hasSelection ? "Explain the highlighted part" : "Explain my code"} />
      </form>

      <ResultArea
        isLoading={isLoading}
        errorMessage={errorMessage}
        hasResult={result !== null}
        loadingText="Reading through your code..."
        emptyHint={findTool("explain").emptyHint}
      >
        {result && <ExplainResult explanation={result} />}
      </ResultArea>
    </main>
  );
}
