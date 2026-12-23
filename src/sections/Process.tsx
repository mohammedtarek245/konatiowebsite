import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Reveal } from "../components/Reveal";
import { processSteps } from "../content/process";
import { useAutoAdvance } from "../hooks/useAutoAdvance";
import { useInView } from "../hooks/useInView";

const COUNT = processSteps.length;
const SEGMENT = 100 / COUNT;

export function Process() {
  const [sectionRef, inView] = useInView<HTMLElement>();
  const sliderRef = useRef<HTMLDivElement>(null);
  const current = useRef(0);
  const [progress, setProgress] = useState(0);

  const goTo = (index: number) => {
    const slider = sliderRef.current;
    const next = (index + COUNT) % COUNT;
    const card = slider?.children[next];
    if (!slider || !(card instanceof HTMLElement)) return;
    current.current = next;
    slider.scrollTo({ left: card.offsetLeft - slider.offsetLeft, behavior: "smooth" });
  };

  const syncProgress = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    const max = slider.scrollWidth - slider.clientWidth;
    const fraction = max > 0 ? slider.scrollLeft / max : 0;
    current.current = Math.round(fraction * (COUNT - 1));
    setProgress(fraction);
  };
  useEffect(syncProgress, []);

  const { stop } = useAutoAdvance(() => goTo(current.current + 1), 4500, inView);

  const step = (by: number) => {
    goTo(current.current + by);
    stop();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  return (
    <section id="process" ref={sectionRef}>
      <div className="wrap">
        <Reveal className="top">
          <div>
            <p className="kick">Process</p>
            <h2>From idea to revenue.</h2>
          </div>
          <div className="ctl">
            <button type="button" aria-label="Previous step" onClick={() => step(-1)}>
              ←
            </button>
            <button type="button" aria-label="Next step" onClick={() => step(1)}>
              →
            </button>
          </div>
        </Reveal>
        <div
          className="sl"
          ref={sliderRef}
          tabIndex={0}
          aria-label="Steps"
          onScroll={syncProgress}
          onKeyDown={onKeyDown}
          onPointerDown={stop}
        >
          {processSteps.map(({ title, text, outcome }, i) => (
            <div className="sd" key={title}>
              <span className="n">{i + 1}</span>
              <div>
                <b>{title}</b>
                <p>{text}</p>
                <p className="get">{outcome}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="prog">
          <i style={{ width: `${SEGMENT}%`, left: `${progress * (100 - SEGMENT)}%` }}></i>
        </div>
      </div>
    </section>
  );
}
