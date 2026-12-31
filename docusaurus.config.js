// @ts-check
const { themes: prismThemes } = require("prism-react-renderer");
const {
  createLocaleSitemapItems,
} = require("./src/plugins/locale-sitemap-index");
const editUrl = "https://github.com/thusns/thu-wiki/tree/main/";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "THU Wiki",
  tagline: "Tsinghua University Student Network Service Team",
  url: "https://thuwiki.dev",
  baseUrl: "/",
  onBrokenLinks: "throw",
  favicon: "img/favicon.ico",

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "ignore",
    },
  },

  organizationName: "thusns",
  projectName: "thu-wiki",

  i18n: require("./config/i18n"),
  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
          editUrl,
        },
        blog: {
          editUrl,
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
        sitemap: {
          lastmod: "date",
          changefreq: "weekly",
          priority: 0.5,
          filename: "sitemap.xml",
          createSitemapItems: createLocaleSitemapItems,
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        hideOnScroll: true,
        title: "THU Wiki",
        logo: {
          alt: "THU Wiki Logo",
          src: "img/logo.svg",
        },
        items: [
          {
            type: "doc",
            docId: "intro",
            position: "left",
            label: "指南",
          },
          {
            to: "/blog",
            label: "博客",
            position: "left",
          },
          {
            to: "/chat",
            label: "Ask AI",
            position: "left",
          },

          {
            type: "localeDropdown",
            position: "right",
          },
          {
            href: "https://github.com/thusns/thu-wiki",
            position: "right",
            className: "header-github-link",
            label: "GitHub",
            "aria-label": "GitHub repository",
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "文档",
            items: [
              {
                label: "指南",
                to: "/docs/intro",
              },
            ],
          },
          {
            title: "链接",
            items: [
              {
                label: "在GitHub上开源",
                href: "https://github.com/thusns/thu-wiki",
              },
            ],
          },
          {
            title: "更多",
            items: [
              {
                label: "Blog",
                to: "/blog",
              },
              {
                label: "/thu-services",
                to: "/docs/category/thu-services",
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} THU Wiki. Built with Docusaurus.`,
      },
      giscus: {
        repo: "thusns/thuwiki-giscus",
        repoId: "R_kgDOKan1Cg",
        category: "Announcements",
        categoryId: "DIC_kwDOKan1Cs4CZxpc",
        theme: "light",
        darkTheme: "dark",
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
      algolia: {
        appId: "6EWYEL4M0G",
        apiKey: "bb452535c88de607c2cffc81a3ad6ed5",
        indexName: "thu",
        insights: true,
        contextualSearch: true,

        maxResultsPerGroup: 3,
        searchParameters: {
          hitsPerPage: 16,
        },
        searchPagePath: "search",
      },
    }),
  plugins: [
    require.resolve("./src/plugins/locale-sitemap-index"),
    [
      "@docusaurus/plugin-pwa",
      {
        debug: false,
        offlineModeActivationStrategies: [
          "appInstalled",
          "standalone",
          "queryString",
        ],
        pwaHead: [
          {
            tagName: "link",
            rel: "icon",
            href: "/img/docusaurus.png",
          },
          {
            tagName: "link",
            rel: "manifest",
            href: "/manifest.json",
          },
          {
            tagName: "meta",
            name: "theme-color",
            content: "rgb(37, 194, 160)",
          },
          {
            tagName: "meta",
            name: "apple-mobile-web-app-capable",
            content: "yes",
          },
          {
            tagName: "meta",
            name: "apple-mobile-web-app-status-bar-style",
            content: "#000",
          },
          {
            tagName: "link",
            rel: "apple-touch-icon",
            href: "/img/docusaurus.png",
          },
          {
            tagName: "link",
            rel: "mask-icon",
            href: "/img/docusaurus.png",
            color: "rgb(37, 194, 160)",
          },
          {
            tagName: "meta",
            name: "msapplication-TileImage",
            content: "/img/docusaurus.png",
          },
          {
            tagName: "meta",
            name: "msapplication-TileColor",
            content: "#000",
          },
        ],
      },
    ],
  ],
};

module.exports = config;
