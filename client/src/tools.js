// The six tools, in the order they show up in the nav and on the home page.
// "page" is the part of the address after #/, for example #/explain.
// "emptyHint" is what Pip says before you have sent anything.
export const tools = [
  {
    page: "build",
    emoji: "🧱",
    name: "Build a project",
    blurb: "Turn a project idea into small steps you build yourself.",
    emptyHint: "Tell me what you want to build and I will break it into small steps you can do yourself.",
  },
  {
    page: "explain",
    emoji: "🔍",
    name: "Explain code",
    blurb: "Paste code and get it explained block by block in plain English.",
    emptyHint: "Paste some code above and I will walk you through it, one block at a time.",
  },
  {
    page: "translate",
    emoji: "💡",
    name: "Turn an idea into code",
    blurb: "Describe what you want something to do, then learn how to write it.",
    emptyHint: "Describe one thing you want your app to do. I will show you how to write it, step by step.",
  },
  {
    page: "improve",
    emoji: "🧹",
    name: "Improve code",
    blurb: "Get a readability score and small, clear ways to make your code simpler.",
    emptyHint: "Paste some code and I will point out what could be easier to read, and what is already good.",
  },
  {
    page: "debug",
    emoji: "🐞",
    name: "Debug",
    blurb: "Work out what is causing a bug and how to fix it yourself.",
    emptyHint: "Stuck on a bug? Paste the code and tell me what is going wrong. We will track it down together.",
  },
  {
    page: "comment",
    emoji: "📝",
    name: "Add comments",
    blurb: "Get your code back with short, helpful comments added.",
    emptyHint: "Paste some code and I will add short notes that explain the tricky parts.",
  },
];

export function findTool(page) {
  return tools.find((tool) => tool.page === page);
}
