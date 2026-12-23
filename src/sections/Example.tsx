import { Reveal } from "../components/Reveal";
import { exampleStory } from "../content/example";

export function Example() {
  return (
    <section id="example">
      <div className="wrap">
        <Reveal>
          <p className="kick">In practice</p>
          <h2>One expert, one problem, a company that lasts.</h2>
          <p className="tag">An illustrative example, not a client story.</p>
        </Reveal>
        <Reveal className="story">
          {exampleStory.map(({ label, text }) => (
            <div key={label}>
              <small>{label}</small>
              <p>{text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
