import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { build } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.resolve(rootDir, "dist");
const ssrOutDir = path.resolve(rootDir, "dist-ssr-temp");

const ROUTES_TO_PRERENDER = [
  { url: "/quran", outFile: "quran/index.html" },
  { url: "/quran/privacy", outFile: "quran/privacy/index.html" },
  { url: "/quran/toc", outFile: "quran/toc/index.html" },
  { url: "/quran/terms", outFile: "quran/terms/index.html" },
];

function buildCleanQuranHtml(baseHtml, appHtml, helmet) {
  let html = baseHtml;

  // Strip main portfolio SEO tags, favicon, and Person JSON-LD so /quran pages are 100% standalone
  html = html.replace(/<title>[\s\S]*?<\/title>/gi, "");
  html = html.replace(
    /<meta\s+(?:name|property)="(?:title|description|keywords|author|og:[^"]+|twitter:[^"]+)"[^>]*>/gi,
    ""
  );
  html = html.replace(/<link\s+rel="icon"[^>]*>/gi, "");
  html = html.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/gi,
    ""
  );

  const headTags = [
    helmet?.title?.toString() || "",
    helmet?.meta?.toString() || "",
    helmet?.link?.toString() || "",
  ]
    .filter(Boolean)
    .join("\n  ");

  // Inject Quran page metadata right before </head>
  html = html.replace("</head>", `  ${headTags}\n</head>`);

  // Inject static SSR markup into #root so crawlers (Google Play Store) read full HTML without JS
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );

  // Clean up excessive blank lines in <head>
  html = html.replace(/\n{3,}/g, "\n\n");
  return html;
}

async function prerenderQuranPages() {
  console.log("Building SSR bundle for /quran static pre-rendering...");

  await build({
    root: rootDir,
    logLevel: "warn",
    build: {
      ssr: "src/entry-quran-ssr.jsx",
      outDir: ssrOutDir,
      emptyOutDir: true,
    },
    ssr: {
      noExternal: ["react-helmet-async"],
    },
  });

  try {
    const ssrEntryPath = path.join(ssrOutDir, "entry-quran-ssr.js");
    const { renderQuranRoute } = await import(pathToFileURL(ssrEntryPath).href);
    const templateHtml = fs.readFileSync(
      path.join(distDir, "index.html"),
      "utf-8"
    );

    for (const route of ROUTES_TO_PRERENDER) {
      const { appHtml, helmet } = renderQuranRoute(route.url);
      const finalHtml = buildCleanQuranHtml(templateHtml, appHtml, helmet);
      const targetPath = path.join(distDir, route.outFile);
      fs.mkdirSync(path.dirname(targetPath), { recursive: true });
      fs.writeFileSync(targetPath, finalHtml, "utf-8");
      console.log(`Pre-rendered static HTML: dist/${route.outFile}`);
    }
  } finally {
    fs.rmSync(ssrOutDir, { recursive: true, force: true });
  }
}

prerenderQuranPages().catch((err) => {
  console.error("Failed to pre-render /quran pages:", err);
  process.exit(1);
});
