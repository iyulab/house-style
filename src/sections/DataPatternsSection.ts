import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';

import '@iyulab/components/dist/components/date-picker/UDatePicker.js';
import '@iyulab/components/dist/components/button/UButton.js';
import '@iyulab/components/dist/components/badge/UBadge.js';
import '@iyulab/modern-app/dist/components/PageHeader.js';
import '@iyulab/modern-app/dist/components/GroupBox.js';
import '@iyulab/modern-app/dist/components/InfoSection.js';
import '@iyulab/modern-app/dist/components/InfoField.js';
import '@iyulab/modern-app/dist/components/EmptyState.js';
import '@iyulab/modern-app/dist/components/Timeline.js';
import '@iyulab/data-components/dist/components/u-rich-table/URichTable.js';
import '@iyulab/data-components/dist/components/u-record-picker/URecordPicker.js';
import type { ColumnDef } from '@iyulab/data-components/dist/components/u-rich-table/types.js';
import type { PickerItem } from '@iyulab/data-components/dist/components/u-record-picker/types.js';
import { Locale } from '@iyulab/components/dist/utilities/Locale.js';

import './data-patterns/ListScreenDemo.js';
import './data-patterns/SearchScreenDemo.js';
import './data-patterns/StatusChipsDemo.js';
import './data-patterns/KpiMonthDemo.js';
import './data-patterns/CrossPageSelectionDemo.js';
import './data-patterns/MasterDetailDemo.js';
import './data-patterns/FilterEmptyStateDemo.js';
import './data-patterns/EditFormDemo.js';
import './data-patterns/SheetDemo.js';
import '../internals/DemoSource.js';
import listScreenSrc from './data-patterns/ListScreenDemo.ts?raw';
import searchScreenSrc from './data-patterns/SearchScreenDemo.ts?raw';
import statusChipsSrc from './data-patterns/StatusChipsDemo.ts?raw';
import kpiMonthSrc from './data-patterns/KpiMonthDemo.ts?raw';
import crossPageSrc from './data-patterns/CrossPageSelectionDemo.ts?raw';
import masterDetailSrc from './data-patterns/MasterDetailDemo.ts?raw';
import filterEmptySrc from './data-patterns/FilterEmptyStateDemo.ts?raw';
import editFormSrc from './data-patterns/EditFormDemo.ts?raw';
import sheetSrc from './data-patterns/SheetDemo.ts?raw';
// The cell marks as text — a table renders its cells in a shadow root, which page styles do not reach.
import cellMarksCss from '../../styles/marks.css?inline';

/**
 * Capabilities the UI names but hasn't built yet. A missing feature checked against
 * this set renders disabled with an explanation, rather than being hidden or omitted
 * — an omitted button leaves a user wondering whether the capability exists at all;
 * a disabled one with no explanation leaves them wondering why. This demo's set is
 * static; a real one would come from a feature-flag or entitlement check.
 */
const MISSING_FEATURES = new Set(['export-accounting', 'bulk-print']);

const LINE_ITEM_COLUMNS: ColumnDef[] = [
  { key: 'item', label: 'Item', minWidth: '240px', filterable: false },
  { key: 'qty', label: 'Qty', align: 'end', width: '80px' },
  { key: 'unitPrice', label: 'Unit price', align: 'end', width: '120px' },
  { key: 'subtotal', label: 'Subtotal', align: 'end', width: '120px' },
];

const LINE_ITEMS = [
  { _id: 'li-1', item: 'Business cards, 500ct', qty: 2, unitPrice: '₩45,000', subtotal: '₩90,000' },
  { _id: 'li-2', item: 'Letterhead, A4', qty: 1, unitPrice: '₩1,150,000', subtotal: '₩1,150,000' },
  { _id: 'li-3', item: 'Envelope, #10', qty: 1, unitPrice: '₩0', subtotal: '₩0' },
];

/** The house cell marks as a stylesheet a table adopts — one sheet, shared by every table that takes it. */
const CELL_MARKS = new CSSStyleSheet();
CELL_MARKS.replaceSync(cellMarksCss);

const DUE_COLUMNS: ColumnDef[] = [
  { key: 'id', label: 'Order', width: '140px', render: (v) => html`<a class="hs-id" href="#">${v}</a>` },
  { key: 'customer', label: 'Customer', minWidth: '200px' },
  {
    key: 'due', label: 'Due', width: '120px',
    render: (v, row) => v == null
      ? html`<span class="hs-empty">—</span>`
      : html`<span class="hs-due ${row.dueTone ? `hs-due--${row.dueTone}` : ''}">${v}</span>`,
  },
  { key: 'total', label: 'Total', align: 'end', width: '120px', render: (v) => html`<span class="hs-num">${v}</span>` },
];

const DUE_ROWS = [
  { _id: 'd-1', id: 'G-2026-0512', customer: 'Aster Trading', due: 'D-5', total: '₩1,240,000' },
  { _id: 'd-2', id: 'G-2026-0513', customer: 'Blue Harbor Co.', due: 'D-1', dueTone: 'soon', total: '₩380,500' },
  { _id: 'd-3', id: 'G-2026-0514', customer: 'Cedar & Finch', due: 'D+2', dueTone: 'over', total: '₩92,000' },
  { _id: 'd-4', id: 'G-2026-0515', customer: 'Driftwood Supply', due: null, total: '₩2,010,000' },
];

