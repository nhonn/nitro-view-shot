import type * as Preset from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'
import { themes as prismThemes } from 'prism-react-renderer'

const repo = 'https://github.com/nhonn/nitro-view-shot'
const npm = 'https://www.npmjs.com/package/nitro-view-shot'
const site = 'https://nitro-view-shot.otterspark.xyz'
const description =
  'Capture any NitroUI view as a native image (screenshot) on iOS and Android, then encode it to PNG, JPEG, base64 or raw pixels. A Swift and Kotlin Nitro module, like react-native-view-shot for NitroUI.'

const config: Config = {
  title: 'nitro-view-shot',
  tagline: 'Capture NitroUI views as native images on iOS and Android.',
  favicon: 'img/logo.svg',

  url: site,
  baseUrl: '/',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },

  future: {
    v4: true,
    // Everything `faster: true` enables, minus swcHtmlMinimizer: @swc/html's
    // native binding fails to load in Cloudflare Pages builds.
    faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: false,
      lightningCssMinimizer: true,
      mdxCrossCompilerCache: true,
      rspackBundler: true,
      rspackPersistentCache: true,
      ssgWorkerThreads: true,
      gitEagerVcs: true,
    },
  },

  // Structured data so search engines and AI answer engines identify the package.
  headTags: [
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: 'nitro-view-shot',
        description,
        url: site,
        codeRepository: repo,
        programmingLanguage: ['TypeScript', 'Swift', 'Kotlin'],
        runtimePlatform: ['iOS', 'Android', 'NitroUI'],
        license: 'https://opensource.org/licenses/MIT',
        author: { '@type': 'Person', name: 'Noah Nguyen' },
      }),
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: `${repo}/tree/master/website/`,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    metadata: [
      { name: 'description', content: description },
      {
        name: 'keywords',
        content:
          'nitro-view-shot, NitroUI, nitro-ui, Nitro modules, view shot, react-native-view-shot alternative, screenshot, snapshot, capture view, view to image, PNG, JPEG, iOS, Android, Swift, Kotlin',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'nitro-view-shot' },
      { name: 'twitter:card', content: 'summary' },
    ],
    // The MiniMax design has no dark palette; enable the switch only after adding dark tokens.
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    announcementBar: {
      id: 'release-0-2-0',
      content:
        'nitro-view-shot 0.2.0 is out. <a href="/docs/resources/changelog">Read the changelog</a>',
      isCloseable: true,
    },
    navbar: {
      title: 'nitro-view-shot',
      logo: { alt: 'nitro-view-shot', src: 'img/logo.svg' },
      items: [
        { type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs' },
        { to: '/docs/guides/capturing-views', position: 'left', label: 'Guides' },
        { to: '/docs/api/view-shot-view', position: 'left', label: 'API' },
        { to: '/docs/resources/changelog', position: 'left', label: 'Changelog' },
        { href: npm, position: 'right', label: 'npm' },
        // `navbar-cta` renders as the black pill (src/css/custom.css).
        { href: repo, position: 'right', label: 'GitHub', className: 'navbar-cta' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get started',
          items: [
            { label: 'Overview', to: '/docs' },
            { label: 'Installation', to: '/docs/getting-started/installation' },
            { label: 'Quick start', to: '/docs/getting-started/quick-start' },
          ],
        },
        {
          title: 'Reference',
          items: [
            { label: 'ViewShotView', to: '/docs/api/view-shot-view' },
            { label: 'ViewShot', to: '/docs/api/view-shot' },
            { label: 'Errors', to: '/docs/api/errors' },
          ],
        },
        {
          title: 'Project',
          items: [
            { label: 'GitHub', href: repo },
            { label: 'npm', href: npm },
            { label: 'Report an issue', href: `${repo}/issues/new/choose` },
          ],
        },
      ],
      copyright: `MIT License · Copyright © ${new Date().getFullYear()} Noah Nguyen · Part of <a href="https://oss.otterspark.xyz/">OtterSpark OSS</a>`,
    },
    prism: {
      theme: prismThemes.github,
      additionalLanguages: ['bash', 'diff'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  } satisfies Preset.ThemeConfig,
}

export default config
