// The last step of `npm run build`. Writes each page's finished HTML into dist/, so search
// engines and link previews get its words, title and address without running any scripts.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { text } from "node:stream/consumers";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "../src/App";
import { BASE_GROUND, apps } from "../src/constants/site";

const template = readFileSync("dist/index.html", "utf8");

// Project pages load their own code and styles; name them early so the page never shows unstyled.
const projectAssets = readdirSync("dist/assets")
  .filter((name) => name.startsWith("ProjectPage-"))
  .map((name) =>
    name.endsWith(".css")
      ? `<link rel="stylesheet" crossorigin href="/assets/${name}">`
      : `<link rel="modulepreload" crossorigin href="/assets/${name}">`
  )
  .join("");

const write = async (path, file, assets, ground = BASE_GROUND, dark = false) => {
  const { prelude } = await prerenderToNodeStream(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
    { progressiveChunkSize: Infinity } // keeps long pages in one piece instead of moving parts in by script
  );
  const html = await text(prelude);
  const start = html.indexOf("<!--$-->"); // head tags come first, then the page itself
  const head = html.slice(0, start);
  const body = html.slice(start);
  if (start < 0 || !head.includes("<title>") || !body.includes("<h1")) {
    throw new Error(`${path} came out empty`); // stop the build rather than publish a blank page
  }

  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(
    file,
    template
      .replace("<html ", () => `<html style="--ground:${ground}" ${dark ? "data-dark " : ""}`)
      .replaceAll(BASE_GROUND, () => ground)
      .replace("</head>", () => `${assets}${head}</head>`)
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
  );
  console.log(`${file} ${Math.round(body.length / 1024)} kB`);
};

// Not a top-level await: the project page's code imports from this file, so it would wait for itself.
const writeAll = async () => {
  await write("/", "dist/index.html", "");
  await write("/404", "dist/404.html", projectAssets);
  for (const { slug, ground, dark } of apps) {
    await write(`/projects/${slug}`, `dist/projects/${slug}/index.html`, projectAssets, ground, dark);
  }
};
writeAll();
