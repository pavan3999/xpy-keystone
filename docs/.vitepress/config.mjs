import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'en-US',
  title: 'XPY Keystone user manual',
  description: 'XPY Keystone installation, configuration, certificate management and troubleshooting guide',
  base: '/xpy-keystone/',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    siteTitle: 'XPY Keystone manual',
    nav: [
      { text: 'Getting started', link: '/' },
      { text: 'Guides', link: '/guide/installation' },
      { text: 'Troubleshooting', link: '/troubleshooting/' },
      { text: 'FAQ', link: '/faq/' },
      { text: 'Diagnostics and feedback', link: '/diagnostics' },
      { text: 'About', link: '/about' },
      { text: 'GitHub', link: 'https://github.com/YDYBXPY-x/xpy-keystone' }
    ],
    sidebar: [
      {
        text: 'Getting started',
        items: [
          { text: 'Manual home and quick navigation', link: '/' },
          { text: 'About the project and feedback', link: '/about' },
          { text: 'Preparing diagnostics', link: '/diagnostics' },
          { text: 'Install and update', link: '/guide/installation' },
          { text: 'First start and connection status', link: '/guide/first-run' }
        ]
      },
      {
        text: 'Day-to-day management',
        items: [
          { text: 'Certificates and Keybox', link: '/guide/keybox' },
          { text: 'App scope and identity binding', link: '/guide/app-scope' },
          { text: 'Backup and restore', link: '/guide/backup' }
        ]
      },
      {
        text: 'Problem solving',
        items: [
          { text: 'Troubleshooting overview', link: '/troubleshooting/' },
          { text: 'Integrity, KeyMint and SOTER', link: '/troubleshooting/integrity-and-soter' },
          { text: 'FAQ', link: '/faq/' }
        ]
      }
    ],
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Search the docs', buttonAriaLabel: 'Search the docs' },
              modal: {
                noResultsText: 'No results found',
                resetButtonTitle: 'Clear the search',
                footer: { selectText: 'select', navigateText: 'switch', closeText: 'close' }
              }
            }
          }
        }
      }
    },
    editLink: {
      pattern: 'https://github.com/YDYBXPY-x/xpy-keystone/edit/master/docs/:path',
      text: 'Edit this page on GitHub'
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/YDYBXPY-x/xpy-keystone' }],
    footer: {
      message: 'GitHub is the project home · Gitee is the download mirror for mainland China · In-module updates keep using Gitee',
      copyright: 'Documentation content follows the current release and the interface on your device.'
    }
  }
})
