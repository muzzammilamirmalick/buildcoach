// Pip, the guide. A round, friendly face drawn in SVG, so there is no image file to load.
// "mood" changes the mouth: a smile when things go well, a small "o" when something went wrong.
export default function PipFace({ mood = "happy" }) {
  return (
    <svg className="pip-face" viewBox="0 0 64 64" aria-hidden="true">
      {/* Antenna */}
      <line x1="32" y1="10" x2="32" y2="3" stroke="#e8890c" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="3" r="3" fill="#ff6b6b" />

      {/* Body */}
      <circle cx="32" cy="36" r="26" fill="#ffc145" stroke="#e8890c" strokeWidth="3" />

      {/* Cheeks */}
      <circle cx="17" cy="42" r="4" fill="#ff9e8a" opacity="0.7" />
      <circle cx="47" cy="42" r="4" fill="#ff9e8a" opacity="0.7" />

      {/* Eyes */}
      <circle cx="23" cy="32" r="4" fill="#2d2340" />
      <circle cx="41" cy="32" r="4" fill="#2d2340" />
      <circle cx="24.5" cy="30.5" r="1.3" fill="#ffffff" />
      <circle cx="42.5" cy="30.5" r="1.3" fill="#ffffff" />

      {/* Mouth */}
      {mood === "oops" ? (
        <circle cx="32" cy="46" r="3.5" fill="#2d2340" />
      ) : (
        <path d="M23 43 Q32 52 41 43" fill="none" stroke="#2d2340" strokeWidth="3" strokeLinecap="round" />
      )}
    </svg>
  );
}
