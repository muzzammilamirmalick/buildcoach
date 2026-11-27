import { useEffect, useState } from "react";

export default function CopyButton({ text }) {
  const [status, setStatus] = useState("idle");

  // Go back to "Copy" after a moment, so the button is ready to use again.
  useEffect(() => {
    if (status === "idle") {
      return;
    }

    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      // Some browsers block clipboard access, so the label tells them to copy by hand.
      setStatus("failed");
    }
  }

  const labels = { idle: "Copy", copied: "Copied!", failed: "Copy by hand" };

  return (
    <button type="button" className="copy-button" onClick={handleCopy}>
      {labels[status]}
    </button>
  );
}
