import { useEffect, useState } from "react";
import { Logo } from "../components/Logo";
import { useActiveSection } from "../hooks/useActiveSection";

const links = [
  { id: "get", label: "What you get" },
  { id: "deal", label: "The deal" },
  { id: "process", label: "Process" },
  // { id: "partners", label: "Partners" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Talk to us", button: true },
];

export function Header() {
  const active = useActiveSection();
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const update = () => setPastHero(window.scrollY > hero.offsetHeight - 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={pastHero ? "sc" : undefined}>
      <div className="wrap">
        <a href="#top" aria-label="Konatio home">
          <Logo className="logo" />
        </a>
        <nav>
          {links.map(({ id, label, button }) => (
            <a
              key={id}
              href={`#${id}`}
              className={[button && "w", active === id && "on"].filter(Boolean).join(" ") || undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
