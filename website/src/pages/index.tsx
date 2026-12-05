// Marketing homepage in the MiniMax layout: hero, vibrant product matrix, white feature tiles,
// tabbed code showcase, stats strip, coral promo card. Replace every {{...}} and the content arrays
// with facts from the project; every claim must be checkable in its README or source.
import { useState, type ReactNode } from 'react'
import { clsx } from 'clsx'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import CodeBlock from '@theme/CodeBlock'
import Layout from '@theme/Layout'

import styles from './index.module.css'

const installCommand = 'bun add nitro-view-shot'

function CopyIcon({ copied }: { copied: boolean }) {
  return copied ? (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <rect
        x="8"
        y="8"
        width="12"
        height="12"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function InstallPill() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(installCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <div className={styles.install}>
      <span className={styles.installPrompt}>$</span>
      <code>{installCommand}</code>
      <button
        type="button"
        className={styles.iconButton}
        onClick={copy}
        aria-label="Copy install command"
      >
        <CopyIcon copied={copied} />
      </button>
    </div>
  )
}

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroMeta}>
        <span className={styles.badgeNew}>v0.1.0</span>
        <span>A Nitro module for NitroUI on iOS and Android</span>
      </div>
      {/* 80px display, -2px tracking: keep it to two short lines. */}
      <h1 className={styles.heroTitle}>
        Capture views
        <br />
        as native images.
      </h1>
      <p className={styles.heroSubtitle}>
        Wrap NitroUI content in a ViewShotView, call capture(), and get a native Image at the
        display's pixel density, drawn by Swift and Kotlin.
      </p>
      <div className={styles.heroActions}>
        <Link className={styles.buttonPrimary} to="/docs/getting-started/quick-start">
          Get started
        </Link>
        <Link className={styles.buttonSecondary} to="/docs/api/view-shot-view">
          API reference
        </Link>
      </div>
      <InstallPill />
    </header>
  )
}

interface ProductCard {
  tone: 'coral' | 'blue' | 'magenta' | 'dark'
  eyebrow: string
  /** Short: ~16 characters per line at 32px in a 280px card. Long identifiers go in the eyebrow. */
  title: string
  tagline: string
  to: string
  /** Big 44px mark at the card bottom: a short word or number such as "iOS 16+". */
  mark: string
}

const products: ProductCard[] = [
  {
    tone: 'coral',
    eyebrow: 'ViewShotView',
    title: 'Wrap and capture',
    tagline: 'A View whose ref captures what it renders.',
    to: '/docs/api/view-shot-view',
    mark: 'ref',
  },
  {
    tone: 'blue',
    eyebrow: 'ViewShot.capture',
    title: 'Any mounted View',
    tagline: 'Pass a ViewRef you already hold.',
    to: '/docs/api/view-shot',
    mark: 'ViewRef',
  },
  {
    tone: 'magenta',
    eyebrow: 'Swift · UIKit',
    title: 'Native on iOS',
    tagline: 'drawHierarchy at the display scale, in 8-bit sRGB.',
    to: '/docs/guides/platform-differences',
    mark: 'iOS 16+',
  },
  {
    tone: 'dark',
    eyebrow: 'Kotlin · hardware canvas',
    title: 'Native on Android',
    tagline: 'Pixels copied off the JavaScript thread.',
    to: '/docs/guides/platform-differences',
    mark: 'API 26+',
  },
]

function ProductMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Two ways to capture</h2>
        <p className={styles.sectionSubtitle}>
          Wrap the content you own, or capture any NitroUI View you hold a ref to. Both resolve to
          the same Image.
        </p>
      </div>
      <div className={styles.productMatrix}>
        {products.map((product) => (
          <Link
            key={product.title}
            to={product.to}
            className={clsx(styles.productCard, styles[product.tone])}
          >
            <span className={styles.cardEyebrow}>{product.eyebrow}</span>
            <h3 className={styles.cardTitle}>{product.title}</h3>
            <p className={styles.cardTagline}>{product.tagline}</p>
            <div className={styles.cardMark}>
              <span className={styles.cardMarkText}>{product.mark}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

const iconProps = {
  viewBox: '0 0 24 24',
  width: 28,
  height: 28,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

/** Line icons for feature tiles; pick per feature. */
const icons = {
  user: (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
    </svg>
  ),
  lock: (
    <svg {...iconProps}>
      <rect x="4" y="10" width="16" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  ),
  server: (
    <svg {...iconProps}>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </svg>
  ),
  refresh: (
    <svg {...iconProps}>
      <path d="M20 12a8 8 0 1 1-2.3-5.6" />
      <path d="M20 4v4h-4" />
    </svg>
  ),
  shield: (
    <svg {...iconProps}>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  warning: (
    <svg {...iconProps}>
      <path d="M12 3l9.5 17h-19z" />
      <path d="M12 10v4M12 17.5h.01" />
    </svg>
  ),
  minus: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8" />
    </svg>
  ),
  pill: (
    <svg {...iconProps}>
      <rect x="3" y="8" width="18" height="8" rx="4" />
      <path d="M8 12h8" />
    </svg>
  ),
}

interface Feature {
  title: string
  description: string
  to: string
  icon: keyof typeof icons
}

// 4 or 8 tiles: the grid is 4 columns on desktop, 2 on tablet, 1 on phones.
const features: Feature[] = [
  {
    title: 'Pixel density',
    description:
      "Renders at the display's scale; width and height are in pixels on both platforms.",
    to: '/docs/guides/capturing-views#size-and-color',
    icon: 'refresh',
  },
  {
    title: 'Subtree only',
    description: 'Views drawn over the target are left out; parts scrolled out of sight are kept.',
    to: '/docs/guides/capturing-views#what-ends-up-in-the-image',
    icon: 'minus',
  },
  {
    title: 'Clipping and shadows',
    description: "The view's rounded clipping applies, and box shadows render natively.",
    to: '/docs/guides/platform-differences',
    icon: 'shield',
  },
  {
    title: 'Clear rejections',
    description: 'Empty or unmounted views reject with a fixed, documented message.',
    to: '/docs/api/errors',
    icon: 'warning',
  },
]

function FeatureMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>What a capture includes</h2>
        <p className={styles.sectionSubtitle}>
          The same behavior on iOS and Android, pinned by native tests that read pixel colors.
        </p>
      </div>
      <div className={styles.featureGrid}>
        {features.map((feature) => (
          <Link key={feature.title} to={feature.to} className={styles.featureTile}>
            <div className={styles.featureIcon}>{icons[feature.icon]}</div>
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.featureDescription}>{feature.description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

// Keep lines under ~80 characters: the code pane is ~640px wide on desktop.
const samples = [
  {
    id: 'quick',
    label: 'ViewShotView',
    code: `const shot = useRef<ViewShotViewRef>(null)

<ViewShotView ref={shot} style={{ background: 'white' }}>
  <Text>Captured content</Text>
</ViewShotView>

const image = await shot.current?.capture()
const png = await image?.toEncodedImageDataAsync('png')`,
  },
  {
    id: 'advanced',
    label: 'ViewShot.capture',
    code: `const ref = useRef<ViewRef>(null)
// <View ref={ref}>…</View>

const view = ref.current
if (view != null) {
  const image = await ViewShot.capture(view)
  console.log(image.width, image.height) // pixels
}`,
  },
  {
    id: 'errors',
    label: 'Errors',
    code: `try {
  const image = await shot.current?.capture()
} catch (error) {
  // 'ViewShotView is not mounted.'
  // 'Cannot capture a view with an empty size.'
}`,
  },
]

function CodeShowcase() {
  const [active, setActive] = useState(samples[0].id)
  const sample = samples.find((s) => s.id === active) ?? samples[0]
  return (
    <section className={styles.section}>
      <div className={styles.showcase}>
        <div className={styles.showcaseText}>
          <h2 className={styles.sectionTitle}>One call, one Image</h2>
          <p className={styles.sectionSubtitle}>
            The result is a nitro-ui-renderer Image: show it, encode it as PNG or JPEG, save it, or
            read its pixels.
          </p>
          <Link className={styles.buttonSecondary} to="/docs/guides/capturing-views">
            Read the guides
          </Link>
        </div>
        <div className={styles.showcaseCode}>
          <div className={styles.tabs} role="tablist">
            {samples.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={s.id === active}
                className={clsx(styles.tab, s.id === active && styles.tabActive)}
                onClick={() => setActive(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <CodeBlock language="ts">{sample.code}</CodeBlock>
        </div>
      </div>
    </section>
  )
}

// Four countable facts (methods, error codes, platform minimums...). Count them from the source.
const stats = [
  { value: '2', label: 'Entry points' },
  { value: '4', label: 'Documented errors' },
  { value: '16+', label: 'iOS minimum' },
  { value: '26+', label: 'Android API minimum' },
]

function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Promo() {
  return (
    <section className={styles.section}>
      <div className={styles.promo}>
        <div>
          <h2 className={styles.promoTitle}>Capture your first view</h2>
          <p className={styles.promoText}>
            Add the package, pin nitro-core, run nitro-ui prepare, and wrap a view.
          </p>
        </div>
        <Link className={styles.buttonTertiary} to="/docs/getting-started/installation">
          Start the setup
        </Link>
      </div>
    </section>
  )
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext()
  return (
    <Layout title="Capture NitroUI views as native images" description={siteConfig.tagline}>
      <main className={styles.main}>
        <Hero />
        <ProductMatrix />
        <FeatureMatrix />
        <CodeShowcase />
        <Stats />
        <Promo />
      </main>
    </Layout>
  )
}
