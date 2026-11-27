import LevelProgress from "../components/LevelProgress.jsx";
import { badges } from "../game/badges.js";
import { useGame } from "../game/GameContext.jsx";
import { currentStreak, getDays } from "../game/streak.js";

export default function AchievementsPage() {
  const { progress, resetProgress } = useGame();
  const streak = currentStreak(progress, getDays());
  const earnedCount = progress.earnedBadges.length;

  function handleReset() {
    if (window.confirm("Reset all your points, badges and streak? This cannot be undone.")) {
      resetProgress();
    }
  }

  return (
    <main className="page">
      <h1>🏆 Your achievements</h1>
      <p className="lead">Everything here is saved in this browser, just for you.</p>

      <section className="card">
        <LevelProgress points={progress.points} />
      </section>

      <div className="stat-row">
        <Stat emoji="⭐" value={progress.points} label="points" />
        <Stat emoji="🔥" value={streak} label={streak === 1 ? "day in a row" : "days in a row"} />
        <Stat emoji="👣" value={progress.counts.stepDone ?? 0} label="steps done" />
      </div>

      <h2>
        Badges <span className="hint">({earnedCount} of {badges.length})</span>
      </h2>
      {earnedCount === 0 && <p>No badges yet. Finish a step or try a tool and your first one will show up here.</p>}

      <div className="badge-grid">
        {badges.map((badge) => (
          <BadgeCard key={badge.id} badge={badge} isEarned={progress.earnedBadges.includes(badge.id)} />
        ))}
      </div>

      <button type="button" className="secondary spaced" onClick={handleReset}>
        Reset my progress
      </button>
    </main>
  );
}

function Stat({ emoji, value, label }) {
  return (
    <div className="card stat">
      <span className="stat-value">
        <span aria-hidden="true">{emoji}</span> {value}
      </span>
      <span className="hint">{label}</span>
    </div>
  );
}

// Locked badges are shown too, greyed out, so you know what to aim for.
function BadgeCard({ badge, isEarned }) {
  return (
    <div className={isEarned ? "badge-card earned" : "badge-card"}>
      <span className="badge-emoji" aria-hidden="true">
        {isEarned ? badge.emoji : "🔒"}
      </span>
      <strong>{badge.name}</strong>
      <span className="hint">{isEarned ? "Earned!" : badge.howToEarn}</span>
    </div>
  );
}
