import { useGame } from "../game/GameContext.jsx";
import { getLevel } from "../game/gameRules.js";
import { currentStreak, getDays } from "../game/streak.js";

// The points, level and streak shown in the nav. Clicking it opens the achievements page.
export default function GameStatus() {
  const { progress } = useGame();
  const level = getLevel(progress.points);
  const streak = currentStreak(progress, getDays());

  return (
    <a href="#/achievements" className="game-status" aria-label="Your points, level and streak. Open achievements.">
      <span title="Points">⭐ {progress.points}</span>
      <span title={level.title}>Lv {level.number}</span>
      <span title="Days in a row">🔥 {streak}</span>
    </a>
  );
}
