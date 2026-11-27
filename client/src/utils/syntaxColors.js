// Very basic syntax coloring. It finds comments, strings, numbers and common keywords
// so code is easier to scan. It does not fully understand any language, and that is fine here.

// Words that are keywords in at least one of the languages people paste most often.
const keywords = new Set([
  "if", "else", "elif", "for", "while", "do", "return", "function", "const", "let", "var",
  "class", "def", "import", "from", "export", "default", "new", "this", "self", "true", "false",
  "null", "undefined", "None", "True", "False", "and", "or", "not", "in", "is", "try", "catch",
  "except", "finally", "raise", "throw", "async", "await", "public", "private", "protected",
  "static", "void", "int", "string", "bool", "using", "namespace", "lambda", "with", "as",
  "yield", "break", "continue", "switch", "case", "typeof", "interface", "extends", "implements",
]);

// Each group in this pattern is one kind of token:
// 1 comments, 2 strings, 3 numbers, 4 words.
const tokenPattern = new RegExp(
  [
    "(\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*|#[^\\n]*|<!--[\\s\\S]*?-->)",
    "(\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'|`(?:\\\\.|[^`\\\\])*`)",
    "(\\b\\d+(?:\\.\\d+)?\\b)",
    "(\\b[A-Za-z_]\\w*\\b)",
  ].join("|"),
  "g"
);

function tokenType(match) {
  if (match[1]) {
    return "comment";
  }
  if (match[2]) {
    return "string";
  }
  if (match[3]) {
    return "number";
  }
  return keywords.has(match[4]) ? "keyword" : "plain";
}

// Splits code into pieces like { type: "keyword", text: "return" }.
// Everything between matches is kept as "plain", so no character is ever lost.
export function splitIntoTokens(code) {
  const tokens = [];
  let lastIndex = 0;

  for (const match of code.matchAll(tokenPattern)) {
    if (match.index > lastIndex) {
      tokens.push({ type: "plain", text: code.slice(lastIndex, match.index) });
    }

    tokens.push({ type: tokenType(match), text: match[0] });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < code.length) {
    tokens.push({ type: "plain", text: code.slice(lastIndex) });
  }

  return tokens;
}
