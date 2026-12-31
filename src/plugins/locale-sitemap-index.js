const fs = require("node:fs/promises");
const path = require("node:path");

/**
 * DocSearch only reads /sitemap.xml. Expand the default build once and leave
 * Docusaurus's individual localized sitemaps untouched.
 * @type {NonNullable<import('@docusaurus/plugin-sitemap').Options['createSitemapItems']>}
 */
async function createLocaleSitemapItems({ defaultCreateSitemapItems, ...params }) {
  const items = await defaultCreateSitemapItems(params);
  const { defaultLocale, locales } = params.siteConfig.i18n;
  const current = process.env.DOCUSAURUS_CURRENT_LOCALE;
  if (current && current !== defaultLocale) {
    return items;
  }

  const origin = new URL(params.siteConfig.url).origin;
  const prefixes = new Set(locales.filter((locale) => locale !== defaultLocale));
  const unique = new Map();
  for (const item of items) {
    const url = new URL(item.url, origin);
    if (url.origin === origin) {
      unique.set(url.href, item);
    }
  }

  const result = [...unique.values()];
  for (const [url, item] of unique) {
    const suffix = url.slice(origin.length);
    if (prefixes.has(suffix.split("/", 2)[1])) {
      continue;
    }
    for (const locale of prefixes) {
      const localized = `${origin}/${locale}${suffix}`;
      if (!unique.has(localized)) {
        result.push({ ...item, url: localized });
      }
    }
  }
  return result;
}

/** Writes a sitemap index covering every Docusaurus locale after the default-locale build. */
function localeSitemapIndexPlugin(context) {
  return {
    name: "locale-sitemap-index",
    async postBuild({ outDir }) {
      const { defaultLocale, locales } = context.siteConfig.i18n;
      if (context.i18n.currentLocale !== defaultLocale) {
        return;
      }

      const origin = context.siteConfig.url.replace(/\/$/, "");
      const entries = locales
        .map((locale) => {
          const loc =
            locale === defaultLocale
              ? `${origin}/sitemap.xml`
              : `${origin}/${locale}/sitemap.xml`;
          return `  <sitemap>\n    <loc>${loc}</loc>\n  </sitemap>`;
        })
        .join("\n");

      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</sitemapindex>
`;
      await fs.writeFile(path.join(outDir, "sitemap-index.xml"), xml);
    },
  };
}

module.exports = Object.assign(localeSitemapIndexPlugin, { createLocaleSitemapItems });
