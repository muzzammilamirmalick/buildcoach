import { useState } from "react";

export default function CopyButton({ text }) {
  const [status, setStatus] = useState("");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied.");
    } catch {
      // Some browsers block clipboard access, so give the user another way.
      setStatus("Could not copy. Select the code and copy it by hand.");
    }
  }

  return (
    <div className="copy-row">
      <button type="button" className="secondary" onClick={handleCopy}>
        Copy code
      </button>
      {status && <span className="hint">{status}</span>}
    </div>
  );
}
