// A big text box for pasting code. Spell check is off so code is not covered in red lines.
export default function CodeInput({ id, label, value, onChange, onSelect, rows = 14 }) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        className="code-input"
        rows={rows}
        spellCheck={false}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onSelect={onSelect}
        placeholder="Paste your code here"
        required
      />
    </>
  );
}
