// The optional "use my own key" field. The same key is shared by every tool.
export default function ApiKeyField({ value, onChange }) {
  return (
    <>
      <label htmlFor="api-key">Use my own API key (optional)</label>
      <input
        id="api-key"
        type="password"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="sk-ant-..."
      />
      <p className="hint">
        Without a key you get 5 free tries in total, across all the tools. Your key is only sent with your request and
        is never saved.
      </p>
    </>
  );
}
