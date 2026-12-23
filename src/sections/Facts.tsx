import { useCallback, useEffect, useState } from "react";
import { Reveal } from "../components/Reveal";
import { prefersReducedMotion } from "../lib/motion";

const TARGET = 10;

export function Facts() {
  const [count, setCount] = useState(TARGET);
  const startCounting = useCallback(() => {
    if (!prefersReducedMotion()) setCount(0);
  }, []);

  useEffect(() => {
    if (count >= TARGET) return;
    const id = setTimeout(() => setCount(count + 1), 80);
    return () => clearTimeout(id);
  }, [count]);

  return (
    <div className="facts">
      <div className="wrap">
        <Reveal className="f">
          <b>2</b>
          <span>partners on every venture, from the first call to the tenth customer</span>
        </Reveal>
        <Reveal className="f" onReveal={startCounting}>
          <b>{count}</b>
          <span>paying customers is our first milestone, not our finish line</span>
        </Reveal>
        <Reveal className="f">
          <b>2</b>
          <span>bases, Budapest and Delaware, working with founders across Europe and North America</span>
        </Reveal>
      </div>
    </div>
  );
}
