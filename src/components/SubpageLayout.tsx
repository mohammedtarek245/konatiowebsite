import type { ReactNode } from "react";
import { Logo } from "./Logo";

export function SubpageLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header>
        <a href="/" aria-label="Konatio home">
          <Logo
            style={{ height: 24, width: "auto", display: "block" }}
            barColor="#2340B8"
            textColor="#11151C"
          />
        </a>
        <a href="/">Back to the site</a>
      </header>
      <main>{children}</main>
      <footer>
        Konatio · Budapest, Hungary · Delaware, USA · <a href="mailto:info@konatio.com">info@konatio.com</a>
      </footer>
    </>
  );
}
