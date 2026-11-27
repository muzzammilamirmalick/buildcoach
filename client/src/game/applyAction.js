import { badges } from "./badges.js";
import { actions, getLevel } from "./gameRules.js";
import { nextStreak } from "./streak.js";

// Works out the new game progress after an action, and what happened along the way
// (points, a level up, new badges). It does not change anything itself, which makes it easy to follow.
export function applyAction(progress, actionName, days) {
  const action = actions[actionName];
  const pointsEarned = action ? action.points : 0;

  const newProgress = {
    ...progress,
    points: progress.points + pointsEarned,
    counts: { ...progress.counts, [actionName]: (progress.counts[actionName] ?? 0) + 1 },
    streakDays: nextStreak(progress, days),
    lastActiveDate: days.today,
  };

  const events = [];

  if (pointsEarned > 0) {
    events.push({ type: "points", points: pointsEarned, label: action.label });
  }

  const oldLevel = getLevel(progress.points);
  const newLevel = getLevel(newProgress.points);
  if (newLevel.number > oldLevel.number) {
    events.push({ type: "levelUp", level: newLevel });
  }

  const newBadges = findNewBadges(newProgress);
  newProgress.earnedBadges = [...newProgress.earnedBadges, ...newBadges.map((badge) => badge.id)];
  for (const badge of newBadges) {
    events.push({ type: "badge", badge });
  }

  return { progress: newProgress, events };
}

function findNewBadges(progress) {
  return badges.filter((badge) => !progress.earnedBadges.includes(badge.id) && badge.isEarned(progress));
}
