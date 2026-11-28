import { LitElement, html, type PropertyValues } from 'lit';
import { customElement, state } from 'lit/decorators.js';

import '@iyulab/modern-app/dist/components/PageHeader.js';
import '@iyulab/modern-app/dist/components/GroupBox.js';
import '@iyulab/modern-app/dist/components/InfoSection.js';
import '@iyulab/modern-app/dist/components/InfoField.js';
import '@iyulab/modern-app/dist/components/ActionBar.js';
import '@iyulab/components/dist/components/card/UCard.js';
import '@iyulab/components/dist/components/button/UButton.js';
import '@iyulab/components/dist/components/input/UInput.js';
import '@iyulab/components/dist/components/select/USelect.js';
import '@iyulab/components/dist/components/textarea/UTextarea.js';
import '@iyulab/components/dist/components/option/UOption.js';
import '@iyulab/components/dist/components/tag/UTag.js';
import '@iyulab/components/dist/components/icon/UIcon.js';
import '@iyulab/components/dist/components/tab/UTab.js';
import '@iyulab/components/dist/components/tab-nav/UTabNav.js';
import '@iyulab/components/dist/components/alert/UAlert.js';
import '@iyulab/components/dist/components/field/UField.js';
import '@iyulab/components/dist/components/chip/UChip.js';
import '@iyulab/components/dist/components/pagination/UPagination.js';
import '@iyulab/enterprise/list-page';
import { contrastRatio, readColour } from '../internals/readToken.js';

type Preset = 'cool' | 'warm' | 'contrast';
const PRESETS: ReadonlyArray<readonly [Preset, string]> = [
  ['cool', 'cool — the default'],
  ['warm', 'warm'],
  ['contrast', 'contrast'],
];
/** Derived steps shown under the seed pickers, with the pair each one has to stay readable against. */
const DERIVED = [
  ['accent', '--hs-accent-fill', '--hs-accent-contrast', 'fill · its text'],
  ['accent', '--hs-accent-soft', '--hs-accent-ink', 'soft · its ink'],
  ['secondary', '--hs-secondary-fill', '--hs-secondary-contrast', 'fill · its text'],
  ['secondary', '--hs-secondary-soft', '--hs-secondary-ink', 'soft · its ink'],
] as const;

/**
 * Theme & layout patterns — how an application loads the house theme, gives it its colours, and assembles a
 * screen from the `hs-*` patterns (`styles/patterns.css`). Every pattern below is the real class
 * an application uses, rendered by the same stylesheet the package ships.
 */
@customElement('house-theme-section')
export class ThemeSection extends LitElement {
  protected createRenderRoot() {
    return this;
  }

  @state() private selected = new Set<string>(['O-1042']);
  @state() private preset: Preset = (document.documentElement.getAttribute('hs-palette') as Preset | null) ?? 'cool';
  @state() private seedTick = 0;

  /** Switches the preset on the whole guide — the attribute an application puts on its own `<html>`. */
  private choosePreset(preset: Preset) {
    const root = document.documentElement;
    if (preset === 'cool') root.removeAttribute('hs-palette');
    else root.setAttribute('hs-palette', preset);
    this.preset = preset;
  }

  /** Sets a seed on the root, as an application's `:root { --hs-accent: … }` would. */
  private setSeed(name: '--hs-accent' | '--hs-secondary', value: string) {
    document.documentElement.style.setProperty(name, value);
    this.seedTick += 1;
  }

  private resetPalette() {
    const root = document.documentElement;
    root.style.removeProperty('--hs-accent');
    root.style.removeProperty('--hs-secondary');
    this.choosePreset('cool');
    this.seedTick += 1;
  }

