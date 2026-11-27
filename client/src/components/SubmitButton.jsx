// The form's main button. It is turned off while waiting, so the same request is not sent twice.
export default function SubmitButton({ isLoading, label }) {
  return (
    <div className="submit-row">
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Working on it..." : label}
      </button>
      <span className="hint">or press Ctrl + Enter</span>
    </div>
  );
}
