// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'PlanoBase',
  tagline: 'Organiza os teus estudos. Planeia o teu sucesso.',
  favicon: 'img/planobase-logo.svg',

  future: {
    v4: true,
  },

  // Configuração do GitHub Pages
  url: 'https://melissa-cotrim.github.io',
  baseUrl: '/PlanoBase-site/',

  organizationName: 'Melissa-cotrim',
  projectName: 'PlanoBase-site',

  onBrokenLinks: 'throw',

  // Idioma do website
  i18n: {
    defaultLocale: 'pt-PT',
    locales: ['pt-PT'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl:
            'https://github.com/Melissa-cotrim/PlanoBase-site/tree/main/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl:
            'https://github.com/Melissa-cotrim/PlanoBase-site/tree/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',

      colorMode: {
        respectPrefersColorScheme: true,
      },

      // Barra de navegação
      navbar: {
        title: 'PlanoBase',
        logo: {
          alt: 'Logótipo PlanoBase',
          src: 'img/planobase-logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Documentação',
          },
          {
            to: '/sobre',
            label: 'Sobre',
            position: 'left',
          },
          {
            to: '/blog',
            label: 'Blog',
            position: 'left',
          },
          {
            href: 'https://github.com/Melissa-cotrim/PlanoBase',
            label: 'Aplicação',
            position: 'right',
          },
          {
            href: 'https://github.com/Melissa-cotrim/PlanoBase-site',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },

      // Rodapé do website
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentação',
            items: [
              {
                label: 'Guia do utilizador',
                to: '/docs/intro',
              },
            ],
          },
          {
            title: 'Projeto',
            items: [
              {
                label: 'Código-fonte da aplicação',
                href: 'https://github.com/Melissa-cotrim/PlanoBase',
              },
              {
                label: 'Repositório do website',
                href: 'https://github.com/Melissa-cotrim/PlanoBase-site',
              },
            ],
          },
          {
            title: 'Contexto académico',
            items: [
              {
                label: 'Universidade do Algarve',
                href: 'https://www.ualg.pt/',
              },
              {
                label: 'Blog do projeto',
                to: '/blog',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} PlanoBase. CTeSP em Sistemas e Tecnologias de Informação — Universidade do Algarve. Desenvolvido com Docusaurus.`,
      },

      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;