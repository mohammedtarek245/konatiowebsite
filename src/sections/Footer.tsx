import { useEffect, useState } from "react";
import { Logo } from "../components/Logo";

export function Footer() {
  // Set in the browser, so a page built last year still shows the current one.
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer>
      <div className="wrap">
        <Logo className="logo" />
        <span>Konatio · Budapest, Hungary · Delaware, USA</span>
        <span className="fl">
          <a href="/privacy.html">Privacy</a>
          <a href="mailto:info@konatio.com">info@konatio.com</a>
          <span>{year && `© ${year} Konatio`}</span>
        </span>
      </div>
    </footer>
  );
}
