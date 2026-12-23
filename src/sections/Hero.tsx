import { Fragment, useEffect, useRef } from "react";
import { KMark } from "../components/KMark";
import { prefersReducedMotion } from "../lib/motion";

const line1 = "We build what we'd own.".split(" ");
const line2 = "And stay long after it sells.".split(" ");

/** Words that rise in one after another; `from` continues the stagger from the previous line. */
function RisingWords({ words, from = 0 }: { words: string[]; from?: number }) {
  return words.map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="w" style={{ animationDelay: `${(from + i) * 60}ms` }}>
        {word}
      </span>
    </Fragment>
  ));
}

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<SVGPolygonElement>(null);

  // The chevron drifts away from the cursor. Written straight to the DOM so
  // pointer moves don't re-render the hero.
  useEffect(() => {
    const hero = heroRef.current;
    const chevron = chevronRef.current;
    if (!hero || !chevron || prefersReducedMotion() || !matchMedia("(pointer:fine)").matches) return;

    const follow = (event: PointerEvent) => {
      const box = hero.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      chevron.style.transform = `translate(${x * -40}px,${y * -30}px)`;
    };
    const reset = () => {
      chevron.style.transform = "";
    };
    hero.addEventListener("pointermove", follow);
    hero.addEventListener("pointerleave", reset);
    return () => {
      hero.removeEventListener("pointermove", follow);
      hero.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div className="hero" id="top" ref={heroRef}>
      <KMark className="hk" chevronRef={chevronRef} />
      <div className="in">
        <div className="wrap">
          <p className="loc">
            <i></i>Venture studio · Budapest and Delaware
          </p>
          <h1>
            <span className="l1">
              <RisingWords words={line1} />
            </span>{" "}
            <span className="l2">
              <RisingWords words={line2} from={line1.length} />
            </span>
          </h1>
          <div className="row">
            <p className="sub">
              Konatio co-founds software companies with industry experts. You bring the market. We bring the
              product team and the go-to-market, and we stay on as owners for the long run.
            </p>
            <div className="act">
              <a className="btn" href="#contact">
                Talk to us{" "}
                <svg viewBox="0 0 525 700" className="cv" aria-hidden="true">
                  <polygon
                    points="350.0,0.0 524.8,0.0 174.8,350.0 524.8,700.0 350.0,700.0 0.0,350.0"
                    fill="#E4572E"
                  />
                </svg>
              </a>
              <a href="#deal">See how the deal works</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
