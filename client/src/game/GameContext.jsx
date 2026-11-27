import { createContext, useContext, useEffect, useRef, useState } from "react";
import { playSound } from "../sound/sounds.js";
import { applyAction } from "./applyAction.js";
import { freshGameProgress, loadGameProgress, saveGameProgress } from "./gameStorage.js";
import { getDays } from "./streak.js";

// Shares the points, level, streak and badges with every page, without passing them down by hand.
const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [progress, setProgress] = useState(loadGameProgress);
  const [toasts, setToasts] = useState([]);

  // Always holds the newest progress, so two actions in a row both count
  // (for example "step done" and "plan finished" on the last step).
  const latestProgress = useRef(progress);
  const nextToastId = useRef(1);

  useEffect(() => {
    saveGameProgress(progress);
  }, [progress]);

  function recordAction(actionName) {
    const outcome = applyAction(latestProgress.current, actionName, getDays());
    latestProgress.current = outcome.progress;
    setProgress(outcome.progress);
    showToasts(outcome.events);
    playSoundFor(outcome.events);
  }

  function showToasts(events) {
    const newToasts = events.map((event) => ({ ...event, id: nextToastId.current++ }));
    setToasts((current) => [...current, ...newToasts]);
  }

  function dismissToast(id) {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }

  function resetProgress() {
    latestProgress.current = freshGameProgress;
    setProgress(freshGameProgress);
  }

  const value = { progress, recordAction, toasts, dismissToast, resetProgress };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  return useContext(GameContext);
}

// Only play the biggest sound, so several wins at once do not pile up into noise.
function playSoundFor(events) {
  const types = events.map((event) => event.type);

  if (types.includes("levelUp")) {
    playSound("levelUp");
  } else if (types.includes("badge")) {
    playSound("badge");
  } else if (types.includes("points")) {
    playSound("step");
  }
}
