import { Reveal } from "../components/Reveal";
import { LeadForm } from "./LeadForm";

export function Contact() {
  return (
    <section id="contact">
      <div className="wrap cgrid">
        <Reveal>
          <p className="kick">Contact</p>
          <h2>Tell us what you'd build.</h2>
          <p className="t">
            A few lines is enough. Both partners read every message, and you'll get a clear yes or no, with
            the reason.
          </p>
          <div className="alt">
            Prefer email?
            <a href="mailto:info@konatio.com?subject=Venture%20idea">info@konatio.com</a>
          </div>
        </Reveal>
        <LeadForm />
      </div>
    </section>
  );
}
