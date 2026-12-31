// @ts-check
/** @type {import('@docusaurus/types').I18nConfig['localeConfigs']} */
const localeConfigs = {
  "zh-Hans": {
    label: "简体中文",
    direction: "ltr",
    htmlLang: "zh-Hans",
  },
  en: {
    label: "English",
    direction: "ltr",
    htmlLang: "en",
  },
  "zh-Hant": {
    label: "繁體中文",
    direction: "ltr",
    htmlLang: "zh-Hant",
  },
  ja: {
    label: "日本語",
    direction: "ltr",
    htmlLang: "ja",
  },
  ar: {
    label: "العربية",
    direction: "rtl",
    htmlLang: "ar",
  },
  ru: {
    label: "Русский",
    direction: "ltr",
    htmlLang: "ru",
  },
  fr: {
    label: "Français",
    direction: "ltr",
    htmlLang: "fr",
  },
  es: {
    label: "Español",
    direction: "ltr",
    htmlLang: "es",
  },
  de: {
    label: "Deutsch",
    direction: "ltr",
    htmlLang: "de",
  },
  pt: {
    label: "Português",
    direction: "ltr",
    htmlLang: "pt",
  },
  ko: {
    label: "한국어",
    direction: "ltr",
    htmlLang: "ko",
  },
};

module.exports = {
  defaultLocale: "zh-Hans",
  locales: Object.keys(localeConfigs),
  path: "i18n",
  localeConfigs,
};
