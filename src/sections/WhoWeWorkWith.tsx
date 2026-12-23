import { Reveal } from "../components/Reveal";

export function WhoWeWorkWith() {
  return (
    <section id="who">
      <div className="wrap grid">
        <Reveal className="h">
          <p className="kick">Who we work with</p>
          <h2>Experts who see a problem nobody has solved yet.</h2>
        </Reveal>
        <Reveal className="txt">
          <p>
            You've spent years inside an industry. You know what customers complain about, what they already
            pay for, and what they'd pay to fix.
          </p>
          <p>
            What you don't have is a product team or a plan to reach the market. That's the half we co-found
            with you.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
