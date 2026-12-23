import { useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { K_CHEVRON_POINTS } from "../components/KMark";
import { Reveal } from "../components/Reveal";
import { offerTabs } from "../content/offer";
import { useAutoAdvance } from "../hooks/useAutoAdvance";
import { useInView } from "../hooks/useInView";

const icons: ReactNode[] = [
  <rect x="14" y="4" width="10" height="32" fill="#2340B8" />,
  <polygon points="24,4 34,4 18,20 34,36 24,36 8,20" fill="#E4572E" />,
  <>
    <rect x="4" y="4" width="8" height="32" fill="#2340B8" />
    <polygon points="26,4 34,4 20,20 34,36 26,36 12,20" fill="#E4572E" />
  </>,
];

const keySteps: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

export function Offer() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  // `run` changes on every selection, and is used as a key to restart the CSS animations.
  const [{ index, run }, setSelection] = useState({ index: 0, run: 0 });

  const select = (next: number) =>
    setSelection((current) => ({
      index: (next + offerTabs.length) % offerTabs.length,
      run: current.run + 1,
    }));
  const { stopped, stop } = useAutoAdvance(() => select(index + 1), 6000, inView);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = keySteps[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + offerTabs.length) % offerTabs.length;
    select(next);
    buttons.current[next]?.focus();
    stop();
  };

  const tab = offerTabs[index]!;

  return (
    <section id="get">
      <div className="wrap">
        <Reveal className="head">
          <p className="kick">What you get</p>
          <h2>A co-founding team that builds it, sells it, and stays.</h2>
          <p className="s">
            Most studios hand over a product. We take on both halves of the company with you, and we stay on
            as owners after it starts selling.
          </p>
        </Reveal>
        <div ref={ref} className={`tabs rv${inView ? " in" : ""}${stopped ? " paused" : ""}`}>
          <div className="tl2" role="tablist" aria-label="What you get">
            {offerTabs.map(({ label, tagline }, i) => (
              <button
                key={label}
                ref={(element) => {
                  buttons.current[i] = element;
                }}
                type="button"
                className="tb"
                role="tab"
                id={`t${i}`}
                aria-selected={i === index}
                aria-controls="pan"
                tabIndex={i === index ? 0 : -1}
                onClick={() => {
                  select(i);
                  stop();
                }}
                onKeyDown={onKeyDown}
              >
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  {icons[i]}
                </svg>
                <span>
                  <b>{label}</b>
                  <small>{tagline}</small>
                </span>
                <span className="bar">
                  <i key={run}></i>
                </span>
              </button>
            ))}
          </div>
          <div
            className="pan"
            id="pan"
            role="tabpanel"
            data-t={index}
            aria-live="polite"
            style={{ "--acc": tab.accent } as CSSProperties}
          >
            <div>
              <h3>{tab.heading}</h3>
              <p className="pd">{tab.description}</p>
              <ul key={run}>
                {tab.items.map(({ title, detail }, i) => (
                  <li key={title} style={{ animationDelay: `${i * 60}ms` }}>
                    {title}
                    <small>{detail}</small>
                  </li>
                ))}
              </ul>
            </div>
            <svg className="kv" viewBox="0 0 716 700" aria-hidden="true">
              <rect width="123.6" height="700" fill="#2340B8" />
              <polygon points={K_CHEVRON_POINTS} fill="#E4572E" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
