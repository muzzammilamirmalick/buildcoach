// How many points each action is worth.
// Finishing things is worth the most, because that is where the learning happens.
export const actions = {
  stepDone: { points: 10, label: "Step done" },
  planMade: { points: 5, label: "New plan made" },
  planDone: { points: 50, label: "Plan finished" },
  walkthroughDone: { points: 25, label: "Walkthrough finished" },
  explain: { points: 15, label: "Code explained" },
  translate: { points: 15, label: "Idea turned into steps" },
  improve: { points: 15, label: "Code checked" },
  debug: { points: 15, label: "Bug looked into" },
  comment: { points: 10, label: "Comments added" },
};

// Levels get a little further apart as you go, so early levels come quickly.
export const levels = [
  { number: 1, title: "Curious Starter", minPoints: 0 },
  { number: 2, title: "Code Explorer", minPoints: 50 },
  { number: 3, title: "Bug Spotter", minPoints: 150 },
  { number: 4, title: "Steady Builder", minPoints: 300 },
  { number: 5, title: "Problem Solver", minPoints: 500 },
  { number: 6, title: "Clean Coder", minPoints: 800 },
  { number: 7, title: "Code Crafter", minPoints: 1200 },
];

export function getLevel(points) {
  let currentLevel = levels[0];

  for (const level of levels) {
    if (points >= level.minPoints) {
      currentLevel = level;
    }
  }

  return currentLevel;
}

// Returns null at the top level, since there is nothing after it.
export function getNextLevel(points) {
  return levels.find((level) => level.minPoints > points) ?? null;
}
