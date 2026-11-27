// Badges for milestones. Each one checks the saved game progress to see if it has been earned.

function countOf(progress, actionName) {
  return progress.counts[actionName] ?? 0;
}

const toolActions = ["planMade", "explain", "translate", "improve", "debug", "comment"];

export const badges = [
  {
    id: "first-step",
    emoji: "👣",
    name: "First step",
    howToEarn: "Finish your first step.",
    isEarned: (progress) => countOf(progress, "stepDone") >= 1,
  },
  {
    id: "first-plan",
    emoji: "🏁",
    name: "Project finished",
    howToEarn: "Finish every step of a plan.",
    isEarned: (progress) => countOf(progress, "planDone") >= 1,
  },
  {
    id: "first-explain",
    emoji: "🔍",
    name: "Code reader",
    howToEarn: "Get your first piece of code explained.",
    isEarned: (progress) => countOf(progress, "explain") >= 1,
  },
  {
    id: "first-debug",
    emoji: "🐞",
    name: "Bug hunter",
    howToEarn: "Track down your first bug with Debug.",
    isEarned: (progress) => countOf(progress, "debug") >= 1,
  },
  {
    id: "first-improve",
    emoji: "🧹",
    name: "Tidy coder",
    howToEarn: "Check your code with Improve code.",
    isEarned: (progress) => countOf(progress, "improve") >= 1,
  },
  {
    id: "first-comment",
    emoji: "📝",
    name: "Note taker",
    howToEarn: "Add comments to your code.",
    isEarned: (progress) => countOf(progress, "comment") >= 1,
  },
  {
    id: "first-translate",
    emoji: "💡",
    name: "Idea maker",
    howToEarn: "Turn an idea into code.",
    isEarned: (progress) => countOf(progress, "translate") >= 1,
  },
  {
    id: "ten-steps",
    emoji: "🧱",
    name: "Ten steps",
    howToEarn: "Finish 10 steps in total.",
    isEarned: (progress) => countOf(progress, "stepDone") >= 10,
  },
  {
    id: "streak-3",
    emoji: "🔥",
    name: "On a roll",
    howToEarn: "Use buildcoach 3 days in a row.",
    isEarned: (progress) => progress.streakDays >= 3,
  },
  {
    id: "all-tools",
    emoji: "🧭",
    name: "Explorer",
    howToEarn: "Try all six tools.",
    isEarned: (progress) => toolActions.every((actionName) => countOf(progress, actionName) >= 1),
  },
];
