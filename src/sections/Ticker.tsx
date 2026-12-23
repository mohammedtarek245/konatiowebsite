import { capabilities } from "../content/capabilities";

const items = capabilities.map((name) => <span key={name}>{name}</span>);

export function Ticker() {
  return (
    <div className="tick" aria-label="What we do">
      <div>{items}</div>
      {/* Second copy fills the gap while the first scrolls out. */}
      <div aria-hidden="true">{items}</div>
    </div>
  );
}
