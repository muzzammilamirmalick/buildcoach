import { useEffect, useState } from "react";
import { readSaved, writeSaved } from "../storage/browserStorage.js";

const STORAGE_KEY = "buildcoach-theme";

// Use the saved choice, or follow the device setting the first time.
function startingTheme() {
  const saved = readSaved(STORAGE_KEY, null);

  if (saved === "light" || saved === "dark") {
    return saved;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function useTheme() {
  const [theme, setTheme] = useState(startingTheme);

  // The CSS picks its colors from the data-theme attribute on the <html> tag.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    writeSaved(STORAGE_KEY, theme);
  }, [theme]);

  function toggleTheme() {
    setTheme(theme === "dark" ? "light" : "dark");
  }

  return { theme, toggleTheme };
}