const DEMO_CUSTOMERS: (PickerItem & { email: string })[] = [
  { id: 'c1', label: 'Acme Corp', email: 'ops@acme.example' },
  { id: 'c2', label: 'Beta Industries', email: 'hello@beta.example' },
  { id: 'c3', label: 'Cascade Logistics', email: 'contact@cascade.example' },
  { id: 'c4', label: 'Delta Freight', email: 'info@delta.example' },
];

const searchDemoCustomers = async (query: string): Promise<PickerItem[]> =>
  DEMO_CUSTOMERS.filter((c) => Locale.matchesSearch(c.label, query));

/**
 * §4 Data visualization & patterns.
 *
 * Graded the blueprint's biggest gap. The gap is uneven within the category itself:
 * data representation, the list screen (with its status-badge convention and empty-state
 * pairing), the related-records (1:N) recipe, and the edit-form assembly are all real,
 * running compositions of already-shipped components — none of them required a new
 * house-style-specific component. The status-history timeline is the same: it is
 * `@iyulab/modern-app`'s `u-timeline`, composed below.
 *
 * Recipes with their own reactive state (list screen, cross-page selection,
 * master›detail, the filter empty-state, and the edit form) live as dedicated
 * sub-components in `data-patterns/` — this class composes them and carries the
 * narrative around each one, plus the recipes that are pure static markup.
 */
@customElement('house-data-patterns-section')
export class DataPatternsSection extends LitElement {
  protected createRenderRoot() {
    return this;
  }

