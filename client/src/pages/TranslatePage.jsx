import { useState } from "react";
import ApiKeyField from "../components/ApiKeyField.jsx";
import RequestStatus from "../components/RequestStatus.jsx";
import SelectField from "../components/SelectField.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import ToolIntro from "../components/ToolIntro.jsx";
import useToolRequest from "../hooks/useToolRequest.js";
import { stackOptions } from "../options.js";
import TranslateResult from "../results/TranslateResult.jsx";

function isUsableWalkthrough(data) {
  return data !== null && Array.isArray(data.steps) && data.steps.length > 0;
}

export default function TranslatePage({ userApiKey, onApiKeyChange }) {
  const [description, setDescription] = useState("");
  const [stack, setStack] = useState(stackOptions[0].value);
  const { result, isLoading, errorMessage, run } = useToolRequest("/api/translate", isUsableWalkthrough);

  function handleSubmit(event) {
    event.preventDefault();
    run({ description, stack }, userApiKey);
  }

  return (
    <main className="page">
      <ToolIntro page="translate" />

      <form className="tool-form" onSubmit={handleSubmit}>
        <label htmlFor="description">What do you want it to do?</label>
        <textarea
          id="description"
          rows={4}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="For example: when I click a button, show how many times it has been clicked"
          required
        />

        <SelectField id="stack" label="Stack" value={stack} options={stackOptions} onChange={setStack} />
        <ApiKeyField value={userApiKey} onChange={onApiKeyChange} />

        <SubmitButton isLoading={isLoading} label="Show me how" />
      </form>

      <RequestStatus isLoading={isLoading} errorMessage={errorMessage} loadingText="Working out the steps..." />

      {/* The key makes React start fresh at step 1 whenever a new walkthrough arrives. */}
      {result && <TranslateResult key={result.summary} walkthrough={result} />}
    </main>
  );
}
