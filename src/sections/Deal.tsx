import { useCallback, useEffect, useState } from "react";
import { Reveal } from "../components/Reveal";
import { prefersReducedMotion } from "../lib/motion";

const stages = ["Idea", "Validation", "Build", "Launch", "10 paying", "Growth"];

function CustomerDots({ active }: { active: boolean }) {
  const [filled, setFilled] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion()) {
      setFilled(10);
      return;
    }
    const timers = Array.from({ length: 10 }, (_, i) => setTimeout(() => setFilled(i + 1), 300 + i * 140));
    return () => timers.forEach(clearTimeout);
  }, [active]);

  return (
    <div className="dots">
      {Array.from({ length: 10 }, (_, i) => (
        <i key={i} className={i < filled ? "on" : undefined}></i>
      ))}
      <span className="inf">and beyond</span>
    </div>
  );
}

export function Deal() {
  const [cardsSeen, setCardsSeen] = useState(false);
  const onCardReveal = useCallback(() => setCardsSeen(true), []);

  return (
    <section id="deal">
      <div className="wrap">
        <Reveal className="head">
          <p className="kick">The deal</p>
          <h2>You pay less. We share the risk. We never just hand it over.</h2>
          <p className="s">
            Three parts, agreed in writing before any work starts. The exact numbers depend on the venture.
          </p>
        </Reveal>
        <div className={`dc${cardsSeen ? " in" : ""}`}>
          <Reveal as="article" onReveal={onCardReveal}>
            <div className="vis">
              <div className="bars">
                <div className="a">
                  Typical agency, up front<i></i>
                </div>
                <div className="k">
                  Konatio fee<i></i>
                </div>
              </div>
            </div>
            <div>
              <small>You pay</small>
              <b>A reduced fee</b>
            </div>
            <p>
              Well below an agency's price for the same build. It covers part of our cost, not our profit.
            </p>
          </Reveal>
          <Reveal as="article" onReveal={onCardReveal}>
            <div className="vis">
              <svg className="pie" viewBox="0 0 42 42" aria-hidden="true">
                <circle
                  cx="21"
                  cy="21"
                  r="15.915"
                  fill="none"
                  stroke="rgba(255,255,255,.22)"
                  strokeWidth="10"
                />
                <circle
                  className="sl"
                  cx="21"
                  cy="21"
                  r="15.915"
                  fill="none"
                  stroke="#E4572E"
                  strokeWidth="10"
                  transform="rotate(-90 21 21)"
                  pathLength="100"
                />
              </svg>
            </div>
            <div>
              <small>We take</small>
              <b>A share of the company</b>
            </div>
            <p>Our real return comes from the company doing well. If it doesn't, we lose too.</p>
          </Reveal>
          <Reveal as="article" onReveal={onCardReveal}>
            <div className="vis">
              <CustomerDots active={cardsSeen} />
            </div>
            <div>
              <small>We commit</small>
              <b>For the long run</b>
            </div>
            <p>
              Ten customers paying full price within six months of launch is our first milestone. After that
              we stay as owners: product, growth, hiring and the next round.
            </p>
          </Reveal>
        </div>
        <p className="note">Bars and slice are illustrative. Your fee and our share are set per venture.</p>
        <Reveal className="tl">
          <h3>Where the work stops. And where it doesn't.</h3>
          <div className="track">
            <div className="stg">
              {stages.map((stage) => (
                <span key={stage}>{stage}</span>
              ))}
            </div>
            <div className="row2">
              <em>Agency</em>
              <div className="ln ag">
                <i></i>
              </div>
            </div>
            <div className="row2">
              <em>Konatio</em>
              <div className="ln ko">
                <i></i>
                <span className="ms"></span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
