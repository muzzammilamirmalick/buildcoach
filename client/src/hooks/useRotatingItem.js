import { useEffect, useState } from "react";
import { pickRandomIndex } from "../utils/random.js";

// Starts on a random item from the list, then moves to the next one every few seconds.
export default function useRotatingItem(items, intervalMs) {
  const [index, setIndex] = useState(() => pickRandomIndex(items));

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % items.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [items.length, intervalMs]);

  return items[index];
}
