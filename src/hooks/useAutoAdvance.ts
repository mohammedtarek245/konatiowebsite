import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/motion";

/** Calls `advance` on a timer while `active`, until the visitor takes over and `stop` is called. */
export function useAutoAdvance(advance: () => void, delay: number, active: boolean) {
  const [stopped, setStopped] = useState(false);
  const latest = useRef(advance);

  useEffect(() => {
    latest.current = advance;
  });

  useEffect(() => {
    if (!active || stopped || prefersReducedMotion()) return;
    const id = setInterval(() => latest.current(), delay);
    return () => clearInterval(id);
  }, [active, stopped, delay]);

  const stop = useCallback(() => setStopped(true), []);
  return { stopped, stop };
}
