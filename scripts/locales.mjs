import i18n from "../config/i18n.js";

export const translationLocales = i18n.locales.filter(
  (locale) => locale !== i18n.defaultLocale,
);

export const LOCALE_MAP = Object.fromEntries(
  translationLocales.map((locale) => [locale, locale === "zh-Hant" ? "zh-TW" : locale]),
);

// Check the entire batch before any script replaces localized files.
export function validateLocales(locales) {
  for (const locale of locales) {
    if (!Object.hasOwn(LOCALE_MAP, locale)) {
      throw new Error(`Unsupported locale: ${locale}`);
    }
  }
  return locales;
}
