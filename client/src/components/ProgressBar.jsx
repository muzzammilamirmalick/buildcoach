// Sticks to the top of the screen while you scroll, so you always see how far along you are.
export default function ProgressBar({ completedSteps, totalSteps }) {
  const percent = Math.round((completedSteps / totalSteps) * 100);

  return (
    <div className="progress">
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
      <p className="progress-label">
        {completedSteps} of {totalSteps} steps done
      </p>
    </div>
  );
}
