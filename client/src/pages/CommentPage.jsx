import { useState } from "react";
import ApiKeyField from "../components/ApiKeyField.jsx";
import CodeInput from "../components/CodeInput.jsx";
import RequestStatus from "../components/RequestStatus.jsx";
import SelectField from "../components/SelectField.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import ToolIntro from "../components/ToolIntro.jsx";
import useToolRequest from "../hooks/useToolRequest.js";
import { languageOptions } from "../options.js";
import CommentResult from "../results/CommentResult.jsx";

function isUsableCommentedCode(data) {
  return data !== null && typeof data.commented_code === "string";
}

export default function CommentPage({ userApiKey, onApiKeyChange }) {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("");
  const { result, isLoading, errorMessage, run } = useToolRequest("/api/comment", isUsableCommentedCode);

  function handleSubmit(event) {
    event.preventDefault();
    run({ code, language }, userApiKey);
  }

  return (
    <main className="page">
      <ToolIntro page="comment" />

      <form className="tool-form" onSubmit={handleSubmit}>
        <CodeInput id="code" label="Your code" value={code} onChange={setCode} />
        <SelectField id="language" label="Language" value={language} options={languageOptions} onChange={setLanguage} />
        <ApiKeyField value={userApiKey} onChange={onApiKeyChange} />

        <SubmitButton isLoading={isLoading} label="Add comments" />
      </form>

      <RequestStatus isLoading={isLoading} errorMessage={errorMessage} loadingText="Adding comments to your code..." />
      {result && <CommentResult reply={result} />}
    </main>
  );
}