  private readonly rows = [
    { id: 'O-1043', customer: 'Northwind Trading', status: ['Received', 'info'], due: 'D-27', dueTone: '', qty: 70, amount: 276375, tag: 'Proof' },
    { id: 'O-1042', customer: 'Contoso Ltd.', status: ['In production', 'warning'], due: 'D-5', dueTone: 'soon', qty: 100, amount: 1180000, tag: '' },
    { id: 'O-1041', customer: 'Fabrikam Inc.', status: ['Shipped', 'success'], due: '—', dueTone: '', qty: 500, amount: 5200000, tag: '' },
    { id: 'O-1040', customer: 'Adventure Works', status: ['On hold', 'danger'], due: 'D+3', dueTone: 'over', qty: 30, amount: 96000, tag: 'Reprint' },
  ] as const;

  private toggle(id: string) {
    const next = new Set(this.selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.selected = next;
  }

  /**
   * The table speaks the list's view vocabulary — `selection-change {selectedIds}` — so the card list page knows a row is
   * selected and its toolbar turns into the bulk-action bar (`u-list-page:state(selected)`). A `flex-table` or
   * `u-rich-table` in `slot="view"` does this on its own.
   */
  protected updated(changed: PropertyValues) {
    if (!changed.has('selected')) return;
    this.querySelector('u-list-page > table[slot="view"]')?.dispatchEvent(new CustomEvent('selection-change', {
      detail: { selectedIds: [...this.selected] }, bubbles: true, composed: true,
    }));
  }

  render() {
    const won = (n: number) => `₩${n.toLocaleString('en-US')}`;
    return html`
      <u-page-header
        title="Theme & layout patterns"
        subtitle="One import for the house look, two seed colours and a preset for your brand, and the patterns a business screen repeats"
      ></u-page-header>

      <u-group-box level="2" title="Load the theme">
        <p>
          <code>@iyulab/house-style</code> is CSS only. Import it once; it sits in the
          <code>iyu.house</code> cascade layer above the components' built-in defaults
          (<code>iyu.base</code>) and below your own CSS, which is unlayered and therefore always wins —
          no specificity tricks, no load-order rules.
        </p>
        <pre tabindex="0"><code>// an app without Tailwind — from JS
import '@iyulab/house-style';                          // fonts + tokens + recipes + patterns

/* a Tailwind v4 app — from its Tailwind stylesheet, instead of the line above */
@import 'tailwindcss';
@import '@iyulab/house-style/styles/tailwind.css';     /* theme + bg-canvas, text-ink-weak … */</code></pre>
        <p>
          Tailwind declares its own layers after the house layers, so its preflight
          (<code>* { padding: 0 }</code>, <code>h1 { font-size: inherit }</code>) would beat the theme.
          The Tailwind entry imports the theme into Tailwind's <code>components</code> layer instead —
          above preflight, below utilities and your own CSS.
        </p>
        <p>
          Charts and widgets from <code>@iyulab/u-widgets</code> keep their own palette until you also load its
          bridge — the charts draw in the widgets' default indigo and nothing warns. The bridge ties them to the
          tokens this theme sets (chart series, surfaces, text, status colours, type sizes):
        </p>
        <pre tabindex="0"><code>import '@iyulab/u-widgets/themes/components.css';</code></pre>
        <table class="prose-table">
          <thead><tr><th>Layer</th><th>Holds</th></tr></thead>
          <tbody>
            <tr><td><em>(unlayered)</em></td><td>your application — always wins</td></tr>
            <tr><td><code>iyu.house</code></td><td>this theme: values, component recipes, <code>hs-*</code> patterns</td></tr>
            <tr><td><code>iyu.base</code></td><td><code>@iyulab/components</code> defaults — neutral, always present</td></tr>
          </tbody>
        </table>
      </u-group-box>

      <u-group-box level="2" title="Palette — two seeds, one preset">
        <p>
          Your application decides its colours; the house decides how the screen is balanced around them. Give two
          seed colours on <code>:root</code> — <code>--hs-accent</code> (the main action, the current item, links and
          focus) and <code>--hs-secondary</code> (a second emphasis: <code>color="secondary"</code>, the second chart
          series). Every step a component needs is derived from the seed, light and dark. Pick a preset for the
          balance of the screen with <code>&lt;html hs-palette="…"&gt;</code>. The controls below change this whole
          guide.
        </p>
        <div class="palette-controls">
          <div class="palette-presets" role="group" aria-label="Preset">
            ${PRESETS.map(([id, label]) => html`
              <u-button size="sm" appearance=${this.preset === id ? 'solid' : 'outlined'} aria-pressed=${String(this.preset === id)}
                @click=${() => this.choosePreset(id)}>${label}</u-button>`)}
          </div>
          <label class="palette-seed">Accent
            <input type="color" .value=${readColour('--hs-accent') || '#1F5FBF'}
              @input=${(e: Event) => this.setSeed('--hs-accent', (e.target as HTMLInputElement).value)} />
          </label>
          <label class="palette-seed">Secondary
            <input type="color" .value=${readColour('--hs-secondary') || '#B55F40'}
              @input=${(e: Event) => this.setSeed('--hs-secondary', (e.target as HTMLInputElement).value)} />
          </label>
          <u-button size="sm" appearance="plain" @click=${() => this.resetPalette()}>Reset</u-button>
        </div>
        <div class="hs-grid-2" data-tick=${this.seedTick}>
          ${DERIVED.map(([seed, surface, text, job]) => {
            const [bg, fg] = [readColour(surface), readColour(text)];
            const ratio = bg && fg ? contrastRatio(fg, bg) : 0;
            return html`
              <u-card shadowless>
                <div class="palette-sample" style="background:var(${surface});color:var(${text})">${seed} · ${job}</div>
                <p class="hs-muted"><code>${surface}</code> ${bg} · <code>${text}</code> ${fg} ·
                  <strong>${ratio.toFixed(1)}:1</strong>${ratio < 4.5 ? html` — set <code>${text}</code> yourself` : ''}</p>
              </u-card>`;
          })}
        </div>
        <table class="prose-table">
          <thead><tr><th><code>hs-palette</code></th><th>Neutrals</th><th>Main action</th><th>Sidebar</th><th>Current tab</th></tr></thead>
          <tbody>
            <tr><td><em>(none)</em> <code>cool</code></td><td>cool grey</td><td>accent fill</td><td>light</td><td>accent</td></tr>
            <tr><td><code>warm</code></td><td>warm grey</td><td>ink</td><td>light, neutral current item</td><td>ink</td></tr>
            <tr><td><code>contrast</code></td><td>cool grey</td><td>accent fill</td><td>dark</td><td>accent</td></tr>
          </tbody>
        </table>
        <pre tabindex="0"><code>&lt;html hs-palette="warm"&gt;   &lt;!-- omit for cool --&gt;

:root {
  --hs-accent: #c8161d;
  --hs-secondary: #0f766e;
}
/* only if a seed defeats a derivation */
:root { --hs-accent-contrast: #1f2023; }</code></pre>
        <p>
          A derivation cannot promise contrast for every seed — a pale yellow cannot carry white text — so each
          derived step (<code>-fill</code> · <code>-contrast</code> · <code>-soft</code> · <code>-ink</code>) is its own
          token you can set. The status colours never follow the seeds: a red brand and «danger» stay two colours.
        </p>
      </u-group-box>

      <u-group-box level="2" title="List screen — head, views, filters, totals, table">
        <p>
          Conditions fold and results open: saved views and up to three key filters stay on screen, the
          rest go behind <em>Filters</em>, totals are cells rather than a sentence, and the table starts in
          the top third of the screen. One filled button per view.
        </p>
        <div class="hs-page" style="padding:var(--u-space-lg);background:var(--u-canvas-bg-color);border-radius:var(--u-radius-xl)">
          <u-page-header eyebrow="Sales" title="Orders" subtitle="Select an order number to open its details on the right.">
            <u-button slot="actions" appearance="outlined">Season 2027</u-button>
            <u-button slot="actions" appearance="outlined">Export</u-button>
            <u-button slot="actions">New order</u-button>
          </u-page-header>

          <u-tab-nav label="Saved views" value="all">
            <u-tab value="all" href="#view-all" count="962">All</u-tab>
            <u-tab value="today" href="#view-today">Received today</u-tab>
            <u-tab value="due" href="#view-due">Due in 7 days</u-tab>
            <u-tab value="uninvoiced" href="#view-uninvoiced">Not invoiced</u-tab>
          </u-tab-nav>

          <u-info-section layout="strip">
            <u-info-field size="lg" label="Orders" value="962" unit="orders" description="1,764,211 units"></u-info-field>
            <u-info-field size="lg" label="Invoiced" value="₩761,234,820" description="Settled ₩743,188,120"></u-info-field>
            <u-info-field size="lg" label="Due in 7 days" value="14" tone="warning" description="3 not started"></u-info-field>
            <u-info-field size="lg" label="Overdue" value="₩0" tone="negative" description="0 orders"></u-info-field>
          </u-info-section>

          <u-list-page appearance="card">
            <u-input slot="filters" type="search" placeholder="Order, customer, product…" aria-label="Search orders"></u-input>
            <u-select slot="filters" value="all" aria-label="Channel"><u-option value="all">Channel: all</u-option></u-select>
            <u-select slot="filters" value="all" aria-label="Status"><u-option value="all">Status: all</u-option></u-select>
            <u-button slot="filters" appearance="outlined">Filters · 1</u-button>
            <u-button slot="filters" appearance="plain" style="margin-inline-start: auto">Save view</u-button>
            <u-chip slot="applied" removable>Season: 2027</u-chip>
            <u-action-bar slot="toolbar">
              <span slot="summary">${this.selected.size ? `${this.selected.size} selected` : '4 orders'}</span>
              <u-button size="sm" appearance="outlined">Advance step</u-button>
              <u-button size="sm" appearance="outlined">Print</u-button>
            </u-action-bar>
            <table slot="view" class="hs-table">
              <thead>
                <tr>
                  <th style="width:36px"><span class="guide-visually-hidden">Select</span></th><th>Order</th><th>Customer</th><th>Status</th><th>Due</th>
                  <th class="hs-num">Qty</th><th class="hs-num">Amount</th><th style="width:72px"><span class="guide-visually-hidden">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                ${this.rows.map(r => html`
                  <tr aria-selected=${this.selected.has(r.id) ? 'true' : 'false'}>
                    <td><input type="checkbox" .checked=${this.selected.has(r.id)} @change=${() => this.toggle(r.id)} aria-label="Select ${r.id}" /></td>
                    <td><a class="hs-id" href="#">${r.id}</a> ${r.tag ? html`<u-tag size="sm" appearance="outlined">${r.tag}</u-tag>` : ''}</td>
                    <td>${r.customer}</td>
                    <td><u-tag dot color=${r.status[1]}>${r.status[0]}</u-tag></td>
                    <td>${r.due === '—' ? html`<span class="hs-empty">—</span>` : html`<span class="hs-due ${r.dueTone ? `hs-due--${r.dueTone}` : ''}">${r.due}</span>`}</td>
                    <td class="hs-num">${r.qty.toLocaleString('en-US')}</td>
                    <td class="hs-num">${won(r.amount)}</td>
                    <td class="hs-num"><span class="hs-row-actions">
                      <u-button size="sm" appearance="plain" aria-label="Edit ${r.id}"><u-icon lib="bootstrap" name="pencil"></u-icon></u-button>
                      <u-button size="sm" appearance="plain" aria-label="More for ${r.id}"><u-icon lib="bootstrap" name="three-dots"></u-icon></u-button>
                    </span></td>
                  </tr>`)}
              </tbody>
            </table>
            <u-pagination slot="pager" size="sm" page-size="4" total-count="962" label="Orders pages"></u-pagination>
          </u-list-page>
        </div>
        <p>
          Row actions are in the DOM for keyboard and assistive technology and appear on hover, focus or
          selection — never a red trash can on every row; delete lives behind the row menu and a confirmation.
          The identifier is bold ink, not a blue link repeated hundreds of times. An empty value is an em dash.
        </p>
      </u-group-box>

      <u-group-box level="2" title="Patterns no component owns — plain tables, definition lists, page layouts">
        <p>
          A small server-rendered table, a label–value list, a detail page's columns: there is no component for
          these, so the classes are the house's word for them. A group row carries its subtotal; rows that repeat
          the row above fade their repeats; one line separates the totals from the body however many total rows
          there are.
        </p>
        <div class="hs-page">
          <table class="hs-table hs-table--compact">
            <thead>
              <tr><th>Customer</th><th>Order</th><th class="hs-center">Lines</th><th>Ship by</th><th class="hs-num">Amount</th></tr>
            </thead>
            <tbody>
              <tr class="hs-group"><td colspan="4">Northwind Trading · 2 orders</td><td class="hs-num">₩1,456,375</td></tr>
              <tr><td>Northwind Trading</td><td><a class="hs-id" href="#">O-1043</a></td><td class="hs-center">3</td><td class="hs-nowrap">2026-11-10</td><td class="hs-num">₩276,375</td></tr>
              <tr class="hs-continued"><td>Northwind Trading</td><td class="hs-keep"><a class="hs-id" href="#">O-1042</a></td><td class="hs-center">1</td><td class="hs-nowrap">2026-11-12</td><td class="hs-num">₩1,180,000</td></tr>
              <tr class="hs-group"><td colspan="4">Fabrikam Inc. · 1 order</td><td class="hs-num">₩5,200,000</td></tr>
              <tr><td>Fabrikam Inc.</td><td><a class="hs-id" href="#">O-1041</a></td><td class="hs-center">5</td><td class="hs-nowrap"><span class="hs-empty">—</span></td><td class="hs-num">₩5,200,000</td></tr>
            </tbody>
            <tfoot>
              <tr><td colspan="4" class="hs-muted">Subtotal</td><td class="hs-num">₩6,656,375</td></tr>
              <tr><td colspan="4" class="hs-muted">VAT 10%</td><td class="hs-num">₩665,638</td></tr>
              <tr><td colspan="4" class="hs-strong">Total</td><td class="hs-num hs-strong">₩7,322,013</td></tr>
            </tfoot>
          </table>

          <table class="hs-table hs-table--top">
            <thead><tr><th style="width:120px">Date</th><th>Note</th></tr></thead>
            <tbody>
              <tr><td class="hs-nowrap">2026-10-12</td><td>Customer asked for the same cover as last year; only the logo changes. Proof goes out on Friday.</td></tr>
              <tr><td class="hs-nowrap">2026-10-09</td><td>Quantity raised from 70 to 100.</td></tr>
            </tbody>
          </table>

          <p>
            A long result scrolls inside its own box; <code>hs-table--sticky-head</code> keeps the column labels in
            view and <code>hs-table--sticky-foot</code> the totals.
          </p>
          <div style="max-height:240px;overflow:auto" tabindex="0" role="region" aria-label="Shipments">
            <table class="hs-table hs-table--compact hs-table--sticky-head hs-table--sticky-foot">
              <thead><tr><th>Shipment</th><th>Ship by</th><th class="hs-num">Boxes</th></tr></thead>
              <tbody>
                ${Array.from({ length: 20 }, (_, i) => html`
                  <tr><td>S-${2001 + i}</td><td class="hs-nowrap">2026-11-${String(i + 1).padStart(2, '0')}</td><td class="hs-num">${i + 3}</td></tr>
                `)}
              </tbody>
              <tfoot><tr><td colspan="2" class="hs-strong">Total</td><td class="hs-num hs-strong">250</td></tr></tfoot>
            </table>
          </div>

          <div class="hs-detail__cols">
            <u-group-box level="3" title="Order O-1042">
              <dl class="hs-dl">
                <dt>Customer</dt><dd>Contoso Ltd.</dd>
                <dt>Channel</dt><dd>Direct</dd>
                <dt>Payment due</dt><dd>2027-02-28</dd>
                <dt>Original number</dt><dd><span class="hs-empty">—</span></dd>
              </dl>
            </u-group-box>
            <u-group-box level="3" title="Side panel">
              <p class="hs-muted">With 960px of room this column sits beside the main one at 340px; with less it drops below it.</p>
            </u-group-box>
          </div>

          <div class="hs-grid-cards">
            ${['Received', 'In production', 'Shipped'].map(stage => html`
              <u-group-box level="3" title=${stage}><p class="hs-muted">Cards fill the row at 320px or more each.</p></u-group-box>
            `)}
          </div>
        </div>
      </u-group-box>

      <u-group-box level="2" title="Collapsible note — the explanation a screen can do without">
        <details class="hs-note">
          <summary>About this renewal</summary>
          <p>Renewals follow the standing terms unless a line is amended; amended lines show their own end date.</p>
        </details>
        <p>
          A note is <code>&lt;details class="hs-note"&gt;</code>: an accent summary line, the body one step quieter, 760px
          at most. A section heading is <code>&lt;u-group-box title meta&gt;</code> with its link in the
          <code>actions</code> slot, and a record heading is <code>&lt;u-page-header&gt;</code> with the identifier in
          <code>eyebrow</code> and the state in <code>status</code> — components, not patterns.
        </p>
      </u-group-box>

      <u-group-box level="2" title="Callouts — the conclusion in the title">
        <div class="hs-page">
          <u-alert open status="warning" title="Some customers need their due date checked">
            Due dates are not computed for barter and offset accounts.
            <u-button slot="footer" size="sm" appearance="outlined">Show them</u-button>
          </u-alert>
          <u-alert open status="info" title="Totals follow the filters above">
            Clear a filter chip to widen them.
          </u-alert>
          <u-alert open status="notice" role="note" title="Note">
            <u-icon slot="icon" lib="bootstrap" name="pencil"></u-icon>
            Customer asked for the same cover as last year; only the logo changes.
            <u-button slot="footer" size="sm" appearance="plain">Edit</u-button>
          </u-alert>
        </div>
        <p>
          A callout is <code>&lt;u-alert open&gt;</code>: the conclusion in <code>title</code>, the body as
          content, actions in <code>slot="footer"</code> (the house puts them in a right-hand column). One callout per
          screen. No thick coloured edge — an icon and a tint carry the tone. A person's note on a record is a
          <code>notice</code> alert with <code>role="note"</code> and a pencil in <code>slot="icon"</code>: it is not a
          warning, and it is not announced as news.
        </p>
      </u-group-box>

      <u-group-box level="2" title="Edit form — sections and a pinned footer">
        <u-group-box flush style="max-width:560px">
          <div style="padding:var(--u-space-xl)">
            <fieldset class="hs-fieldset">
              <legend class="hs-fieldset__legend">Identity</legend>
              <div class="hs-grid-2">
                <u-field label="Order number" required><u-input value="O-1043"></u-input></u-field>
                <u-field label="Original number"><u-input placeholder="None"></u-input></u-field>
              </div>
            </fieldset>
            <fieldset class="hs-fieldset">
              <legend class="hs-fieldset__legend">Schedule</legend>
              <div class="hs-grid-2">
                <u-field label="Order date"><u-input value="2026-08-26"></u-input></u-field>
                <u-field label="Payment due" description="From the channel rule · editable"><u-input value="2027-02-28"></u-input></u-field>
              </div>
            </fieldset>
            <fieldset class="hs-fieldset">
              <legend class="hs-fieldset__legend">Notes</legend>
              <div class="hs-grid-2">
                <u-field label="Courier"><u-input placeholder="Any"></u-input></u-field>
                <u-field class="hs-span-all" label="Delivery note"><u-textarea min-rows="3" placeholder="Shown to the courier"></u-textarea></u-field>
              </div>
            </fieldset>
          </div>
          <u-action-bar sticky style="--action-bar-padding-inline: var(--u-space-xl)">
            <span slot="summary">1 change · Order number</span>
            <u-button appearance="outlined" size="lg">Cancel</u-button>
            <u-button size="lg">Save</u-button>
          </u-action-bar>
        </u-group-box>
        <p>
          Label above, help below, two or three columns — never four. Fields that are computed say where
          the value came from. Save stays disabled until something changes, and the footer names what did.
        </p>
      </u-group-box>
    `;
  }
}
