// @ts-check
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightLinksValidator from 'starlight-links-validator'

const repo = 'https://github.com/nhonn/nitro-view-shot'

export default defineConfig({
  site: 'https://nitro-view-shot.otterspark.xyz',
  // Docs live at /docs/page with no trailing slash, emitted as docs/page.html.
  trailingSlash: 'never',
  build: { format: 'preserve' },
  integrations: [
    starlight({
      title: 'nitro-view-shot',
      description: 'Capture NitroUI views as native images on iOS and Android.',
      logo: { src: './src/assets/logo.svg' },
      favicon: '/favicon.svg',
      social: [
        { icon: 'npm', label: 'npm', href: 'https://www.npmjs.com/package/nitro-view-shot' },
        { icon: 'github', label: 'GitHub', href: repo },
      ],
      editLink: { baseUrl: `${repo}/edit/master/website/` },
      customCss: ['@fontsource-variable/dm-sans', './src/styles/custom.css'],
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      // The design has no dark palette: the site always renders light and has no theme switch.
      components: {
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      expressiveCode: {
        themes: ['github-light'],
        useStarlightDarkModeSwitch: false,
      },
      plugins: [starlightLinksValidator()],
      sidebar: [
        { slug: 'docs', label: 'Overview' },
        {
          label: 'Get started',
          items: ['docs/getting-started/installation', 'docs/getting-started/quick-start'],
        },
        {
          label: 'Guides',
          items: [
            'docs/guides/capturing-views',
            'docs/guides/using-the-image',
            'docs/guides/platform-differences',
            'docs/guides/troubleshooting',
          ],
        },
        {
          label: 'API reference',
          items: [
            'docs/api/view-shot-view',
            'docs/api/view-shot',
            'docs/api/types',
            'docs/api/errors',
          ],
        },
        {
          label: 'Resources',
          items: [
            'docs/resources/example-app',
            'docs/resources/contributing',
            'docs/resources/changelog',
          ],
        },
      ],
    }),
  ],
})
