import { useState } from "react";
import ApiKeyField from "../components/ApiKeyField.jsx";
import CodeInput from "../components/CodeInput.jsx";
import ResultArea from "../components/ResultArea.jsx";
import SelectField from "../components/SelectField.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import ToolIntro from "../components/ToolIntro.jsx";
import useToolRequest from "../hooks/useToolRequest.js";
import { languageOptions } from "../options.js";
import CommentResult from "../results/CommentResult.jsx";
import { findTool } from "../tools.js";
import { submitOnCtrlEnter } from "../utils/keyboard.js";

function isUsableCommentedCode(data) {
  return data !== null && typeof data.commented_code === "string";
}

export default function CommentPage({ userApiKey, onApiKeyChange }) {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("");
  const { result, isLoading, errorMessage, run } = useToolRequest("/api/comment", isUsableCommentedCode, "comment");

  function handleSubmit(event) {
    event.preventDefault();
    run({ code, language }, userApiKey);
  }

  return (
    <main className="page">
      <ToolIntro page="comment" />

      <form className="tool-form" onSubmit={handleSubmit} onKeyDown={submitOnCtrlEnter}>
        <CodeInput id="code" label="Your code" value={code} onChange={setCode} />
        <SelectField id="language" label="Language" value={language} options={languageOptions} onChange={setLanguage} />
        <ApiKeyField value={userApiKey} onChange={onApiKeyChange} />

        <SubmitButton isLoading={isLoading} label="Add comments" />
      </form>

      <ResultArea
        isLoading={isLoading}
        errorMessage={errorMessage}
        hasResult={result !== null}
        loadingText="Adding comments to your code..."
        emptyHint={findTool("comment").emptyHint}
      >
        {result && <CommentResult reply={result} />}
      </ResultArea>
    </main>
  );
}
