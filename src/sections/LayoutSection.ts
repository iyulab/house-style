import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';

import '@iyulab/modern-app/dist/components/PageHeader.js';
import '@iyulab/modern-app/dist/components/GroupBox.js';

/**
 * §2 Layout & viewport structure.
 *
 * Graded "partial" in the blueprint audit: the responsive machinery exists and is
 * running right now — this very page's sidebar is it — but no rule beyond that
 * machinery has been written down yet.
 */
@customElement('house-layout-section')
export class LayoutSection extends LitElement {
  protected createRenderRoot() {
    return this;
  }

  render() {
    return html`
      <u-page-header
        title="Layout & viewport"
        subtitle="The responsive sidebar shell is live, not a screenshot"
      ></u-page-header>

      <u-group-box level="2" title="Sidebar shell — live, not a screenshot">
        <p>
          The chrome around this page's content — the sidebar, its collapse behaviour,
          the scrolling main region — is the actual <code>SidebarLayout</code> from
          <code>@iyulab/modern-app</code>, not a picture of it. Resize this window to
          see it react.
        </p>
      </u-group-box>

      <u-group-box level="2" title="Nav and routes — one list, not two">
        <p>
          This site's own sidebar and its seven routes used to be two hand-paired
          arrays — a route list in one place, a matching nav-link list in another,
          kept in sync by whoever remembered to edit both. They're generated from one
          <code>CATEGORIES</code> array now (<code>src/main.ts</code>): each entry
          carries its path, label, icon, and what to render, and both the router's
          <code>routes</code> and the sidebar's <code>main</code> links are
          <code>.map()</code>ed from it. Add, rename, or reorder a category by editing
          one array — this page's own navigation is the proof it works, not a
          separate example.
        </p>
      </u-group-box>

      <u-group-box level="2" title="Breakpoints">
        <p>
          <code>ScreenObserver</code> tracks three sizes — <code>small</code>,
          <code>medium</code>, <code>large</code> — from a <code>ResizeObserver</code>
          on the app root, and dispatches a <code>screen-resize</code> window event on
          change. The default split is <code>[768, 1024]</code> pixels (below 768 is
          small, 768–1024 is medium, above 1024 is large) — an app can override it, but
          nothing on this page does.
        </p>
      </u-group-box>

      <u-group-box level="2" title="Density — a switch you turn on, not a scale we ship">
        <p>
          Screens whose job is bulk lookup want tighter rows than the defaults give. There is a
          lever for that: <code>--u-density</code>. Five places read it —
          <code>u-button</code>, <code>u-button-group</code> and <code>u-form</code> in the
          component library, the two data grids in <code>@iyulab/data-components</code>, and
          <code>flex-table</code> — so one declaration reaches all of them:
        </p>
        <p>
          <code>:root { --u-density: 12px; }</code>
        </p>
        <p>
          Measured on <code>u-button</code>, that one line takes the font from 14px to 13.3px and
          the control height from 37px to 35px. <strong>The token is deliberately left undeclared
          by the stylesheets</strong> — every reader carries its own fallback, so nothing changes
          until a consumer sets it. It is a switch you turn on for a screen or an app, not a scale
          the design system has already chosen.
        </p>
        <p>
          The house names two steps of it. <code>hs-density="compact"</code> on any element puts the controls inside
          one step down — buttons and fields 28 / 32 / 36, table rows 36 — and keeps the text at its size: the inline
          buttons of a checklist, a toolbar over a grid. <code>hs-density="touch"</code> is for a screen worked with a
          finger: 44 / 48 / 56, control text at 16px, rows at 60. Each is scoped to the element that asks for it, so one
          panel can be compact on an otherwise ordinary page.
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: center">
          <span hs-density="compact"><u-button size="sm" appearance="outlined">Compact</u-button> <u-button appearance="outlined">Compact</u-button></span>
          <span><u-button size="sm" appearance="outlined">Default</u-button> <u-button appearance="outlined">Default</u-button></span>
          <span hs-density="touch"><u-button size="sm" appearance="outlined">Touch</u-button> <u-button appearance="outlined">Touch</u-button></span>
        </div>
      </u-group-box>

      <u-group-box level="2" title="Touch — a floor the theme turns on">
        <p>
          On a coarse pointer (a finger, <code>@media (pointer: coarse)</code>) the theme sets
          <code>--u-target-size: 44px</code> on <code>:root</code>, the component library's floor for
          everything that is pressed once. Measured on the reference app: a button goes from 37px to
          44px and a sidebar link from 34px to 44px; a control already taller stays as it is, and
          small ones (checkbox, switch, a field's clear icon) keep their look and grow only the area
          that takes the press. A mouse or trackpad sees no change.
        </p>
        <p>
          It is the opposite of density: that one is a switch you turn on, this one the theme turns on
          for you. To keep the desktop size on touch, set
          <code>:root { --u-target-size: 0px; }</code> in a rule outside the theme's layer.
        </p>
      </u-group-box>

      <u-group-box level="2" title="Stacking and Escape">
        <p>
          Surfaces that overlap across the page stack in three named layers — the shell, floating
          surfaces (popovers, lists, menus) and overlays (dialogs, drawers, lightboxes) — read from
          <code>--u-layer-shell</code>, <code>--u-layer-floating</code> and
          <code>--u-layer-overlay</code> (<code>@iyulab/components</code> 1.49.0 and later). A surface
          of your own that overlaps the page reads the token rather than a number.
        </p>
        <p>
          Escape closes <em>the most recently opened</em> layer, and only that one — a list inside a
          drawer inside the shell's detail panel closes first, then the drawer, then the panel. A
          surface of your own joins the same order with <code>OverlayManager.openLayer</code>
          instead of listening for Escape itself.
        </p>
      </u-group-box>

      <u-group-box level="2" title="Printing — no bottom margin after the last block">
        <p>
          A screen that gets printed should not end on a block with a bottom margin of its own when
          that block sits inside a flex or grid container — <code>u-form</code>,
          <code>u-info-section</code> and the side-by-side <code>u-master-detail-layout</code> are
          such containers. Flex and grid items do not collapse their margins with the container, so
          the margin stays inside it and the container grows by that much. When the content ends
          within that margin of a page boundary, the printout gets one more page that holds nothing
          but the margin.
        </p>
        <p>
          Put the space <em>between</em> blocks (<code>margin-top</code>, or a <code>gap</code> on the
          container) rather than after each one, so the last block adds nothing below itself. Block
          containers without padding or a border (a plain <code>div</code>, and
          <code>u-panel</code> in print) let that margin pass through and need no care.
        </p>
      </u-group-box>

      <u-group-box level="2" title="Screen size — when the sidebar becomes a drawer">
        <p>
          The shell measures its own width and names three sizes. Below <code>768px</code> it is
          <code>small</code>: the sidebar is hidden and opens as a drawer — from the mobile header, or from the bottom bar if the
          application has one. From
          <code>768px</code> to just under <code>1024px</code> it is <code>medium</code>: the sidebar
          is slim, and opening it shows it as a modal over the page. From <code>1024px</code> up it is
          <code>large</code>: the sidebar is full, or slim after the collapse toggle. Those two
          numbers are the defaults of <code>layout.breakpoints</code>; set the pair
          (<code>[768, 1024]</code>) in the layout config to move them.
        </p>
      </u-group-box>

      <u-group-box level="2" title="On a phone — the bottom bar">
        <p>
          Set <code>mobileBar: true</code> in the layout when people do real work in the application on a phone. The
          shell then draws a few links of the menu and a «Menu» button that opens everything else between the header
          and the bar — narrow this page to see it. An application that is only looked up from a phone now and then
          does without it. What is left to decide is two things.
        </p>
        <ul>
          <li>
            <strong>Which screens stand there.</strong> Choose the two to four a person opens many times a day on a
            phone — not the first four of a menu that was ordered for the desk. Set
            <code>mobileBar: true</code> on those links, and <code>mobileBar: { label: 'Orders' }</code> where the menu
            name is longer than a word. A link inside a folding group has no icon of its own: give it one there too
            (<code>{ label, icon, lib }</code>).
          </li>
          <li>
            <strong>Whether a count stands on one.</strong> A count asks for action; on the bar it is in sight all day.
            Keep it to the one or two screens where work waits for this person.
          </li>
        </ul>
        <p>
          The bar holds places to go, never actions: «New order» belongs to the page. It takes its own row, so a
          sticky action bar and the last line of a list stay above it. A screen that should have the whole display
          asks for it with <code>metadata: { shell: 'hidden' }</code>.
        </p>
        <p>
          Something the whole application offers from every screen — notifications, search — goes in the phone header:
          put it in the layout's <code>mobile-actions</code> slot (<code>@iyulab/modern-app</code> 0.66.0 and later).
        </p>
      </u-group-box>

      <u-group-box level="2" title="On a phone — the screen's main action floats">
        <p>
          On a desk the main action stands in the page header. On a phone the header scrolls away with the first rows, so
          the same action floats above the end corner instead. The header itself is not pinned: it would take its height
          from the list for as long as the list is open.
        </p>
        <pre tabindex="0"><code>&lt;u-page-header title="Orders"&gt;
  &lt;u-button slot="actions" class="hs-wide-only" color="primary"&gt;New order&lt;/u-button&gt;
&lt;/u-page-header&gt;
… the list …
&lt;u-button class="hs-fab" rounded color="primary"&gt;New order&lt;/u-button&gt;</code></pre>
        <ul>
          <li>
            <strong>Put <code>hs-fab</code> last in the page's content.</strong> It is drawn below 768px only, stays above
            the bottom bar while the content scrolls, and comes to rest under the last row, so it never covers it.
            <code>hs-wide-only</code> on the header's button leaves one of the two at any width.
          </li>
          <li>
            <strong>One per screen, with its words.</strong> An icon alone leaves people guessing what a plus adds.
          </li>
          <li>
            <strong>Not on a form.</strong> Save and Cancel belong to the form's own <code>u-action-bar</code>.
          </li>
        </ul>
      </u-group-box>

      <u-group-box level="2" title="Not yet decided">
        <p>
          Density is mostly answered: <code>--u-density</code> moves type and control heights, and the named tiers
          (<code>hs-density</code>) move controls and table rows together. Form row spacing is not on the axis yet.
        </p>
      </u-group-box>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'house-layout-section': LayoutSection;
  }
}
