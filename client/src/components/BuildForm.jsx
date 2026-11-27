import { useState } from "react";
import { levelOptions, stackOptions } from "../options.js";
import { submitOnCtrlEnter } from "../utils/keyboard.js";
import ApiKeyField from "./ApiKeyField.jsx";
import SelectField from "./SelectField.jsx";
import SubmitButton from "./SubmitButton.jsx";

export default function BuildForm({ onSubmit, isLoading, userApiKey, onApiKeyChange }) {
  const [idea, setIdea] = useState("");
  const [stack, setStack] = useState(stackOptions[0].value);
  const [level, setLevel] = useState(levelOptions[0].value);

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({ idea, stack, level });
  }

  return (
    <form className="tool-form" onSubmit={handleSubmit} onKeyDown={submitOnCtrlEnter}>
      <label htmlFor="idea">What do you want to build?</label>
      <textarea
        id="idea"
        rows={4}
        value={idea}
        onChange={(event) => setIdea(event.target.value)}
        placeholder="For example: a to-do list where I can tick off tasks"
        required
      />

      <SelectField id="stack" label="Stack" value={stack} options={stackOptions} onChange={setStack} />
      <SelectField id="level" label="Skill level" value={level} options={levelOptions} onChange={setLevel} />
      <ApiKeyField value={userApiKey} onChange={onApiKeyChange} />

      <SubmitButton isLoading={isLoading} label="Make my plan" />
    </form>
  );
}
