// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io

import fs from 'fs';
import {themes as prismThemes} from 'prism-react-renderer';

// Load versions.json safely (defaults to [] before the first version is created)
/** @type {string[]} */
const versions = fs.existsSync('./versions.json')
  ? JSON.parse(fs.readFileSync('./versions.json', 'utf8'))
  : [];

// Show 'Next (WIP)' in local dev (`npm start`) or when SHOW_NEXT=true; hide in production builds
const showNext =
  process.env.NODE_ENV !== 'production' || process.env.SHOW_NEXT === 'true';

// Automatically enable the top-of-page "Version: x.x.x" badge for all released versions
const versionConfigs = Object.fromEntries(
  versions.map((version) => [version, {badge: true}]),
);

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Yntraa Cloud Technical Documentation',
  tagline: 'Welcome to Yntraa Cloud! A powerful platform designed to simplify and enhance the management of your cloud and network services.\nExplore our comprehensive User Guide, helpful FAQs, and detailed Knowledge Base to streamline operations, automate tasks, and optimize your digital services.',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://yntraacloud.ai',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: '', // Usually your GitHub org/user name.
  projectName: '', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  stylesheets: [
    {
      href: 'https://googleapis.com',
      rel: 'stylesheet',
    },
  ],
  
  scripts: [
			{
			src: '/js/video-popup.js',
			defer: true,
			},
			],
			
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          includeCurrentVersion: showNext,
          versions: {
            ...versionConfigs,
            ...(showNext && {
              current: {
                label: 'Next (WIP)',
                path: 'next',
              },
            }),
          },
        },
        blog: {
          showReadingTime: true,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],

  plugins: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      docs: {
        sidebar: {
          autoCollapseCategories: true,
          hideable: true,
        },
      },
      // Replace with your project's social card
      image: 'img/social-card.png',
      navbar: {
        title: '',
        // hideOnScroll: true,
        logo: {
          alt: 'Yntraa Cloud',
          src: 'img/logo.svg',
          srcDark: 'img/logo.svg',
        },
        items: [
          // LEFT
          {
            type: 'docSidebar',
            sidebarId: 'sidebar1',
            position: 'left',
            label: 'User Manual',
          },
          {
            type: 'docSidebar',
            sidebarId: 'sidebar2',
            position: 'left',
            label: 'FAQs',
          },
          {
            type: 'docSidebar',
            sidebarId: 'sidebar3',
            position: 'left',
            label: 'Knowledge Base',
          },
          {
            type: 'docSidebar',
            sidebarId: 'sidebar4',
            position: 'left',
            label: 'Release Notes',
          },
          {
            type: 'html',
            position: 'right',
            className: 'navbar-ver-label',
            value: 'Version',
          },
          {
            type: 'docsVersionDropdown',
            position: 'right',
            className: 'navbar-ver-dropdown',
          },
          {
            type: 'dropdown',
            label: 'Resources',
            position: 'left',
            items: [
              {
                label: 'One Yotta User Guide',
                href: '/PDFs/OneYottaUserGuide.pdf',
				target: '_blank',
              },            
            ],
          },
          {
            href: 'https://yntraacloud.ai',
            label: 'Yntraa Cloud Platform',
            position: 'right',
            className: 'button button--primary',
          },
          { type: 'search', position: 'right' }, // KEEP RIGHT
        ],
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
