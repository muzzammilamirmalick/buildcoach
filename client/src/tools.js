// The six tools, in the order they show up in the nav and on the home page.
// "page" is the part of the address after #/, for example #/explain.
export const tools = [
  {
    page: "build",
    name: "Build a project",
    blurb: "Turn a project idea into small steps you build yourself.",
  },
  {
    page: "explain",
    name: "Explain code",
    blurb: "Paste code and get it explained block by block in plain English.",
  },
  {
    page: "translate",
    name: "Turn an idea into code",
    blurb: "Describe what you want something to do, then learn how to write it.",
  },
  {
    page: "improve",
    name: "Improve code",
    blurb: "Get a readability score and small, clear ways to make your code simpler.",
  },
  {
    page: "debug",
    name: "Debug",
    blurb: "Work out what is causing a bug and how to fix it yourself.",
  },
  {
    page: "comment",
    name: "Add comments",
    blurb: "Get your code back with short, helpful comments added.",
  },
];

export function findTool(page) {
  return tools.find((tool) => tool.page === page);
}
