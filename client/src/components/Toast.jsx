import { useEffect } from "react";

const SHOW_FOR_MS = 4000;
const LEVEL_UP_SHOW_FOR_MS = 6500;

// Turns a game event into the words on the toast.
function describe(toast) {
  if (toast.type === "levelUp") {
    return { emoji: "🎉", title: `Level ${toast.level.number}!`, text: `You are now a ${toast.level.title}.` };
  }

  if (toast.type === "badge") {
    return { emoji: toast.badge.emoji, title: "New badge", text: toast.badge.name };
  }

  return { emoji: "⭐", title: `+${toast.points} points`, text: toast.label };
}

// One small pop up card. It goes away on its own, or when clicked.
export default function Toast({ toast, onDismiss }) {
  const { emoji, title, text } = describe(toast);
  const isLevelUp = toast.type === "levelUp";

  // Only set the timer once, when the toast first appears.
  useEffect(() => {
    const timer = setTimeout(onDismiss, isLevelUp ? LEVEL_UP_SHOW_FOR_MS : SHOW_FOR_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <button type="button" className={isLevelUp ? "toast toast-level-up" : "toast"} onClick={onDismiss}>
      <span className="toast-emoji" aria-hidden="true">
        {emoji}
      </span>
      <span>
        <strong>{title}</strong>
        <span className="toast-text">{text}</span>
      </span>
    </button>
  );
}