  render() {
    return html`
      <u-page-header
        title="Data patterns"
        subtitle="Data representation, list screens, status, filters, related records, and edit forms — assembled from shipped components"
      ></u-page-header>

      <u-group-box level="2" title="Data representation — built">
          <p>
            One consistent API for the three representations that used to disagree with
            each other screen to screen: a raw number, a formatted amount, and a date.
          </p>
          <u-info-section min="200">
            <u-info-field label="Amount (currency)" format="currency" currency="KRW" .value=${550000}></u-info-field>
            <u-info-field label="Quantity (number)" format="number" .value=${1234567}></u-info-field>
            <u-info-field label="Ordered at (date)" format="date" .value=${'2026-02-24'}></u-info-field>
            <u-info-field label="Zero is a value, not blank" format="currency" currency="KRW" .value=${0}></u-info-field>
          </u-info-section>
          <u-date-picker label="Delivery date" value="2026-03-31" clearable></u-date-picker>
        </u-group-box>

        <u-group-box level="2" title="KPI dashboard — stat tiles, not a dedicated component">
          <p>
            No dedicated "stat tile" component exists here either — this is
            <code>u-info-field</code> again, in its <code>size="lg"</code> mode, arranged
            in the same <code>u-info-section</code> grid as above. A dashboard header is a
            "tile strip": each tile owns exactly one number, its label, an optional unit, and an optional
            trend — the pattern common to Stripe, Linear, and Vercel's own dashboards.
          </p>
          <u-info-section min="180">
            <u-info-field label="Orders today" size="lg" .value=${24} trend="up" trendLabel="+12% vs yesterday"></u-info-field>
            <u-info-field label="Revenue today" size="lg" format="currency" currency="KRW" .value=${12450000} trend="up" trendLabel="+8% vs yesterday"></u-info-field>
            <u-info-field label="Pending orders" size="lg" .value=${7} trend="down" trendLabel="−3 vs yesterday" tone="positive"></u-info-field>
            <u-info-field label="Avg. fulfillment" size="lg" .value=${2.4} unit="days" trend="flat" trendLabel="No change"></u-info-field>
          </u-info-section>
          <p>
            The third tile is why <code>tone</code> exists as its own prop, separate from
            <code>trend</code>: a falling pending-order count is a downward trend, but it's
            good news, so the tone is overridden to <code>positive</code> instead of the
            auto-inferred <code>negative</code>.
          </p>
          <p>
            On a detail page the figures stand on their own, each in a tile: <code>appearance="tile"</code>
            draws the card surface, <code>size="xl"</code> the headline figure (the house hero step, 28px).
            A tile with a <code>tone</code> takes that tone's face and border — attention reads across the grid,
            not only in the figure's colour — and the <code>trend-icon</code> slot puts a status icon before the
            caption. A figure that cannot be computed keeps <code>—</code> at figure size and says why on the line
            under it (<code>blank-reason</code>), so the row of tiles stays level.
          </p>
          <u-info-section min="190">
            <u-info-field appearance="tile" size="xl" label="On-time delivery" .value=${96.4} unit="%"
              .trendLabel=${'Target 95%'}></u-info-field>
            <u-info-field appearance="tile" size="xl" label="Orders on hold" .value=${7}
              tone="warning" .trendLabel=${'3 past their promised date'}>
              <u-icon slot="trend-icon" lib="bootstrap" name="exclamation-triangle-fill"></u-icon>
            </u-info-field>
            <u-info-field appearance="tile" size="xl" label="Avg. fulfillment" .value=${2.4} unit="days"></u-info-field>
            <u-info-field appearance="tile" size="xl" label="Return rate" unit="%"
              blank-reason="No returns in this period"></u-info-field>
          </u-info-section>
          <p>
            Strip or tiles: a dashboard header that reads as one band of related numbers is the strip above; figures that
            each carry their own status on a detail page are tiles.
          </p>
        </u-group-box>

        <u-group-box level="2" title="Monthly KPI screen — a month bar, and a picture beside the figure">
          <p>
            <strong>The month bar</strong> is three buttons and a name, not a date picker: people step one month at a
            time. Each arrow says which month it opens, the name in the middle is announced when it changes, and «This
            month» is always there as the way back.
          </p>
          <p>
            <strong>The picture goes in the tile's <code>visual</code> slot</strong> and repeats what the figure and its
            caption already say, so it is <code>aria-hidden</code>. Which picture follows from the question:
          </p>
          <ul>
            <li>
              <strong>How did it move?</strong> A line of twelve months, <code>uw-chart</code> from
              <code>@iyulab/u-widgets/charts</code> at 96 × 32 px with its axes, points and tooltip switched off. Pass a
              month without a figure as <code>null</code>: it stays a gap in its own place.
            </li>
            <li>
              <strong>How far from the start to the target?</strong> <code>u-progress-bar</code> with the starting value
              as <code>min</code> and the target as <code>max</code> — a bar from zero would hide the part that was already
              there.
            </li>
            <li>
              <strong>How much of the whole is done?</strong> <code>u-progress-ring</code> at 40 px
              (<code>--progress-ring-size</code>).
            </li>
          </ul>
          <house-data-patterns-kpi-month></house-data-patterns-kpi-month>
          <house-demo-source label="KpiMonthDemo.ts" .source=${kpiMonthSrc}></house-demo-source>
        </u-group-box>

        <u-group-box level="2" title="List screen — one source, the view that shows it, and slots">
          <p>
            <code>u-list-page</code> from <code>@iyulab/enterprise</code> is the list skeleton: it binds one data
            source to whatever sits in its <code>view</code> slot and to the pager, and turns the search box's
            <code>search</code> into the source's search. It does not draw a table — <code>u-rich-table</code> and the
            card view <code>u-data-view</code> do, and the skeleton's <code>view</code> attribute says which one shows.
            Hidden views stay bound, so switching keeps the page, the sort and the search.
          </p>
          <p>
            What belongs to this screen goes in a slot: the status criterion in <code>filters</code> (it narrows the
            rows the source sees), the view switch in <code>toolbar</code>, the actions on the selected rows in the
            table's own <code>bulk-actions</code>, and the "no matches" state in <code>empty</code>. Selection stays
            on the table — the skeleton binds what the source owns, not what the screen does with it. The Status
            column renders through <code>ColumnDef.render</code> as <code>u-tag</code>; see the convention below for
            which color means what.
          </p>
          <p>
            The rows here are already loaded, so the source is <code>createArraySource</code> from
            <code>@iyulab/flex-table/array</code>; a server list swaps in <code>createODataSource</code> and nothing
            else changes. Reach for <code>flex-table</code> as the view when you need <em>cell-level editing</em> or
            spreadsheet-scale virtualisation — it takes the same place in the <code>view</code> slot. For a layout
            the slots do not fit, <code>bindSource</code> binds the same source to elements you place yourself.
          </p>
          <p>
            On a phone a table does not suit — both tables draw their rows as cards there (<code>layout="auto"</code>,
            the default: a screen narrower than <code>card-breakpoint</code>, or a narrow place whose columns do not
            fit). Decide it on the screen: <code>layout="auto"</code> keeps that, <code>layout="table"</code> or
            <code>"cards"</code> fixes one, and a column's <code>card</code> role says which value heads the card
            (<code>title</code>) and which is left out (<code>hidden</code>). A table left undecided notes the fallback
            once in the console. A table with editable columns stays a table.
          </p>
          <p>
            Both tables describe a column with the same words, so moving a screen from one to the
            other keeps its column list:
          </p>
          <table class="prose-table">
            <colgroup><col style="width: 22%" /><col style="width: 39%" /><col style="width: 39%" /></colgroup>
            <thead>
              <tr><th>Column field</th><th><code>u-rich-table</code> (<code>@iyulab/data-components</code>)</th><th><code>flex-table</code> (<code>@iyulab/flex-table</code>)</th></tr>
            </thead>
            <tbody>
              <tr><td>Header text</td><td><code>label</code></td><td><code>label</code></td></tr>
              <tr><td>Cell content</td><td><code>render(value, row)</code> — returns a string or an element</td><td><code>render</code> — the same name; see the component's reference for its arguments</td></tr>
              <tr><td>Alignment</td><td><code>align</code> · <code>headerAlign</code>: <code>'start' | 'center' | 'end'</code></td><td><code>align</code> · <code>headerAlign</code>: <code>'start' | 'center' | 'end'</code></td></tr>
              <tr><td>Header note</td><td><code>description</code> — what the values mean (the basis a label cannot carry); an info icon beside the label opens it as a tooltip</td><td><code>description</code> — the same</td></tr>
              <tr><td>Width</td><td><code>width</code>: a number (px) or a CSS length</td><td><code>width</code>: a number (px)</td></tr>
              <tr><td>Totals</td><td><code>aggregate</code> over the filtered rows with <code>data-mode="client"</code>; totals the server computed go in the table's <code>footerData</code></td><td><code>aggregate</code> and <code>footerData</code> — the same names</td></tr>
              <tr><td>Narrow table</td><td><code>hideBelow</code>: the column folds into the row's expander while the table is narrower than that many px</td><td>the columns scroll sideways</td></tr>
              <tr><td>Where it fits</td><td>Row-level CRUD, filter row, client or server paging</td><td>Cell-level editing, very large or wide data (virtualised rows and columns)</td></tr>
            </tbody>
          </table>
          <house-data-patterns-list-screen></house-data-patterns-list-screen>
          <house-demo-source label="ListScreenDemo.ts" .source=${listScreenSrc}></house-demo-source>
        </u-group-box>

        <u-group-box level="2" title="Search screen — criteria form, then a server-paged result">
          <p>
            The dominant shape for internal screens: a criteria form, a search that goes to the
            server, and a paged result table. Nothing below is a new component — it is
            <code>u-info-section</code> + <code>u-field</code> for the criteria,
            <code>u-action-bar</code> for the actions, <code>u-rich-table</code> for the result,
            <code>u-alert</code> for the outcome line and <code>u-empty-state</code> for the two
            empty cases. What the guide adds is the order and the decisions between them.
          </p>
          <p>
            <strong>Use the same grid the edit form uses.</strong> The criteria form is
            <code>u-info-section min="200"</code> with <code>u-field</code> children — the same
            composition as the edit-form recipe further down. Hand-rolled
            <code>display: flex; flex-wrap: wrap</code> criteria rows are where labels start
            colliding with the next field at narrow widths. The difference from an edit form is
            behavioural, not structural: nothing is <code>required</code>, nothing validates on
            change, and the primary action searches instead of saving.
          </p>
          <p>
            <strong>The criteria form and the table's own filter row are alternatives, not
            layers.</strong> This screen turns <code>filterable</code> off, because the criteria
            above own the query. Use the filter row when narrowing an already-loaded page is the
            whole interaction; use a criteria form when the query goes to the server, needs
            several inputs of different types, or should only run when the user asks. Running both
            splits the condition across two places and neither one shows all of it.
          </p>
          <p>
            <strong>Reset returns to the defaults, not to empty.</strong> A search screen opens
            with defaults — here the period is this month so far — and Reset puts
            every criterion back to that starting point. An emptied period means "all time",
            which is a different query from the one the screen opened with. To empty a single
            field, use its own <code>clearable</code> button. If your criteria live in a native
            <code>&lt;form&gt;</code> with <code>value</code> attributes, a
            <code>u-button type="reset"</code> does this for you — form controls return to their
            <code>value</code> attribute on a form reset, as native inputs do.
          </p>
          <p>
            <strong>A period is one field.</strong> Ask for it with one
            <code>u-date-range-picker</code>, not a "from" picker beside a "to" picker. The user
            picks both ends in one calendar, the range cannot come out with the end before the
            start, and the periods people search by most — today, the last seven days, this month,
            last month — are one click away through <code>presets</code>. The query reads the
            picker's <code>start</code> and <code>end</code>. Periods your organisation defines,
            such as fiscal quarters, go in as presets of your own; they are not built in.
          </p>
          <p>
            <strong>Three wiring details worth copying.</strong> Editing a field does not move the
            table — the screen holds the draft criteria separately from the applied ones, so
            results only change when Search runs. Applying new criteria returns to page 1; staying
            on page 4 of a result set that no longer has four pages is the usual bug here. And the
            two empty states are different: before the first search it is
            <code>variant="no-data"</code> with an instruction, while a search that matched
            nothing is <code>variant="no-results"</code> with a way back out.
          </p>
          <p>
            Every column here, and in the shared table above, declares an absolute width — except the
            one that should take the rest (item, customer), which declares a floor with
            <code>minWidth</code> instead. That is what makes the widths hold: the fixed columns stay
            exact, the flexible one takes the leftover space, and once the columns do not fit the
            table scrolls sideways. Leave a column with neither and the table falls back to auto
            layout: every column squeezes to fit, and on a phone the headers wrap letter by letter.
          </p>
          <house-data-patterns-search-screen></house-data-patterns-search-screen>
          <house-demo-source label="SearchScreenDemo.ts" .source=${searchScreenSrc}></house-demo-source>
        </u-group-box>

        <u-group-box level="2" title="Status chips — press one, the list follows">
          <p>
            When a list has four to six statuses and people mostly ask «which of these», put the statuses out as chips
            with their counts. Pressing one filters at once, so there is no Search button. A screen with several criteria
            that go to the server together keeps the criteria form above.
          </p>
          <ul>
            <li>
              <strong>A count ignores the status and obeys every other criterion.</strong> It says how many rows you get
              when you press that chip. Counted over the filtered rows, every other chip would read 0.
            </li>
            <li>
              <strong>«All» clears the status only.</strong> Pressing the chosen chip again does the same. A Reset button,
              if the screen has one, returns every criterion to where it started, status included.
            </li>
            <li>
              <strong>The chips stay on one line and scroll sideways</strong> on a phone. Wrapped, they push the first rows
              off the screen.
            </li>
            <li>
              <strong>They are toggle buttons in a named group</strong> — <code>u-chip selectable</code> says
              <code>aria-pressed</code>, and the group's <code>aria-label</code> says what is being chosen.
            </li>
          </ul>
          <p>
            Narrow this page to a phone's width to see the last piece: the screen's main action as a floating button. The
            Layout page says when.
          </p>
          <house-data-patterns-status-chips></house-data-patterns-status-chips>
          <house-demo-source label="StatusChipsDemo.ts" .source=${statusChipsSrc}></house-demo-source>
        </u-group-box>

        <u-group-box level="2" title="Cross-page selection — the bulk-action count isn't what's checked">
          <p>
            <code>selection-change</code>'s <code>detail.selectedIds</code> is cumulative
            across every page visited so far; <code>detail.selectedRows</code> only covers
            the current page, because the component can't return rows it doesn't have.
            Select a row or two, page forward, and select more — the total below keeps
            counting the earlier page's picks even though this page's checkboxes start
            unchecked.
          </p>
          <house-data-patterns-cross-page-selection></house-data-patterns-cross-page-selection>
          <house-demo-source label="CrossPageSelectionDemo.ts" .source=${crossPageSrc}></house-demo-source>
        </u-group-box>

        <u-group-box level="2" title="Master›detail — a list and its record detail, side by side">
          <p>
            <code>u-master-detail-layout</code> (a Vaadin <code>MasterDetailLayout</code>-style
            split-pane shell) doesn't manage selection either — it only shows its
            <code>detail</code> slot when that slot has content, and hides it when empty.
            Which record fills it is the host's decision: <code>u-rich-table</code>'s
            <code>row-activate</code> (a click on a row, or Enter on it) opens that row — checking
            boxes stays bulk selection, a different thing. <code>detail-size</code> fixes the
            detail pane's width and gives the list the rest, and <code>slot="detail-placeholder"</code>
            says what goes there before anything is open. No height is set: a real list is long and
            its page scrolls, and the detail pane stays in view beside the row you picked. Narrow this
            window below the layout's own <code>overlay-breakpoint</code> and the detail pane becomes
            an overlay over the list with a close button — the component's own behavior, not extra
            code here.
          </p>
          <p>
            <strong>On a list screen, the layout goes inside the list page.</strong> Put it in
            <code>u-list-page</code>'s <code>slot="view"</code> with the table as its content: the list page binds its
            source to the table inside, and the detail pane starts level with the table — below the filters and the
            toolbar — instead of at the top of the screen. The selected state and the bulk-action toolbar keep working.
          </p>
          <pre><code>&lt;u-list-page appearance="card"&gt;
  &lt;u-master-detail-layout slot="view" detail-size="20rem"&gt;
    &lt;u-rich-table aria-label="Orders"&gt;&lt;/u-rich-table&gt;
    &lt;div slot="detail"&gt;…the opened order…&lt;/div&gt;
  &lt;/u-master-detail-layout&gt;
  &lt;u-pagination slot="pager"&gt;&lt;/u-pagination&gt;
&lt;/u-list-page&gt;</code></pre>
          <house-data-patterns-master-detail></house-data-patterns-master-detail>
          <house-demo-source label="MasterDetailDemo.ts" .source=${masterDetailSrc}></house-demo-source>
        </u-group-box>

        <u-group-box level="2" title="Status → tag convention">
          <p>
            Color is reserved for state a user needs to notice at a glance — the table
            above renders <code>status</code> through a <code>ColumnDef.render</code> hook
            that maps each value to a role token, never a raw hue.
          </p>
          <p>
            A status is a <strong>label</strong>, so it is a <code>u-tag</code> with
            <code>appearance="soft"</code> (the default) and a <code>dot</code> — a tinted fill that gives every state the same
            weight, so the colour carries the meaning and no state shouts over the row.
            <code>u-badge</code> is for counts and notifications ("3 selected", an unread
            dot); a solid badge per row turns a column of statuses into a column of alarms.
            A state that should carry no colour is <code>color="neutral"</code> — the
            achromatic label, on every component. The brand colour is <code>primary</code>; keep it
            off statuses, or "Pending" and a brand-tinted state would compete.
          </p>
          <u-info-section min="200">
            <u-info-field label="pending">
              <u-tag dot color="neutral">Pending</u-tag>
              <div>Waiting — no action needed yet, so it stays gray rather than a warning color.</div>
            </u-info-field>
            <u-info-field label="shipped">
              <u-tag dot color="info">Shipped</u-tag>
              <div>In transit — informational, not a call to action.</div>
            </u-info-field>
            <u-info-field label="delivered">
              <u-tag appearance="soft" color="success">Delivered</u-tag>
              <div>Done — the one state worth a positive color, not just "no longer pending."</div>
            </u-info-field>
          </u-info-section>
        </u-group-box>

        <u-group-box level="2" title="Filter with no matches">
          <p>
            A live filter over a small independent list — not the table above, so this
            recipe stays legible on its own. Type something that matches nothing (e.g.
            "zzz") to see the <code>no-results</code> empty state; use the "Clear filter"
            button in that state to get back to the list.
          </p>
          <house-data-patterns-filter-empty-state></house-data-patterns-filter-empty-state>
          <house-demo-source label="FilterEmptyStateDemo.ts" .source=${filterEmptySrc}></house-demo-source>
        </u-group-box>

        <u-group-box level="2" title="No data yet">
          <p>
            A different empty state for a different reason — nothing has been created,
            rather than a filter matching nothing. The action is "create," not "change the
            filter."
          </p>
          <u-empty-state variant="no-data">
            <span slot="actions">
              <u-button size="sm" color="primary">New order</u-button>
            </span>
          </u-empty-state>
        </u-group-box>

        <u-group-box level="2" title="Line items — order G-2026-0512">
          <span slot="actions">
            <u-button size="sm" appearance="outlined">Add item</u-button>
          </span>
          <p>
            The one-to-many case: a single order, many line items. No dedicated
            "related-list" component exists — this is the same <code>u-group-box</code> +
            <code>u-rich-table</code> pairing as the List screen above, just nested inside
            one record's detail view instead of standing alone, with columns trimmed to
            what belongs on a line item and the "add related record" action riding in the
            group-box's own <code>actions</code> slot.
          </p>
          <u-rich-table layout="auto"
            .columns=${LINE_ITEM_COLUMNS}
            .data=${LINE_ITEMS}
            .totalCount=${3}
          ></u-rich-table>
        </u-group-box>

        <u-group-box level="2" title="Marks inside a table cell — hand the table the marks sheet">
          <p>
            A cell's <code>render</code> output is drawn in the table's shadow root, where page styles do not reach —
            <code>.hs-id</code>, <code>.hs-due</code> and <code>.hs-num</code> would come out bare. The marks live in
            their own file, <code>styles/marks.css</code>, with no <code>@import</code> and no layer, so it can be
            handed to the table as a constructable stylesheet. <code>u-rich-table</code> and <code>flex-table</code>
            take it the same way, through <code>stylesheets</code>; make the sheet once and share it.
          </p>
          <pre><code>import marks from '@iyulab/house-style/styles/marks.css?inline';   // Vite
const sheet = new CSSStyleSheet();
sheet.replaceSync(marks);
table.stylesheets = [sheet];</code></pre>
          <u-rich-table layout="auto"
            aria-label="Orders due"
            .columns=${DUE_COLUMNS}
            .data=${DUE_ROWS}
            .totalCount=${DUE_ROWS.length}
            .stylesheets=${[CELL_MARKS]}
            hide-pagination
          ></u-rich-table>
        </u-group-box>

        <u-group-box level="2" title="Record picker — filter / lookup">
          <p>
            <code>u-record-picker</code> is one component with two entry points into the same
            <code>search</code> callback. Typing filters an inline dropdown (partial-match list →
            select). Enter with nothing highlighted, or the trailing find button, opens a modal
            lookup — a search bar plus <code>u-rich-table</code> — for browsing a larger result
            set. A single click on a row in that dialog only previews it (the dialog stays open);
            Confirm or a row double-click commits the pick. The component owns none of the
            matching logic — that lives entirely in the <code>search</code> callback passed in
            below.
          </p>
          <u-record-picker
            label="Customer"
            placeholder="Type to search…"
            clearable
            .search=${searchDemoCustomers}
            .columns=${[
              { key: 'label', label: 'Company' },
              { key: 'email', label: 'Email' },
            ]}
          ></u-record-picker>
        </u-group-box>

        <u-group-box level="2" title="Where a record is edited — dialog, side panel, or its own page">
          <p>
            Pick by what the person has to keep in view, and whether the screen needs an address of its own.
          </p>
          <table class="hs-table hs-table--top">
            <thead>
              <tr><th>Surface</th><th>Use it for</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><code>u-dialog</code></td>
                <td>Confirming an action — above all one that is hard to undo — and a few fields that are all visible at once.</td>
              </tr>
              <tr>
                <td><code>u-side-panel</code></td>
                <td>Viewing or editing one record while the list it came from stays in view, with one save.</td>
              </tr>
              <tr>
                <td>A page of its own</td>
                <td>Several sections or child tables, or an address of its own — a link to it that survives a reload.</td>
              </tr>
            </tbody>
          </table>
        </u-group-box>

        <u-group-box level="2" title="A document on screen — sheet and editable lines">
          <p>
            A form that reads as one document — to be approved, printed or filed — is <code>.hs-sheet</code>: one
            bordered surface with <code>.hs-sheet__head</code> (a heavy rule under it, and
            <code>.hs-sheet__title</code> set letter by letter) and <code>.hs-sheet__section</code> parts that continue
            on the same surface instead of separate cards. Its lines are <code>.hs-table.hs-table--editable</code>:
            components with <code>appearance="plain"</code> (or native fields) read as text until pointed at or
            focused, a computed value is <code>readonly</code>, and <code>.hs-zero</code> keeps a zero quiet. A grid of
            records that is sorted, filtered or paged edits in <code>u-rich-table</code> instead.
          </p>
          <house-sheet-demo></house-sheet-demo>
          <house-demo-source label="SheetDemo.ts" .source=${sheetSrc}></house-demo-source>
        </u-group-box>

        <u-group-box level="2" title="A verdict — one answer on a whole face">
          <p>
            When a screen exists to answer one question — did the scan pass, is the lot on hold — the answer takes a
            whole face. <code>.hs-verdict</code> with <code>data-tone</code> (<code>success</code> ·
            <code>warning</code> · <code>danger</code> · <code>info</code> · <code>pending</code>) colours the face from
            the role's surface step (<code>--hs-success-surface</code> and its <code>--hs-success-edge</code>), an edge
            stripe repeats it for a reader who does not see the colour, and <code>.hs-verdict__title</code> is the one
            word at the signal step (<code>--hs-text-signal-size</code>, 64px). Everything else on the face stays
            ordinary text.
          </p>
          <div style="display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))">
            <section class="hs-verdict" data-tone="success"><h3 class="hs-verdict__title">Pass</h3><p>LOT-2291 · 380 pcs · line 2</p></section>
            <section class="hs-verdict" data-tone="danger"><h3 class="hs-verdict__title">Hold</h3><p>Wrong work order — this lot belongs to WO-1182</p></section>
            <section class="hs-verdict" data-tone="pending"><h3 class="hs-verdict__title">Scan</h3><p>Nothing has been read yet</p></section>
          </div>
        </u-group-box>

        <u-group-box level="2" title="One record's page — panels, a sum row, a side that is worked in">
          <p>
            A record page that holds several things at once — a table, a label–value split, a list — sets each on a
            <code>.hs-panel</code>: a flat surface whose content runs to its edges. <code>.hs-panel__head</code> carries
            the title (a count goes in a <code>&lt;span&gt;</code> inside it) and one remark or link pushed to the end;
            <code>.hs-panel__body</code> pads free content and <code>.hs-panel__split</code> sets columns side by side
            with a hairline between them. A card (<code>u-group-box</code>) pads its body; a panel leaves the inset to
            what is inside, so a table reaches the border.
          </p>
          <div class="hs-panel">
            <div class="hs-panel__head"><h3>Items<span>2</span></h3><span data-tone="warning">1 to check</span></div>
            <table class="hs-table hs-table--compact">
              <thead><tr><th>Item</th><th class="hs-num">Qty</th><th class="hs-num">Amount</th></tr></thead>
              <tbody>
                <tr><td>Desk calendar</td><td class="hs-num">380</td><td class="hs-num">1,751,040</td></tr>
                <tr><td>Delivery</td><td class="hs-num">2</td><td class="hs-num">0</td></tr>
              </tbody>
            </table>
            <dl class="hs-sum-row">
              <div><dt>Supply</dt><dd>1,751,040</dd></div>
              <div data-op="+"><dt>Tax</dt><dd>175,104</dd></div>
              <div data-op="="><dt>Total</dt><dd>1,926,144</dd></div>
              <div data-op="−"><dt>Paid</dt><dd>0</dd></div>
              <div data-op="=" data-tone="warning"><dt>Due</dt><dd>1,926,144</dd></div>
            </dl>
          </div>
          <pre tabindex="0"><code>&lt;div class="hs-panel"&gt;
  &lt;div class="hs-panel__head"&gt;&lt;h3&gt;Items&lt;span&gt;2&lt;/span&gt;&lt;/h3&gt;&lt;span data-tone="warning"&gt;1 to check&lt;/span&gt;&lt;/div&gt;
  &lt;table class="hs-table hs-table--compact"&gt;…&lt;/table&gt;
  &lt;dl class="hs-sum-row"&gt;
    &lt;div&gt;&lt;dt&gt;Supply&lt;/dt&gt;&lt;dd&gt;1,751,040&lt;/dd&gt;&lt;/div&gt;
    &lt;div data-op="+"&gt;&lt;dt&gt;Tax&lt;/dt&gt;&lt;dd&gt;175,104&lt;/dd&gt;&lt;/div&gt;
    &lt;div data-op="="&gt;&lt;dt&gt;Total&lt;/dt&gt;&lt;dd&gt;1,926,144&lt;/dd&gt;&lt;/div&gt;
    &lt;div data-op="−"&gt;&lt;dt&gt;Paid&lt;/dt&gt;&lt;dd&gt;0&lt;/dd&gt;&lt;/div&gt;
    &lt;div data-op="=" data-tone="warning"&gt;&lt;dt&gt;Due&lt;/dt&gt;&lt;dd&gt;1,926,144&lt;/dd&gt;&lt;/div&gt;
  &lt;/dl&gt;
&lt;/div&gt;</code></pre>
          <ul>
            <li>
              <strong>A sum row says how the answer was reached.</strong> <code>.hs-sum-row</code> is a
              <code>&lt;dl&gt;</code> of cells; <code>data-op</code> writes the sign before a cell and the last cell is the
              answer. It is not a row of KPI tiles — those are separate facts (<code>u-stat</code>). Set
              <code>--hs-sum-count</code> when there are not five cells. Below 768px it folds to two columns and the
              signs go, so keep the labels readable on their own.
            </li>
            <li>
              <strong>A side that is worked in is wider.</strong> <code>.hs-detail__cols</code> keeps a 340px side for
              reading; add <code>.hs-detail__cols--wide-side</code> (372px) when the side has its own field — a record
              to write in, a checklist. <code>.hs-detail__stack</code> stacks several panels in either column.
            </li>
          </ul>
        </u-group-box>

        <u-group-box level="2" title="Edit form — assembled, not a dedicated kit">
          <p>
            Same story as the list screen: no purpose-built "edit-form kit" component
            exists. This is <code>u-side-panel</code> (modern-app) — <code>u-drawer</code> with the side panel's
            defaults: in from the right, a close button at the top right, the whole screen on a phone — and its
            header/body/footer slots and imperative <code>show()</code>/<code>hide()</code>, wrapped
            around the same <code>u-info-section</code> + <code>u-field</code> grid
            composition a full-page edit screen already uses elsewhere in this
            framework, so a field keeps the same column rhythm whether it sits on a
            page or inside a drawer.
          </p>
          <p>
            <strong>While a save is in flight, lock the form.</strong> Wrap the fields in one
            <code>&lt;fieldset disabled&gt;</code> and disable the footer actions with the same
            flag — every control inside the fieldset turns disabled, looks disabled and cannot
            take focus, exactly as with its own <code>disabled</code>. Give the fieldset
            <code>style="display: contents"</code>: here it is a disable boundary, not a visual
            group, so it draws no border and leaves the grid alone. Without the lock, a field
            edited during the request is quietly left out of what was saved. On an error the lock
            lifts and the message shows.
          </p>
          <p>
            <strong>Validate every field on save, then summarize.</strong> Put the fields in a
            <code>&lt;form novalidate&gt;</code> and make the footer's Save its submit button
            (<code>type="submit" form="…"</code> — the footer sits outside the form) — Enter in a field
            submits it too, and the browser's own bubble stays out of the way — and on save call <code>validate()</code> on each control
            in <code>form.elements</code>, not only until the first failure: each invalid field shows
            its own message. If any failed, stop, and show an error summary at the top — a
            <code>u-alert status="error"</code> titled with what to do, one link per field that moves
            focus to it, in the same words as the inline message — and move focus to the summary.
            The save button never fails silently, and a screen reader user hears what to fix
            (GOV.UK «Error summary» · WCAG 3.3.1). <code>required</code> on <code>u-field</code> is
            the constraint, not only the marker. Clear the delivery date and save to see it.
          </p>
          <p>
            A rejection that names fields lands on those fields too: an
            <code>ApiError</code> whose <code>details</code> carry a <code>target</code> goes through
            <code>applyFieldErrors</code> from <code>@iyulab/enterprise</code>, which puts each message
            on the control whose <code>name</code> is the target — it clears as soon as the user edits
            that field — and the same summary lists them, plus any detail it could not place.
            Otherwise the split is two-tier: an <code>ApiError</code> shows its <code>message</code>
            as-is, because the server wrote it to be read. Anything else — a raw
            <code>TypeError</code> from a failed <code>fetch</code>, or any other
            exception shape — collapses to one generic sentence instead. Pick a
            scenario below, then Save, to see each.
          </p>
          <p>
            <strong>Unsaved changes ask before they are dropped.</strong> Register one check with
            <code>UnsavedChangesController</code> (React: <code>useUnsavedChanges</code>) and the shell asks
            «Discard unsaved changes?» before any navigation — a link, the sidebar, Back — while a reload or
            closing the tab gets the browser's own confirmation. Closing the drawer is not a navigation: ask the
            same question from its cancellable <code>hide</code> event with <code>confirmDiscardChanges()</code>.
            Compare the controls' values now with the values the drawer opened with, read when the check runs —
            a draft kept on <code>change</code> misses text typed just before Escape. Change the customer and press
            Escape to see it.
          </p>
          <house-data-patterns-edit-form></house-data-patterns-edit-form>
          <house-demo-source label="EditFormDemo.ts" .source=${editFormSrc}></house-demo-source>
        </u-group-box>

        <u-group-box level="2" title="Unimplemented feature — shown, not hidden">
          <p>
            Two of the three actions below aren't built yet. They still render —
            disabled, with a reason attached — instead of disappearing from the
            toolbar. Whether a capability exists at all shouldn't be something a user
            has to guess from its absence.
          </p>
          <u-button appearance="outlined" ?disabled=${MISSING_FEATURES.has('export-accounting')}>
            Export to accounting system
          </u-button>
          <u-button appearance="outlined" ?disabled=${MISSING_FEATURES.has('bulk-print')}>
            Bulk print shipping labels
          </u-button>
          <u-button appearance="outlined" ?disabled=${MISSING_FEATURES.has('archive')}>
            Archive selected
          </u-button>
          <p><small>Grayed-out actions above are planned, not hidden — not yet built.</small></p>
        </u-group-box>

        <u-group-box level="2" title="Status history">
          <p>
            What happened to a record, and when — on its detail screen, under the fields.
            Use <code>u-timeline</code> from <code>@iyulab/modern-app</code>: newest first,
            the status in words in each heading (the marker colour repeats it, never
            replaces it), the actor or a note in the body.
          </p>
          <u-timeline>
            <u-timeline-item heading="Delivered" datetime="2026-02-27T16:40" color="success" icon="check" lib="bootstrap">
              Signed for at the front desk.
            </u-timeline-item>
            <u-timeline-item heading="Shipped" datetime="2026-02-26T09:15" color="primary">
              Courier pickup, tracking 4417-2290.
            </u-timeline-item>
            <u-timeline-item heading="Payment overdue" datetime="2026-02-25" color="warning">
              Reminder sent to the buyer.
            </u-timeline-item>
            <u-timeline-item heading="Ordered" datetime="2026-02-24"></u-timeline-item>
          </u-timeline>
        </u-group-box>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'house-data-patterns-section': DataPatternsSection;
  }
}
