import { StrictMode, type ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

/** Built pages are pre-rendered and get hydrated; the dev server starts from an empty root. */
export function mount(page: ReactNode) {
  const root = document.getElementById("root");
  if (!root) throw new Error("Missing #root element");
  const app = <StrictMode>{page}</StrictMode>;
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
