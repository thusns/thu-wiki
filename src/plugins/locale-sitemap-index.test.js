const { test, expect, afterEach } = require("bun:test");
const { createLocaleSitemapItems } = require("./locale-sitemap-index");
const i18n = require("../../config/i18n");

const origin = "https://thuwiki.dev";
const previousLocale = process.env.DOCUSAURUS_CURRENT_LOCALE;

afterEach(() => {
  if (previousLocale === undefined) {
    delete process.env.DOCUSAURUS_CURRENT_LOCALE;
  } else {
    process.env.DOCUSAURUS_CURRENT_LOCALE = previousLocale;
  }
});

function generate(locale, items) {
  process.env.DOCUSAURUS_CURRENT_LOCALE = locale;
  return createLocaleSitemapItems({
    siteConfig: { url: origin, i18n },
    routes: [],
    defaultCreateSitemapItems: async () => items,
  });
}

test("root sitemap contains each locale and route once", async () => {
  const doc = { url: origin + "/docs/清华", priority: 0.5 };
  const localized = { url: origin + "/en/docs/清华", priority: 1 };
  const items = await generate(i18n.defaultLocale, [
    { url: origin + "/" },
    doc,
    { ...doc, url: encodeURI(doc.url) },
    localized,
    { url: origin + ".example.org/unrelated" },
  ]);

  const urls = items.map((item) => new URL(item.url).href);
  expect(items).toHaveLength(2 * i18n.locales.length);
  for (const locale of i18n.locales) {
    const base = locale === i18n.defaultLocale ? origin : origin + "/" + locale;
    expect(urls).toContain(base + "/");
    expect(urls).toContain(encodeURI(base + "/docs/清华"));
  }
  expect(items).toContainEqual(localized);
});

test("localized sitemaps stay scoped to their own locale", async () => {
  const items = [{ url: origin + "/ja/docs/intro" }];
  expect(await generate("ja", items)).toEqual(items);
});
