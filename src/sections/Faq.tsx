import { Reveal } from "../components/Reveal";
import { faqs } from "../content/faq";

export function Faq() {
  return (
    <section id="faq">
      <div className="wrap faq">
        <Reveal>
          <p className="kick">FAQ</p>
          <h2>Questions founders ask.</h2>
        </Reveal>
        <Reveal>
          {faqs.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
