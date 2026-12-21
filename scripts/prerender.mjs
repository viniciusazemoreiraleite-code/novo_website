import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

const SITE_URL = "https://viniciusazeredo.vercel.app";

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function replaceMeta(html, attrName, attrValue, newContent) {
  const escaped = escapeHtmlAttr(newContent);
  const regex = new RegExp(
    `(<meta\\s+[^>]*${attrName}="${attrValue}"[^>]*content=")([^"]*)("[^>]*>)`,
    "i"
  );
  if (regex.test(html)) {
    return html.replace(regex, `$1${escaped}$3`);
  }
  const reverseRegex = new RegExp(
    `(<meta\\s+[^>]*content=")([^"]*)("[^>]*${attrName}="${attrValue}"[^>]*>)`,
    "i"
  );
  return html.replace(reverseRegex, `$1${escaped}$3`);
}

function buildCaseJsonLd(work, profile) {
  const url = `${SITE_URL}/case/${work.slug}`;
  const image = `${SITE_URL}${encodeURI(work.image)}`;

  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: profile.name,
          jobTitle: "Product Designer",
          url: `${SITE_URL}/`,
          sameAs: [profile.linkedin, profile.behance],
        },
        {
          "@type": "Article",
          "@id": `${url}#article`,
          headline: work.headline,
          name: `${work.title} | ${profile.name}`,
          description: work.lead,
          url,
          inLanguage: "pt-BR",
          image,
          author: { "@id": `${SITE_URL}/#person` },
          publisher: { "@id": `${SITE_URL}/#person` },
          dateModified: "2026-12-21",
          keywords: work.deliverables.join(", "),
          about: work.category,
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumb`,
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${SITE_URL}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: work.title,
              item: url,
            },
          ],
        },
      ],
    },
    null,
    2
  );
}

function injectAppHtml(template, appHtml) {
  let out = template.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );
  out = out.replace(/<noscript>\s*<header>[\s\S]*?<\/noscript>/i, "");
  return out;
}

async function run() {
  const templatePath = path.join(distDir, "index.html");
  const template = fs.readFileSync(templatePath, "utf-8");

  const ssrEntryUrl = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;
  const { render, SELECTED_WORKS, PROFILE } = await import(ssrEntryUrl);

  const homeAppHtml = render("/");
  const homeHtml = injectAppHtml(template, homeAppHtml);
  fs.writeFileSync(templatePath, homeHtml, "utf-8");
  console.log("Prerendered / -> dist/index.html");

  const caseDir = path.join(distDir, "case");
  fs.mkdirSync(caseDir, { recursive: true });

  for (const work of SELECTED_WORKS) {
    const route = `/case/${work.slug}`;
    const url = `${SITE_URL}${route}`;
    const title = `${work.title} | ${PROFILE.name}`;
    const description = work.lead;
    const image = `${SITE_URL}${encodeURI(work.image)}`;

    let pageHtml = template;
    pageHtml = pageHtml.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtmlAttr(title)}</title>`
    );
    pageHtml = pageHtml.replace(
      /(<link\s+rel="canonical"\s+href=")([^"]*)(")/i,
      `$1${escapeHtmlAttr(url)}$3`
    );

    pageHtml = replaceMeta(pageHtml, "name", "description", description);
    pageHtml = replaceMeta(pageHtml, "property", "og:type", "article");
    pageHtml = replaceMeta(pageHtml, "property", "og:url", url);
    pageHtml = replaceMeta(pageHtml, "property", "og:title", title);
    pageHtml = replaceMeta(pageHtml, "property", "og:description", description);
    pageHtml = replaceMeta(pageHtml, "property", "og:image", image);
    pageHtml = replaceMeta(pageHtml, "property", "og:image:secure_url", image);
    pageHtml = replaceMeta(pageHtml, "property", "og:image:alt", work.imageAlt);
    pageHtml = replaceMeta(pageHtml, "name", "twitter:title", title);
    pageHtml = replaceMeta(pageHtml, "name", "twitter:description", description);
    pageHtml = replaceMeta(pageHtml, "name", "twitter:image", image);
    pageHtml = replaceMeta(pageHtml, "name", "twitter:image:alt", work.imageAlt);

    const caseJsonLd = buildCaseJsonLd(work, PROFILE);
    pageHtml = pageHtml.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json">\n${caseJsonLd}\n    </script>`
    );

    const appHtml = render(route);
    pageHtml = injectAppHtml(pageHtml, appHtml);

    const outPath = path.join(caseDir, `${work.slug}.html`);
    fs.writeFileSync(outPath, pageHtml, "utf-8");
    console.log(`Prerendered ${route} -> dist/case/${work.slug}.html`);
  }

  let notFoundHtml = template;
  const notFoundTitle = `Página não encontrada (404) | ${PROFILE.name}`;
  const notFoundDesc =
    "A página solicitada não foi encontrada no portfólio de Vinícius Azeredo.";
  notFoundHtml = notFoundHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlAttr(notFoundTitle)}</title>`
  );
  notFoundHtml = replaceMeta(notFoundHtml, "name", "description", notFoundDesc);
  notFoundHtml = replaceMeta(notFoundHtml, "property", "og:title", notFoundTitle);
  notFoundHtml = replaceMeta(notFoundHtml, "property", "og:description", notFoundDesc);
  notFoundHtml = replaceMeta(notFoundHtml, "name", "twitter:title", notFoundTitle);
  notFoundHtml = replaceMeta(notFoundHtml, "name", "twitter:description", notFoundDesc);
  notFoundHtml = injectAppHtml(notFoundHtml, render("/404"));
  fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf-8");
  console.log("Prerendered /404 -> dist/404.html");

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log("Cleaned up dist-ssr/");
}

run().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
