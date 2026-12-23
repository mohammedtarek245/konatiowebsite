import { StrictMode, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { ThanksPage } from "./pages/ThanksPage";

const render = (page: ReactNode) => () => renderToString(<StrictMode>{page}</StrictMode>);

/** Built HTML file -> its markup. Used by scripts/prerender.mjs. */
export const pages = {
  "index.html": render(<HomePage />),
  "privacy.html": render(<PrivacyPage />),
  "thanks.html": render(<ThanksPage />),
  "404.html": render(<NotFoundPage />),
};
