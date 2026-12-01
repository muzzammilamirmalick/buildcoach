import useServerStatus from "../hooks/useServerStatus.js";

// The "use my own key" field. The same key is shared by every tool.
// If the server offers free tries the key is optional. If not, the visitor needs their own.
export default function ApiKeyField({ value, onChange }) {
  const status = useServerStatus();
  const keyIsOptional = status?.freeTries === true;

  return (
    <>
      <label htmlFor="api-key">{keyIsOptional ? "Use my own API key (optional)" : "Your Anthropic API key"}</label>
      <input
        id="api-key"
        type="password"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="sk-ant-..."
      />
      <p className="hint">
        {keyIsOptional ? (
          `Without a key you get ${status.freeUses} free tries in total, across all the tools. `
        ) : (
          <>
            Get one at{" "}
            <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer">
              console.anthropic.com
            </a>
            .{" "}
          </>
        )}
        Your key is only sent with your request and is never saved.
      </p>
    </>
  );
}
