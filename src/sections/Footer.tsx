import { useEffect, useState } from "react";
import { Logo } from "../components/Logo";
import { socialLinks } from "../content/social";

export function Footer() {
  // Set in the browser, so a page built last year still shows the current one.
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer>
      <div className="wrap">
        <Logo className="logo" />
        <span>Konatio · Everywhere</span>
        <span className="fl">
          <a href="/privacy.html">Privacy</a>
          <a href="mailto:info@konatio.com">info@konatio.com</a>
          <span className="social">
            {socialLinks.map(({ name, url, icon }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" role="img" aria-label={name}>
                  <path d={icon} fill="currentColor" />
                </svg>
              </a>
            ))}
          </span>
          <span>{year && `© ${year} Konatio`}</span>
        </span>
      </div>
    </footer>
  );
}
