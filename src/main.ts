import { html } from 'lit';
import { app } from '@iyulab/modern-app';
import { registerCdnIconLibraries } from '@iyulab/components';
import { Theme } from '@iyulab/components/utilities/theme';

// The house theme this site documents, loaded the way an application loads it: one static
// import. It sits in the `iyu.house` cascade layer, so neither its position in the bundle nor
// the moment `Theme.init()` injects the built-in defaults (`iyu.base`) changes the outcome.
import '../styles/index.css';
import '@iyulab/enterprise/icons';
import './styles/page-shell.css';
import { CATEGORIES, TIERS } from './categories.js';
import './pages/HouseStylePage.js';
import './sections/IdentitySection.js';
import './sections/LayoutSection.js';
import './sections/DepthSection.js';
import './sections/DataPatternsSection.js';
import './sections/FlowsSection.js';
import './sections/FeedbackSection.js';
import './sections/VoiceA11ySection.js';
import './sections/DeploymentSection.js';
import './sections/ThemeSection.js';

const base = import.meta.env.BASE_URL;

// The guide's menu and demos draw Bootstrap icons.
registerCdnIconLibraries(['bootstrap']);

/** Each category's page — keyed by the path `categories.ts` declares. */
const SECTIONS: Record<string, () => unknown> = {
  identity: () => html`<house-identity-section></house-identity-section>`,
  layout: () => html`<house-layout-section></house-layout-section>`,
  depth: () => html`<house-depth-section></house-depth-section>`,
  'data-patterns': () => html`<house-data-patterns-section></house-data-patterns-section>`,
  flows: () => html`<house-flows-section></house-flows-section>`,
  feedback: () => html`<house-feedback-section></house-feedback-section>`,
  'voice-a11y': () => html`<house-voice-a11y-section></house-voice-a11y-section>`,
  deployment: () => html`<house-deployment-section></house-deployment-section>`,
  theme: () => html`<house-theme-section></house-theme-section>`,
};

const navLinkStyles = { host: { '--link-icon-color': 'var(--u-primary-color)' } };

app.load({
  basepath: base,

  // The landing page at the index, plus one route per CATEGORIES entry. Every href
  // below is base-relative (never a literal leading '/') — the router's parseUrl()
  // treats a leading '/' as an absolute, basepath-ignoring path, which would break
  // navigation under GitHub Pages' subpath deployment.
  routes: [
    { index: true, render: () => html`<house-style-page></house-style-page>` },
    ...CATEGORIES.map(c => ({ path: c.path, render: SECTIONS[c.path] })),
  ],

  theme: {
    default: 'system',
    store: {
      type: 'cookie',
      prefix: 'house-style-',
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).getTime(), // 30 days
    },
  },

  layout: {
    type: 'sidebar',
    breakpoints: [768, 1024],
    title: 'House Style',
    mobileBar: true,

    // Every item is a link to a real route now — `selected` (current-route
    // highlight) comes for free from SidebarLayout's own URLPattern matching,
    // no extra wiring needed.
    main: [
      { type: 'link', label: 'Start here', icon: 'home', lib: 'house', styles: navLinkStyles, href: base, mobileBar: { label: 'Start' } },
      // Three tiers, the order design-system docs are read in — foundations, then patterns built
      // from them, then whole screens. The same `TIERS` list drives the landing page's map.
      ...TIERS.map(tier => ({
        type: 'section' as const,
        title: tier,
        items: CATEGORIES.filter(c => c.tier === tier).map(c => ({
          type: 'link' as const, label: c.label, icon: c.icon, lib: 'house', styles: navLinkStyles, href: `${base}${c.path}`,
          // The pages a reader comes back to, under one-word names — the bottom bar on a phone.
          mobileBar: c.bar ? { label: c.bar } : undefined,
        })),
      })),
      // `type: 'group'` (collapsible sub-nav) is a real `SidebarItem` variant this guide's
      // own sidebar had never exercised — a real app groups external/secondary links this
      // way (e.g. under "Resources") rather than flattening everything into `main`.
      {
        type: 'group',
        label: 'Resources',
        icon: 'collection',
        lib: 'bootstrap',
        styles: navLinkStyles,
        items: [
          { type: 'link', label: 'GitHub', icon: 'github', lib: 'bootstrap', href: 'https://github.com/iyulab/house-style', target: '_blank' },
          { type: 'link', label: 'npm package', icon: 'box-seam', lib: 'bootstrap', href: 'https://www.npmjs.com/org/iyulab', target: '_blank' },
        ],
      },
      // A popup menu (not the accordion above) — the flyout SidebarItem shape. The shell places
      // it (beside the sidebar, downwards on the full-width mobile panel) and owns its keyboard
      // and focus contract; see @iyulab/modern-app's skills/modern-app/references/layout.md.
      {
        type: 'menu',
        icon: 'three-dots',
        lib: 'bootstrap',
        label: 'More',
        items: [
          {
            label: 'Copy link to this page',
            onClick: () => void navigator.clipboard?.writeText(location.href).then(() => app.success('Link copied')),
          },
          {
            label: 'Report an issue',
            onClick: () => void window.open('https://github.com/iyulab/house-style/issues/new', '_blank'),
          },
        ],
      },
    ],

    footer: [
      {
        type: 'button',
        label: 'Toggle theme',
        icon: 'contrast',
        lib: 'house',
        styles: { icon: { color: 'var(--u-primary-color)' } },
        onClick: () => Theme.set(Theme.resolved() === 'dark' ? 'light' : 'dark'),
      },
      {
        type: 'button',
        label: 'View source',
        icon: 'code',
        lib: 'house',
        styles: { icon: { color: 'var(--u-primary-color)' } },
        onClick: () => window.open('https://github.com/iyulab/house-style', '_blank'),
      },
      {
        type: 'button',
        label: 'Open the reference app',
        icon: 'box-arrow-up-right',
        lib: 'bootstrap',
        styles: { icon: { color: 'var(--u-primary-color)' } },
        // A real navigation, not client-side routing — `app/` is a second, separate Vite
        // HTML entry (its own React app + Router), not a route this guide's own Router
        // knows about.
        onClick: () => { window.location.href = `${base}app/`; },
      },
    ],

  },
});
