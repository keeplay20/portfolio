"use strict";

const fs = require("fs");
const path = require("path");
const {
  SITE_URL,
  person,
  featuredProjects,
  experienceBullets,
  prerenderRoutes,
} = require("./portfolio-seo.cjs");

const ROOT = path.join(__dirname, "..");
const INDEX = path.join(ROOT, "public", "index.html");
const SITEMAP = path.join(ROOT, "public", "sitemap.xml");
const PRERENDER = path.join(ROOT, "scripts", "prerender.cjs");

const LASTMOD = new Date().toISOString().slice(0, 10);

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildNoscriptHtml() {
  const projectLis = featuredProjects
    .map(
      (p) =>
        `<li><h2><a href="${SITE_URL}/projects/${p.slug}">${escapeHtml(p.name)}</a></h2>` +
        `<p>${escapeHtml(p.tagline)}</p>` +
        (p.live
          ? `<p><a href="${escapeHtml(p.live)}">Live demo</a> · <a href="${SITE_URL}/work/${p.id}">Case study</a></p>`
          : "")
    )
    .join("\n");

  const expLis = experienceBullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("\n");

  return `<main class="static-fallback" id="static-fallback">
  <header>
    <h1>${escapeHtml(person.name)}</h1>
    <p><strong>${escapeHtml(person.title)}</strong></p>
    <p>${escapeHtml(person.summary)}</p>
    <p>
      <a href="mailto:${escapeHtml(person.email)}">Email</a> ·
      <a href="${SITE_URL}${person.resumePath}">Resume</a> ·
      <a href="${escapeHtml(person.linkedin)}">LinkedIn</a> ·
      <a href="${escapeHtml(person.github)}">GitHub</a>
    </p>
  </header>
  <section aria-labelledby="static-projects">
    <h2 id="static-projects">Projects</h2>
    <ul>${projectLis}</ul>
  </section>
  <section aria-labelledby="static-experience">
    <h2 id="static-experience">Experience</h2>
    <ul>${expLis}</ul>
  </section>
  <p><a href="${SITE_URL}/simple">View full simple portfolio page</a></p>
</main>`;
}

function buildJsonLd() {
  const sameAs = [person.linkedin, person.github];
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: person.jobTitle,
    url: SITE_URL,
    email: person.email,
    sameAs,
    knowsAbout: [
      "React Native",
      "TypeScript",
      "Expo",
      "Reanimated",
      "Mobile engineering",
    ],
    worksFor: {
      "@type": "Organization",
      name: person.worksFor.name,
    },
  };
}

