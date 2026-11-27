import { useEffect, useState } from "react";

const colors = ["#ff6b6b", "#ffd43b", "#38d9a9", "#4dabf7", "#f783ac", "#ff922b"];
const PIECE_COUNT = 60;
const SHOW_FOR_MS = 3500;

// Each piece gets its own spot, speed and spin, so the burst looks natural.
function makePieces() {
  const pieces = [];

  for (let i = 0; i < PIECE_COUNT; i++) {
    pieces.push({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 1.8 + Math.random() * 1.4,
      spin: Math.random() * 720 - 360,
      color: colors[i % colors.length],
    });
  }

  return pieces;
}

// A short confetti burst made of plain spans and a CSS animation.
// The CSS hides it for anyone who asked for less motion, and when printing.
export default function Confetti() {
  const [pieces] = useState(makePieces);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), SHOW_FOR_MS);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="confetti-piece"
          style={{
            left: `${piece.left}%`,
            background: piece.color,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            "--spin": `${piece.spin}deg`,
          }}
        />
      ))}
    </div>
  );
}
