import { useEffect, type ReactNode } from "react";
import { useInView } from "../hooks/useInView";

interface RevealProps {
  as?: "div" | "article";
  className?: string;
  onReveal?: () => void;
  children: ReactNode;
}

/** Fades its content up the first time it scrolls into view. */
export function Reveal({ as = "div", className = "", onReveal, children }: RevealProps) {
  const Tag = as as "div";
  const [ref, inView] = useInView<HTMLDivElement>();

  useEffect(() => {
    if (inView) onReveal?.();
  }, [inView, onReveal]);

  return (
    <Tag ref={ref} className={`${className} rv${inView ? " in" : ""}`.trim()}>
      {children}
    </Tag>
  );
}
