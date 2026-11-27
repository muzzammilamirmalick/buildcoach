// Shown while we wait for the model, so the page never looks frozen.
export default function LoadingMessage({ text }) {
  return (
    <div className="loading" role="status">
      <span className="spinner" aria-hidden="true" />
      <div>
        <p className="loading-text">{text}</p>
        <p className="hint">This usually takes under a minute.</p>
      </div>
    </div>
  );
}
