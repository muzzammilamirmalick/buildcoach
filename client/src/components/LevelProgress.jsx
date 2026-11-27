import { getLevel, getNextLevel } from "../game/gameRules.js";

// Your level, and how far you are from the next one.
export default function LevelProgress({ points }) {
  const level = getLevel(points);
  const nextLevel = getNextLevel(points);

  if (nextLevel === null) {
    return (
      <div className="level-progress">
        <p className="level-title">
          Level {level.number}: {level.title}
        </p>
        <p className="hint">You have reached the top level. Everything from here is a bonus.</p>
      </div>
    );
  }

  const pointsIntoLevel = points - level.minPoints;
  const pointsForLevel = nextLevel.minPoints - level.minPoints;
  const percent = Math.round((pointsIntoLevel / pointsForLevel) * 100);

  return (
    <div className="level-progress">
      <p className="level-title">
        Level {level.number}: {level.title}
      </p>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
      <p className="hint">
        {nextLevel.minPoints - points} more points to reach {nextLevel.title}.
      </p>
    </div>
  );
}
