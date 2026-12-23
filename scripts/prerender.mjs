// Writes each page's React markup into its built HTML file. Netlify needs the
// contact form to be in the HTML at deploy time, and search engines benefit too.
import { readFile, rm, writeFile } from "node:fs/promises";
import { pages } from "../.ssr/entry-server.js";

const PLACEHOLDER = "<!--app-->";

for (const [file, render] of Object.entries(pages)) {
  const url = new URL(`../dist/${file}`, import.meta.url);
  const html = await readFile(url, "utf8");
  if (!html.includes(PLACEHOLDER)) throw new Error(`${file}: missing ${PLACEHOLDER}`);
  await writeFile(
    url,
    html.replace(PLACEHOLDER, () => render()),
  );
  console.log(`prerendered ${file}`);
}
await rm(new URL("../.ssr", import.meta.url), { recursive: true });
