import { useState } from "react";
import { isSoundOn, playSound, setSoundOn } from "../sound/sounds.js";

// Sound effects are off unless the user turns them on here.
export default function SoundToggle() {
  const [isOn, setIsOn] = useState(isSoundOn);

  function handleToggle() {
    const turningOn = !isOn;
    setSoundOn(turningOn);
    setIsOn(turningOn);

    // A little beep so they know it worked.
    if (turningOn) {
      playSound("points");
    }
  }

  return (
    <button
      type="button"
      className="icon-button"
      onClick={handleToggle}
      aria-pressed={isOn}
      aria-label={isOn ? "Turn sound effects off" : "Turn sound effects on"}
      title={isOn ? "Sound on" : "Sound off"}
    >
      {isOn ? "🔊" : "🔇"}
    </button>
  );
}
