import type { SidebarsConfig } from '@docusaurus/plugin-content-docs'

// Non-collapsible level-1 categories render as small uppercase section labels (src/css/custom.css).
const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Get started',
      collapsible: false,
      items: ['getting-started/installation', 'getting-started/quick-start'],
    },
    {
      type: 'category',
      label: 'Guides',
      collapsible: false,
      items: [
        'guides/capturing-views',
        'guides/using-the-image',
        'guides/platform-differences',
        'guides/troubleshooting',
      ],
    },
    {
      type: 'category',
      label: 'API reference',
      collapsible: false,
      items: ['api/view-shot-view', 'api/view-shot', 'api/types', 'api/errors'],
    },
    {
      type: 'category',
      label: 'Resources',
      collapsible: false,
      items: ['resources/example-app', 'resources/contributing', 'resources/changelog'],
    },
  ],
}

export default sidebars
