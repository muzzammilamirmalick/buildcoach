import { useState } from "react";
import ApiKeyField from "../components/ApiKeyField.jsx";
import CodeInput from "../components/CodeInput.jsx";
import ResultArea from "../components/ResultArea.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import ToolIntro from "../components/ToolIntro.jsx";
import useToolRequest from "../hooks/useToolRequest.js";
import DebugResult from "../results/DebugResult.jsx";
import { findTool } from "../tools.js";
import { submitOnCtrlEnter } from "../utils/keyboard.js";

function isUsableDiagnosis(data) {
  return data !== null && typeof data.likely_cause === "string" && data.the_fix !== undefined;
}

export default function DebugPage({ userApiKey, onApiKeyChange }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [expected, setExpected] = useState("");
  const { result, isLoading, errorMessage, run } = useToolRequest("/api/debug", isUsableDiagnosis, "debug");

  function handleSubmit(event) {
    event.preventDefault();
    run({ code, error, expected }, userApiKey);
  }

  return (
    <main className="page">
      <ToolIntro page="debug" />

      <form className="tool-form" onSubmit={handleSubmit} onKeyDown={submitOnCtrlEnter}>
        <CodeInput id="code" label="Your code" value={code} onChange={setCode} />

        <label htmlFor="error">The error message</label>
        <textarea
          id="error"
          className="code-input"
          rows={3}
          spellCheck={false}
          value={error}
          onChange={(event) => setError(event.target.value)}
          placeholder="Paste the error here. Leave it empty if there is no error and it just does the wrong thing."
        />

        <label htmlFor="expected">What did you expect to happen?</label>
        <textarea
          id="expected"
          rows={2}
          value={expected}
          onChange={(event) => setExpected(event.target.value)}
          placeholder="For example: it should print every name in the list"
        />
        <p className="hint">Fill in at least one of these two.</p>

        <ApiKeyField value={userApiKey} onChange={onApiKeyChange} />

        <SubmitButton isLoading={isLoading} label="Help me find the bug" />
      </form>

      <ResultArea
        isLoading={isLoading}
        errorMessage={errorMessage}
        hasResult={result !== null}
        loadingText="Looking for the bug..."
        emptyHint={findTool("debug").emptyHint}
      >
        {result && <DebugResult diagnosis={result} />}
      </ResultArea>
    </main>
  );
}
