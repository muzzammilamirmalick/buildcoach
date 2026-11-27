import { useGame } from "../game/GameContext.jsx";
import Confetti from "./Confetti.jsx";
import Toast from "./Toast.jsx";

// The corner where points, badges and level ups pop up.
export default function Toaster() {
  const { toasts, dismissToast } = useGame();
  const hasLevelUp = toasts.some((toast) => toast.type === "levelUp");

  return (
    <>
      {hasLevelUp && <Confetti />}
      <div className="toaster" aria-live="polite">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onDismiss={() => dismissToast(toast.id)} />
        ))}
      </div>
    </>
  );
}
