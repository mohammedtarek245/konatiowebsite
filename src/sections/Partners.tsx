import { KMark } from "../components/KMark";
import { Reveal } from "../components/Reveal";
import { partners } from "../content/partners";

export function Partners() {
  return (
    <section id="partners">
      <div className="wrap">
        <Reveal>
          <p className="kick">Partners</p>
          <h2>Two founders. Equal shares.</h2>
          <p className="lead">
            Every venture gets both of us: one leads the product, the other leads the market.
          </p>
        </Reveal>
        <Reveal className="duo">
          <KMark className="kf" />
          {partners.map(({ name, role, bio, photo, linkedIn }) => (
            <div className="pp" key={name}>
              <img src={photo} alt={name} />
              <div className="cap">
                <b>{name}</b>
                <span className="r">{role}</span>
                <p>{bio}</p>
                {linkedIn && (
                  <a href={linkedIn} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