function buildSitemapXml() {
  const urls = prerenderRoutes.map(
    (route) =>
      `  <url>\n    <loc>${SITE_URL}${route === "/" ? "/" : route}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n  </url>`
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

function patchIndexHtml() {
  if (!fs.existsSync(INDEX)) {
    throw new Error("public/index.html not found");
  }
  let html = fs.readFileSync(INDEX, "utf8");

  const jsonLd = JSON.stringify(buildJsonLd(), null, 2);
  const jsonLdBlock = `<script type="application/ld+json">\n${jsonLd}\n</script>`;

  if (!html.includes("<!-- SEO:JSONLD:START -->")) {
    html = html.replace(
      "</head>",
      `  <!-- SEO:JSONLD:START -->\n${jsonLdBlock}\n  <!-- SEO:JSONLD:END -->\n  </head>`
    );
  } else {
    html = html.replace(
      /<!-- SEO:JSONLD:START -->[\s\S]*?<!-- SEO:JSONLD:END -->/,
      `<!-- SEO:JSONLD:START -->\n${jsonLdBlock}\n  <!-- SEO:JSONLD:END -->`
    );
  }

  const noscriptInner = buildNoscriptHtml();
  const noscriptBlock = `<noscript>\n    <style>.static-fallback{font-family:system-ui,-apple-system,sans-serif;max-width:42rem;margin:0 auto;padding:2rem 1.25rem;line-height:1.55;background:#0b0e14;color:#e8ecf2}a{color:#36e8b8}h1{font-size:1.75rem}h2{font-size:1.1rem;margin-top:1.5rem}ul{padding-left:1.1rem}</style>\n    ${noscriptInner}\n  </noscript>`;

  if (!html.includes("<!-- SEO:NOSCRIPT:START -->")) {
    html = html.replace(
      "<body>",
      `<body>\n  <!-- SEO:NOSCRIPT:START -->\n  ${noscriptBlock}\n  <!-- SEO:NOSCRIPT:END -->`
    );
  } else {
    html = html.replace(
      /<!-- SEO:NOSCRIPT:START -->[\s\S]*?<!-- SEO:NOSCRIPT:END -->/,
      `<!-- SEO:NOSCRIPT:START -->\n  ${noscriptBlock}\n  <!-- SEO:NOSCRIPT:END -->`
    );
  }

  const headReplacements = [
    [
      /<title>[^<]*<\/title>/,
      `<title>${escapeHtml(person.taglineTitle)}</title>`,
    ],
    [
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeHtml(person.metaDescription)}" />`,
    ],
    [
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
      null,
    ],
  ];

  for (const [re, next] of headReplacements) {
    if (next === null) continue;
    if (re.test(html)) html = html.replace(re, next);
    else {
      html = html.replace(
        "<title>",
        `<meta name="robots" content="index, follow, max-image-preview:large" />\n    <link rel="canonical" href="${SITE_URL}/" />\n    <title>`
      );
    }
  }

  if (!html.includes('rel="canonical"')) {
    html = html.replace(
      "<title>",
      `<link rel="canonical" href="${SITE_URL}/" />\n    <meta name="robots" content="index, follow, max-image-preview:large" />\n    <title>`
    );
  }

  const ogTitle = escapeHtml(person.taglineTitle);
  const ogDesc = escapeHtml(person.metaDescription);
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${ogTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${ogDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/,
    `<meta property="og:description" content="${ogDesc}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${ogTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${ogDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/,
    `<meta name="twitter:description" content="${ogDesc}" />`
  );

  // Strip legacy broken tails from data-URI favicon replacements ("/>…mv</text></svg>"")
  html = html.replace(
    /(?:<rect width=%22100%[\s\S]*?<\/svg>"\s*\/?>\s*)+/g,
    ""
  );

  const faviconLine = `<link rel="icon" href="%PUBLIC_URL%/favicon.svg" type="image/svg+xml" />`;
  const appleIconLine = `<link rel="apple-touch-icon" href="%PUBLIC_URL%/preview.png" />`;

  if (html.includes(faviconLine)) {
    /* already correct */
  } else if (html.match(/<link\s+rel="icon"/)) {
    html = html.replace(
      /<link\s+rel="icon"[^>]*\/>/,
      faviconLine
    );
    html = html.replace(
      /<link\s*\n\s*rel="icon"[\s\S]*?\n\s*\/>/,
      faviconLine
    );
  } else {
    html = html.replace("<meta charset", `${faviconLine}\n    <meta charset`);
  }

  if (html.includes(appleIconLine)) {
    /* already correct */
  } else if (html.match(/<link\s+rel="apple-touch-icon"/)) {
    html = html.replace(
      /<link\s+rel="apple-touch-icon"[^>]*\/>/,
      appleIconLine
    );
    html = html.replace(
      /<link\s*\n\s*rel="apple-touch-icon"[\s\S]*?\n\s*\/>/,
      appleIconLine
    );
  }
  html = html.replace(
    /<meta property="og:image:alt" content="[^"]*"\s*\/?>/,
    `<meta property="og:image:alt" content="${escapeHtml(person.name)} — React Native engineer portfolio" />`
  );
  html = html.replace(
    /<meta name="twitter:image:alt" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image:alt" content="${escapeHtml(person.name)} — React Native engineer portfolio" />`
  );
  html = html.replace(
    /<meta name="theme-color" content="[^"]*"\s*\/?>/,
    `<meta name="theme-color" content="#0b0e14" />`
  );

  fs.writeFileSync(INDEX, html, "utf8");
  console.log("[seo] patched public/index.html");
}

function patchPrerenderRoutes() {
  let src = fs.readFileSync(PRERENDER, "utf8");
  const block = `const ROUTES = ${JSON.stringify(prerenderRoutes, null, 2)};`;
  if (!/const ROUTES = \[[\s\S]*?\];/.test(src)) {
    throw new Error("prerender ROUTES block not found");
  }
  src = src.replace(/const ROUTES = \[[\s\S]*?\];/, block);
  fs.writeFileSync(PRERENDER, src, "utf8");
  console.log("[seo] updated prerender routes");
}

function main() {
  patchIndexHtml();
  fs.writeFileSync(SITEMAP, buildSitemapXml(), "utf8");
  console.log("[seo] wrote public/sitemap.xml");
  patchPrerenderRoutes();
}

main();