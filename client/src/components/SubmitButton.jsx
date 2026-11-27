// The form's main button. It is turned off while waiting, so the same request is not sent twice.
export default function SubmitButton({ isLoading, label }) {
  return (
    <button type="submit" disabled={isLoading}>
      {isLoading ? "Working on it..." : label}
    </button>
  );
}
