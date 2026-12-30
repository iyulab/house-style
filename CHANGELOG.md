# Changelog

## [Unreleased]

### Fixed

- **An inline alert keeps room for its words in a narrow place.** The actions beside the text take at most half of the
  width and wrap below one another past that; two buttons in a side panel used to leave the title one word per line.

## [0.22.0] - 2026-12-30

### Added

- **Two steps above the board ladder** — `--hs-text-board-figure-size` (88px) for the number a board is read for and
  `--hs-text-board-clock-size` (76px), with the patterns `.hs-board-figure` and `.hs-board-clock` that set them.

### Changed

- **The current step of `u-steps` is marked by its shape.** With `bars` and `compact` it is 8px thick between bars of 4px (all
  were 6px), and with `bars` its name is bold — the colour is left to say whether it is late. The weight needs
  `@iyulab/components` 4.2.0. To keep the old look:
  `:root { --steps-bar-height: 6px; --steps-current-bar-height: 6px; --steps-current-title-weight: 600; }`. An application
  that sets `--steps-bar-height` itself sets `--steps-current-bar-height` too.
- **The board scale fits the screen.** Every length of `hs-scale="board"` is now a multiple of `--hs-board-unit`, which is
  1px on a 1920×1080 screen: nothing changes there, a larger TV shows the same picture larger and a smaller one smaller,
  instead of leaving room or overflowing. An upright screen keeps its sizes; the unit stops at 0.5px, so running text is
  never below 14px. `--hs-board-unit: 1px` on the element brings the fixed sizes back;
  `calc(100vw / 1920)` suits a layout that is landscape only and may meet an upright screen.

## [0.21.0] - 2026-12-16

### Changed

- **`@iyulab/components` 4 is accepted** (peer `^3.12.0 || ^4.0.0`). The theme itself is unchanged: it sets tokens and
  parts by name, and 4.0 keeps them. With 4.0, take the releases of the other `@iyulab` packages that require it.
- The guide and the sample application run on 4.0: imports use its named subpaths, and the sample calls
  `registerCdnIconLibraries(['bootstrap'])` for the Bootstrap icons it draws — 4.0 no longer registers the CDN icon
  libraries by itself.

## [0.20.0] - 2026-12-10

### Changed

- **Korean text wraps between words.** The page sets `word-break: keep-all; overflow-wrap: anywhere` — a Korean word no
  longer breaks in the middle, and a word longer than its line (a code, an address) still breaks instead of overflowing.
  It is inherited, so text inside components follows. An application rule on `body` still wins.
- **Page padding on a phone is 14px at the top and sides** (below 767.98px; 20px · 32px above). The bottom stays 48px.
  At 390px the 32px sides left 326px for the content.
- **20px below the page header, and its summary stops at 72 characters a line.** The space below `u-page-header` was its
  own 24px margin plus the 20px gap of `.hs-page` — 44px. A header that is a child of `.hs-page` now takes no margin, so
  the page's gap alone spaces it; elsewhere the margin is the section gap (20px). It is set through
  `--app-page-header-gap` and `--app-page-header-subtitle-measure`, which `@iyulab/modern-app` reads from 0.71.0.
- **Tables sort with line arrows** (`↑` `↓`) instead of filled triangles (`--ft-sort-asc-mark` · `--ft-sort-desc-mark`).
- **Peer floors rise to the releases that read the tokens this sheet sets**: `@iyulab/components` `^3.12.0`
  (`--u-canvas-bg-color`), `@iyulab/flex-table` `>=0.82.0` (sort marks), `@iyulab/modern-app` `>=0.71.0` (page header
  gap and summary measure). With an older peer those settings did nothing.

## [0.19.0] - 2026-12-10

### Added

- **A panel — a flat surface whose content runs to its edges.** `.hs-panel` with `.hs-panel__head` (a title, a count in
  a `<span>` inside it, and one remark or link pushed to the end; `data-tone="warning"` or `"danger"` on the remark),
  `.hs-panel__body` for padded content and `.hs-panel__split` for columns side by side with a hairline between them.
  Tables and lists inside a panel reach its border; a card still pads its body.
- **A sum row — figures joined by their operators.** `.hs-sum-row` on a `<dl>` of `<div>` cells; `data-op="+"` (or `−`,
  `=`) writes the sign before a cell, the last cell is the answer, and `data-tone` colours a figure. It folds to two
  columns below 768px. `--hs-sum-count` sets the number of cells (5). Its figures read a new house step,
  `--hs-text-figure-size` (title + 2: 20px) — a figure among others in a row, between a title and a headline figure.
- **Density tiers.** `hs-density="compact"` on any element puts the controls inside it one step down — buttons and
  fields 28 / 32 / 36 instead of 32 / 36 / 40, table rows 36 — with the text at its size: a checklist's inline buttons, a
  toolbar over a grid. `hs-density="touch"` is a screen worked with a finger: 44 / 48 / 56, 16px control text, 60px rows.
  Without the attribute nothing changes.
- **A verdict — one answer on a whole face.** `.hs-verdict` with `data-tone` (`success` · `warning` · `danger` · `info` ·
  `pending`) for a screen that exists to answer one question: the face takes the role, an edge stripe repeats it without
  colour alone, and `.hs-verdict__title` is the one word at the new signal step.
- **Status colours as a surface, and a signal step for type.** `--hs-info-surface` · `--hs-success-surface` ·
  `--hs-warning-surface` · `--hs-danger-surface`, each with an `-edge` hairline, for a whole face in a role;
  `--hs-text-signal-size` (64px; 88px on the board scale) for one word read at arm's length.
- **A colour for «now».** `--hs-now-color` is the role of what is under way on a schedule — it follows the accent unless
  a product sets it — and `d-time-lanes` of `@iyulab/dimension-timeline` draws its `now` tone with it.
- **A wider side for the two-column detail.** `.hs-detail__cols--wide-side` makes the side 372px for a side that is
  worked in (a record with its own field); `.hs-detail__stack` stacks several surfaces in either column. Without the
  modifier the side stays 340px.

## [0.18.1] - 2026-12-09

### Fixed

- **The summary of `.hs-note` is readable in the dark theme.** It used the colour the theme makes for surfaces; it now
  uses the text step of the same role (`--u-primary-color-strong`).

## [0.18.0] - 2026-12-04

### Added

- **The main action on a phone.** `.hs-fab` floats a screen's main action above the end corner below 768px, clear of the
  shell's bottom bar and resting under the last row; `.hs-wide-only` makes the page header's own button step aside there.
- The guide has recipes for status chips with counts, a month bar, and the small pictures of a KPI tile (a twelve-month
  line, a bar from the starting value to the target, a ring). Its column table names the totals row and
  `hideBelow` of `@iyulab/data-components` 0.61.0.

## [0.17.0] - 2026-12-04

### Added

- **Colours for the shell's bottom bar on a phone** (`@iyulab/modern-app` draws it): the current screen is the accent tint,
  neutral in the `warm` palette, and the bar keeps the page's surface beside the dark sidebar of `contrast`. The guide's
  Layout page says which screens belong there. The bar is in `@iyulab/modern-app` 0.65.0, so the optional peer floor moves
  to `>=0.65.0`.

## [0.16.0] - 2026-11-30

### Added

- **A sheet for document-like screens.** `.hs-sheet` is one bordered surface with a heavy rule under `.hs-sheet__head`,
  a spread title (`.hs-sheet__title`, `--hs-tracking-spread`) and `.hs-sheet__section` parts that continue on it; it
  prints without the frame.
- **An editable table.** In `.hs-table--editable`, `appearance="plain"` components and native fields in cells read as text
  until pointed at or focused; `readonly` ones take the disabled surface and `.hs-zero` keeps a zero quiet.

## [0.15.0] - 2026-11-28

### Added

- **`.hs-table--sticky-head` and `.hs-table--sticky-foot`** keep a plain table's head — and its totals rows — in view while the
  table scrolls inside a box with its own scrollbar (`max-height` + `overflow: auto`). Rows pass under both (`z-index: 2`;
  give the body cells of a column you pin sideways `z-index: 1`), the borders stay with the cells, and print keeps the
  ordinary table. An application rule that made `th` sticky for this can be removed.

## [0.14.1] - 2026-11-28

### Fixed

- The cell marks are loaded again. In 0.14.0 the `@import` of `marks.css` stood after a rule in `patterns.css`, so browsers and
  bundlers ignored it and `.hs-num`, `.hs-center`, `.hs-nowrap`, `.hs-muted`, `.hs-strong`, `.hs-id`, `.hs-empty` and
  `.hs-due` were absent (a header cell `th.hs-num` was still aligned). Only 0.14.0 is affected. A workaround that imports
  `marks.css` from the application can be removed.
- The bulk-action tint on a selected `u-list-page` / `u-rich-table` toolbar reads both forms of the `selected` state
  (`:is(:state(selected), :--selected)`). On Chrome and Edge 90–124, which only accept `--selected`, it takes effect together
  with the next releases of `@iyulab/enterprise` and `@iyulab/data-components`, which publish that form.

## [0.14.0] - 2026-11-18

### Changed

- **A form section's title reads in the body ink.** The patterns set `--form-section-title-color: var(--u-txt-color)`, the token `@iyulab/enterprise`'s `FormSection` reads for its title (its own default is the accent colour one step darker), so a React form and `.hs-fieldset` draw the same section under the theme. The list recipe notes that `u-list-page` fills the height its screen gives it (`@iyulab/enterprise`), so a card with few or no rows still reaches the bottom of the window. The pattern notes now say that `FormSection` / `FormRow` and `.hs-fieldset` / `.hs-grid-2` are one look in two spellings, and describe the side sheet's edge: `u-side-panel` is a transient overlay at the inline end by default, `placement="left"` with `contained` sits against the content area's start edge, and a form that must keep the list's identifying columns in view docks with `u-master-detail-layout` `detail-placement="start"`.

## [0.13.0] - 2026-11-11

### Documentation

- The guide site serves `llms.txt` (an entry point for coding agents): the `@iyulab/*` packages, what each is for, and the link
  to the agent skill each one ships in its tarball. The README points to it.

### Changed

- **Controls grow to a 44px floor on a touch screen.** Under `@media (pointer: coarse)` the theme sets
  `--u-target-size: 44px` on `:root`, so buttons, text fields, selects, date pickers, tabs and menu rows are at least 44px
  high for a finger; checkboxes, switches and the like keep their look and grow only the area that takes the press.
  A mouse or trackpad is unchanged (the 32 / 36 / 40 ladder). Before, an app had to add the one line itself; to keep the
  old size on touch, set `--u-target-size: 0px` on `:root` in an unlayered rule.
  The peer range of `@iyulab/flex-table` rises to `>=0.45.0`, the first release whose table controls follow the token.
- **Follows `@iyulab/components` 3.0.** The peer range of `@iyulab/components` moves from `^2.35.0` to `^3.0.0`; the guide and
  its reference apps are built on 3.0 and the other `@iyulab/*` packages at their current releases.

## [0.12.1] - 2026-10-27

### Fixed

- **The compact steps' current segment takes the accent inside a table cell too.** The colour was set on `u-steps`,
  which matches only elements in the document; a table draws its cells in its own shadow root, so a `u-steps` there fell
  back to the primary colour — under `warm`, where that is ink, the current segment looked like one more travelled
  step. `--steps-current-color` and the KPI figure size `--info-field-xl-size` are now set on `:root` and inherit into
  any shadow tree.

## [0.12.0] - 2026-10-25

### Fixed

- **The reference app's «New order» opens its panel.** The panel sat inside `u-list-page` without a slot, where the page
  never renders it; it now sits beside the list page, and opens as `u-side-panel` (`@iyulab/modern-app` 0.61) — a close
  with a typed customer still asks before discarding.

### Added

- **Cell marks a table can adopt — `styles/marks.css`.** `.hs-id`, `.hs-num`, `.hs-center`, `.hs-nowrap`, `.hs-muted`,
  `.hs-strong`, `.hs-empty` and `.hs-due` move out of `patterns.css` into a file of their own, with no `@import` and no
  layer, so a table that draws its cells in a shadow root (`flex-table`, `u-rich-table` from `@iyulab/data-components`
  0.55) can take it through `stylesheets`: build a `CSSStyleSheet` from `marks.css?inline` and assign it. Page styles do
  not reach a cell's `render` output, so the marks came out bare there. `patterns.css` imports the file into
  `@layer iyu.house`, so a page that loads the theme sees no change. The guide's data patterns page shows it.
- **The side sheet recipe covers `u-side-panel`.** The hairline header and the always-visible body scrollbar apply to
  `u-side-panel` (`@iyulab/modern-app` 0.61 — `u-drawer` with the side-panel defaults) as well as `u-drawer`, and the
  guide's edit form opens in one.
- **The guide shows a list with a preview inside the list page.** The master›detail recipe now puts
  `u-master-detail-layout` in `u-list-page`'s `slot="view"` (`@iyulab/enterprise` 0.36 binds the table inside it), so the
  preview starts level with the table rather than at the top of the screen.

## [0.11.0] - 2026-10-24

### Added

- **The compact steps track marks the current step in the accent.** `u-steps appearance="compact"` (components 2.35)
  fills travelled segments with ink; under `warm`, where the primary colour is ink too, the current segment would look
  like one more travelled step. The house sets `--steps-current-color` to the accent in every preset.

## [0.10.1] - 2026-10-23

### Fixed

- **The card list toolbar keeps its 48px band on `@iyulab/modern-app` 0.59.0.** That release draws `u-action-bar`'s
  padding inside its `base` part rather than on the host, so the house rule now sets the band's height and padding on
  `::part(base)`; set on the host it would add to the bar's own padding. The optional `@iyulab/modern-app` peer moves
  to `>=0.59.0`.

## [0.10.0] - 2026-10-23

### Added

- **Board scale** — `hs-scale="board"` on an element puts everything inside it on a ladder about twice the house one
  (smallest text 22px, running text 28px, headline 56px), with spacing, table rows and the larger radii stepped up to
  match: a floor board on a TV, a lobby or kiosk screen read at 5–8 m. Components inside keep their proportions.

### Fixed

- The preview server sends an app deep link (`app/orders/…`) to that app's `index.html`, as the dev server and the deployed
  404 page already did. The accessibility check follows in-app links on the preview server, where every app deep link had
  opened the guide.

## [0.9.0] - 2026-10-17

### Added

- The reference app's sidebar foot is an account menu — the signed-in user's name, a role line and initials, with the theme
  toggle and Sign out inside (`type: 'menu'` with `avatar` and `description`). The route guard that loads the session keeps the
  user, and the shell reads it when the layout route renders (again after every sign-in), so the config needs no reactive
  session.
- `.hs-note` — a collapsible explanation (`<details class="hs-note">`): an accent summary line, the body one step quieter,
  760px at most. The guide also says that a section heading (`u-group-box` `meta` + `actions`) and a record heading
  (`u-page-header` `eyebrow` + `status`) are components already — no pattern for them.

### Removed

- `--hs-control-sm` · `--hs-control-md` · `--hs-control-lg` — declared as «read by components.css», read by nothing.
  Control heights follow from the density (`--u-density`) through the padding formula (32 / 36 / 40 at 14px), so the
  literals would also have been wrong at any other density. A host control that wants the ladder measures a
  `u-button` or sets its own height.

## [0.8.1] - 2026-10-17

### Fixed

- A KPI figure (`u-info-field size="xl"`) is the house hero step (`--hs-text-hero-size`, 28px at the 24px display) —
  0.8.0 defined the step but nothing read it. Needs `@iyulab/modern-app` 0.56 or later (the optional peer floor moves
  from 0.54 to 0.56).

### Documentation

- The guide's KPI section shows the tile grid (`appearance="tile"`, `size="xl"`, a toned tile with a status icon, a
  blank figure with its reason) next to the strip, and when to use which.

## [0.8.0] - 2026-10-17

The palette moves to the application and the house gains presets; controls, rows and the type ladder grow a step.
The default look changes — see *Migrating*.

### Added

- **Seed colours.** An application sets `--hs-accent` (the main action, the current item, links, focus) and
  `--hs-secondary` (a second emphasis) on `:root`. Every step the components need is derived from the seed, in light
  and dark: `--hs-accent-fill` (the seed, darkened only as far as white text needs), `--hs-accent-contrast`,
  `--hs-accent-soft`, `--hs-accent-ink`, and the same for `--hs-secondary`. Each derived step is its own token, so an
  application overrides only the step its seed defeats. The derivations use relative colour syntax and `color-mix()`.
- **Presets** — `<html hs-palette="…">`, each with a light and a dark side:
  - `cool` (no attribute, the new default): cool-grey neutrals, the accent as the filled main action, a light sidebar
    whose current item is the accent tint, the current tab in the accent.
  - `warm`: the look before this release — warm-grey neutrals, an ink main action, a neutral current item, an ink tab.
  - `contrast`: the `cool` screen with a dark sidebar; the sidebar re-scopes the neutral roles, so its links, groups,
    section titles and any menu it opens read as one dark surface.
- `--u-secondary-*` role tokens (for `color="secondary"` — requires an `@iyulab/components` release with the
  `secondary` role) and chart series slot two following the secondary seed.
- Tailwind entry: `accent` · `accent-soft` · `accent-ink` · `on-accent` (and `secondary-*`) colours, `rounded-pill`.

### Changed

- Controls are 32 / 36 / 40 (were 28 / 32 / 40) — buttons and fields alike, still a function of `--u-density`; buttons
  are semibold, md at the density size. Labelled fields stay 40.
- Control, field and menu-item corners are 8px (were 6px); cards stay 10px. Tags are pills.
- Table rows are 44px, compact 36px (were 40 / 32). Cells are at the body size (14px) with a 13px semibold header;
  `.hs-table` keeps a 20px edge on its first and last cells.
- Type: display 24px (was 22px) with a 32px line, overline tracking 0.04em; the hero figure stays 28px (display + 4).
- Tabs (`u-tab-nav`, `u-tab-panel`): the current tab takes the preset's tab colour, 14px, 10px × 12px.
- Shell: a 240px sidebar of 38px rows (8px × 10px, 18px icons, 10px gap, 8px corners); main padding 20px 32px 48px;
  20px between page sections (`.hs-page`, `.hs-detail__cols`, `.hs-grid-cards`).
- Cool neutrals: canvas `#F5F6F8`, lines `#E0E0E0`, body text `#333232`, secondary text `#666666`; field edges stay
  at 3:1 (`#858C96`).

### Removed

- `--hs-brand`, `--hs-brand-soft`, `--hs-brand-ink` and the Tailwind `brand*` colours — use the seeds.

### Migrating

- Brand tokens: `--hs-brand` → `--hs-accent` (one seed; drop `-soft`/`-ink` unless the derived step does not suit you,
  then set `--hs-accent-soft` / `--hs-accent-ink`). Tailwind `bg-brand` → `bg-accent`, `bg-brand-soft` →
  `bg-accent-soft`, `text-brand-ink` → `text-accent-ink`.
- To keep the previous colours: `<html hs-palette="warm">`. The size changes are not part of a preset; to keep the
  previous sizes, set the tokens (`--u-radius-lg: 6px`, `--hs-row: 40px`, `--u-text-display-size: 22px`, …) and the
  control padding on your own `:root` / `u-button`.
- Requires `@iyulab/components` 2.29.0 or later (peer range `^2.29.0`, was `^2.26.0`) — the house sets the
  `secondary` role tokens, which components reads from 2.29.0.

## [0.7.0] - 2026-10-16

### Removed

- The patterns deprecated in 0.6.0, each replaced by a component:
  - `.hs-filter-bar` (`__search` · `__end`) and `.hs-chips` → `u-list-page` `slot="filters"` / `slot="applied"` (`@iyulab/enterprise`).
  - `.hs-table-card` and `.hs-pager` → `<u-list-page appearance="card">` with `u-pagination` in `slot="pager"`.
  - `.hs-table-toolbar` (`--selected` · `__title` · `__actions`) → `<u-action-bar slot="toolbar">` with the title in `slot="summary"`.
  - `.hs-card` (`__head` · `__title` · `__link`) → `<u-group-box title>` (`@iyulab/modern-app`) or `<u-card>` (`@iyulab/components`).
  - `.hs-field` (`__label` · `__required` · `__help` · `__error`) → `<u-field label>` (`@iyulab/components`).

### Fixed

- `u-list-page` filters keep the page’s bottom alignment. The house rule set `align-items: center` on the filters row, so
  a button next to a search field with a visible label stood level with the middle of «label + field» — about 10px above
  the field.

## [0.6.1] - 2026-10-14

### Fixed

- Requires `@iyulab/modern-app` 0.54.0 or later when it is installed (optional peer range `>=0.54.0`, was `>=0.39.0`).
  The 0.6.0 table toolbar recipe pads the card list page's `u-action-bar` through `--action-bar-padding-inline`, which
  `u-action-bar` reads from 0.54.0 — with an older modern-app the toolbar row lost its side padding without a
  warning.

### Guide

- The reference app's orders list is a card list page: the toolbar says how many orders are selected and turns into
  the bulk-action bar while they are, and the table draws no selection bar of its own (`hide-toolbar`,
  `@iyulab/data-components` 0.51). «Cancel selected» acts only on the table view's selection.

## [0.6.0] - 2026-10-14

### Added

- **`u-field` as the house form row** — 40px controls (the edit-form size, with the density), the label at the label
  step in the weak colour, the help line in the weaker colour and the error in the danger colour. Needs
  `@iyulab/components` 2.26 (the `header` · `label` · `footer` parts).

- **`u-list-page` as the house list screen** — the filters row centred with an 8px gap, a search field
  (`type="search"`) at 240–360px, and with `appearance="card"` a flat surface (10px radius) with a 48px toolbar and a
  quiet pager line (12px, weak, tabular). Needs `@iyulab/enterprise` 0.33.

- **The table toolbar as the bulk-action bar** — a 48px band above the rows; while rows are selected it takes the
  primary tint, and its title (the count, or what the list holds) sits at the dense step, semibold, in ink. On a card
  list page the toolbar row is a `u-action-bar` with the title in `slot="summary"`, and the tint follows the page's
  `:state(selected)` (`@iyulab/enterprise` 0.34.1); `u-rich-table` gets the same look on its own toolbar and selection
  bar (`@iyulab/data-components` 0.50).

### Changed

- Requires `@iyulab/components` 2.26.0 or later (peer range `^2.26.0`) — the `u-field` recipe styles its `header`,
  `label` and `footer` parts.

### Deprecated

- **`.hs-filter-bar` (and `__search` · `__end`) and `.hs-chips` — use `u-list-page`** (`@iyulab/enterprise` 0.33): the
  search and filters in `slot="filters"`, the applied chips in `slot="applied"` (it folds when empty), `__end` →
  `margin-inline-start: auto` on the last filter. Removed in 0.7.0.
- **`.hs-table-card` and `.hs-pager` — use `<u-list-page appearance="card">`** with `u-pagination` in `slot="pager"`.
  Removed in 0.7.0.
- **`.hs-table-toolbar` (`--selected` · `__title` · `__actions`) — use `<u-action-bar slot="toolbar">`** on a card list
  page, the title in `slot="summary"`; the selected tint follows the page's `:state(selected)`. `u-rich-table` styles
  its own toolbar. Removed in 0.7.0.
- **`.hs-field` and its parts — use `<u-field label>`** (`@iyulab/components` 2.26): `__label` → `label`, `__required`
  → `required`, `__help` → `description`, `__error` → `invalid` with `validation-message`. The component also names the
  control it wraps (the class pattern relied on a wrapping `<label>`). Removed in 0.7.0.
- **`.hs-card` (`__head` · `__title` · `__link`) — a titled card is `<u-group-box title>`** (`@iyulab/modern-app`) with
  the link in `slot="actions"`; an untitled surface is `<u-card>`, or `<u-group-box flush>` when the content runs to
  the edge and holds a sticky footer (`u-card` clips its overflow). Removed in 0.7.0.

### Removed

- The 0.5.0 deprecations: `.hs-callout` and its parts (use `<u-alert inline open>`), `.hs-views` / `.hs-views__tab`
  and `.hs-count` (use `<u-tab-nav>` with `<u-tab href count>`), a whole card as a link — `a.hs-card` and
  `.hs-card--link` (use `<u-card href>`) — and `.hs-attr` (use `<u-tag size="sm" appearance="outlined">`).

### Guide

- The edit form's fields are `u-field`.
- The table toolbar is a `u-action-bar` with the title in `slot="summary"`; the raw table speaks `selection-change`, so
  the toolbar turns into the bulk-action bar while a row is selected.
- The brand swatches are `u-card`s and the edit form sits in a `u-group-box flush`.
- The list screen is a `u-list-page appearance="card"` — filters, an applied chip, the toolbar, the table and a
  `u-pagination`.

## [0.5.0] - 2026-10-14

### Added

- **The inline alert as the house callout.** `u-alert[inline]` lays its footer out as a right-hand action column
  beside the title and body, at the dense text step (13px · 20px lines), with the body in the weak text colour.
- `u-tag[size='sm']` — the small step stays an 18px mark (no block padding, 5px sides) under the house tag padding.
- `u-tab-nav` — the tab strip of links draws the current view in ink (ink text, ink underline, semibold) at the dense
  text step.

### Changed

- Requires `@iyulab/components` 2.25.0 or later (peer range `^2.25.0`) — the recipes above style its `u-tab-nav`,
  `u-tag size` and `u-alert inline`.

### Deprecated

- **`.hs-callout` and its parts — use `<u-alert inline open>`** (`@iyulab/components` 2.25): `--warning` / `--info` /
  `--success` / `--danger` → `status`, `__title` → `title`, `__body` → the content, `__actions` → `slot="footer"`
  (the house puts it in the right-hand column). A note (`--note`) is `status="notice"` with `role="note"` and its
  pencil in `slot="icon"`, so it is not announced as news. Removed in 0.6.0.
- **`.hs-views` / `.hs-views__tab` and `.hs-count` — use `<u-tab-nav label>` with `<u-tab href count>`**
  (`@iyulab/components` 2.25). Saved views are URLs, so the tabs are links in a navigation landmark: the current view
  is `aria-current="page"` (set `value` on the strip), and each link is a Tab stop. Removed in 0.6.0.
- **A whole card as a link (`a.hs-card`, `.hs-card--link`) — use `<u-card href>`** (`@iyulab/components` 2.25): the
  outer box is the link, the border carries hover, the card does not lift. The titled card itself stays. Removed in
  0.6.0.
- **`.hs-attr` — use `<u-tag size="sm" appearance="outlined">`** (`@iyulab/components` 2.25). Removed in 0.6.0.

### Removed

- The 0.4.0 deprecations: `.hs-page-head` and its parts (use `u-page-header`), `.hs-kbd` (use `<kbd>`), `.hs-stats` /
  `.hs-stat` and its parts including `.hs-stat--hero` (use `u-info-section layout="strip"` with
  `u-info-field size="lg"`), and `.hs-sheet-footer` and its parts (use `<u-action-bar sticky>`).

### Guide

- The list screen's saved views are a `u-tab-nav`, the attribute next to an order id is a small tag, and the callouts
  are inline alerts.

## [0.4.0] - 2026-10-14

### Added

- `<kbd>` outside a component takes the keyboard-hint look (border, canvas background, overline size).
- `.hs-table-toolbar__actions` — the action group at the end of a table toolbar.

### Changed

- Requires `@iyulab/components` 2.24.0 or later (peer range `^2.24.0`). The house sets the selection role
  (`--u-selection-color`), which components reads from 2.24.0 — with an older components a checked box, a selected
  radio and an on switch keep the primary colour.


### Deprecated

- **`.hs-page-head` and its parts (`__eyebrow` · `__title` · `__description` · `__actions`) — use `u-page-header`**
  from `@iyulab/modern-app`. The house already draws that component the same way (label-size eyebrow and
  description, display-size title), and it carries the page's `h1`, a back link and a status slot the class pattern
  does not. Move the eyebrow, title and description to its `eyebrow`, `title` and `subtitle` attributes and put each
  scope picker and action in `slot="actions"`. Removed in 0.5.0.
- **`.hs-kbd` — use a plain `<kbd>`.** The house now draws `<kbd>` as the same small outlined cap, in the monospace
  face. Removed in 0.5.0.
- **`.hs-stats` / `.hs-stat` and its parts — use `u-info-section layout="strip"`** with `u-info-field size="lg"`
  (`@iyulab/modern-app` 0.54): `__label` → `label`, `__value` → `value`, `__unit` → `unit`, `__sub` → `description`,
  `--warning` / `--danger` / `--success` → `tone="warning"` / `"negative"` / `"positive"`. The same strip — one surface,
  hairline dividers, all side by side or all stacked below 640px. `.hs-stat--hero` has no counterpart (nothing used it)
  and goes with it. Removed in 0.5.0.
- **`.hs-sheet-footer` and its parts — use `<u-action-bar sticky>`** (`@iyulab/modern-app` 0.54): the change summary in
  `slot="summary"`, Cancel and Save as its children, the sheet's inset as `--action-bar-padding-inline`. It also keeps
  a destructive action apart at the leading edge and puts the main actions on top when narrow. Removed in 0.5.0.

### Fixed

- `.hs-views` no longer draws a vertical scrollbar beside its tabs. The selected tab's underline reached 1px
  past the scrolling strip (a `-1px` margin over the strip's bottom border); the base line is now an inset shadow the
  underline paints over.
- `.hs-table--compact` totals rows take the compact height too. `.hs-table tfoot td` set 40px with a higher
  specificity, so a compact table's subtotal, tax and total rows stood taller than its body rows.
## [0.3.0] - 2026-10-13

### Changed

- 🔴**The house now sets the text between components.** Paragraphs, headings, lists and code spans an application
  writes outside any component drew at the browser's defaults — a 16px body with `line-height: normal`, an `h2` of
  1.5em that outranked every component title, 1em gaps above and below. They now take the house ladder: the body at
  the body step (14px · 1.571), `h1`/`h2`/`h3` at display/title/subtitle, `h4`–`h6` at the body step in semibold;
  one gap below each block (`--u-space-sm` after a heading, `--u-space-md` after a paragraph, list, quote, figure or
  `pre`), none above and none after the last block in its box; `code`, `kbd`, `samp` and `pre` in the house monospace.
  All zero-specificity inside `iyu.house` — your own rules win. A screen that relied on the browser's defaults draws
  smaller and tighter; set your own rule on that element to keep the old look.
- **Native checkboxes, radios and ranges take the selection colour** (`accent-color`), and scrollbars the strong line
  colour (`scrollbar-color`).

### Added

- **House chart colours** — `--u-chart-color-1` … `-8`, light and dark. Slot one is the interaction blue (`#2F6FEB`;
  dark `#628FEA`, the dark blue taken to the mark band), so a one-series chart draws in the colour the screen already
  uses for links, focus and selection; the other seven are muted, warm-leaning hues chosen as a set — neighbours
  ΔE ≥ 15 for full colour vision and ≥ 8 under red–green deficiency, no slot within ΔE 10 of a status colour, every
  dark slot ≥ 3:1 on the surfaces. Light slot six (olive) is 2.8:1 on white: six or more series need a legend or
  labels. Before, the house set no chart colours and series drew in the built-in Material palette. Charts drawn
  through `@iyulab/u-widgets/themes/components.css` pick them up slot for slot.
- `--u-selection-color` / `--u-selection-txt-color` — the mark of a chosen option (a checked box, a selected radio) and
  the check drawn on it: the interaction blue, light and dark, held to 3:1 against the surface and its check.
- `.hs-prose` and `--hs-measure` (70ch) — running text that can grow wider than reads well stops its paragraphs and
  lists at the measure.

### Fixed

- **A hovered table header or toolbar strip is visibly different from its rest state.** `--u-bg-color-raised-hover`
  (light) moves from `#EAEAE7` to `#E5E5E2` — the step from `--u-bg-color-raised` was 0.021 in OKLab lightness, below
  what reads as a change. The token contract now holds state and depth steps to perception floors in both modes
  (hover ≥ 0.03, press ≥ 0.05, selection ≥ 0.03, a surface step ≥ 0.025, which also carries a hairline edge).

### Guide and reference app

- The guide's prose follows the new document-flow layer and stops at the measure; the theme and deployment pages
  take the same page layout as the others; the «Component depth» cards say what the house draws (cards stay flat).
- Both sites follow the system theme (`Theme.init({ default: 'system' })`) and carry a favicon; the reference app
  has a theme toggle.
- Reference app order detail: the items are a `u-rich-table` (the guide's «Line items» pattern) — columns line up,
  quantity edits in place, rows delete from the table — and the add-item line folds in a narrow pane instead of
  scrolling it sideways.

## [0.2.0] - 2026-10-12

### Changed

- 🔴**No size containment.** `.hs-detail` no longer establishes the `hs-detail` container, and the patterns no
  longer use `@container` — in Chromium a size container could stay collapsed after a commit that changed layout
  elsewhere on the page. Each pattern now folds by its own width:
  - `.hs-grid-2` / `.hs-grid-3` drop to one column below 480px of grid width; `.hs-grid-3` shows two columns between
    480px and 728px (it went from three straight to one before). Empty trailing cells are kept, as before.
  - `.hs-stats` stacks when the strip is narrower than 640px — all stats at once, with the dividers turning
    horizontal. Before, a strip outside a size container never stacked.
  - `.hs-detail__cols` puts the side panel (340px) next to the main column when the columns are at least 960px wide.
  If your CSS queried `@container hs-detail`, give that element `container: hs-detail / inline-size` yourself.

## [0.1.5] - 2026-10-09

### Fixed

- **The `@iyulab/modern-app` peer range now starts where the theme takes effect: `>=0.39.0`** (was `>=0.34.0`). The
  theme sets `--app-sidebar-group-active-fg` so a sidebar group header that holds the current page stays readable on
  the theme's light active surface; modern-app reads that property from 0.39.0. With 0.34–0.38 the range allowed it,
  and the header text was derived from the surface instead — about 1.6:1 contrast in light mode.

## [0.1.4] - 2026-10-07

### Fixed

- **The control ladder follows the control density** (`--u-density`). Button font sizes were literal (md 13px, lg
  14px) and so were the field and button paddings, so a host that raised the density grew only some steps: with
  `@iyulab/components` 2.13 (sm follows the density) a small button became larger than a default one (13.7 > 13px),
  and buttons stopped lining up with fields. Font sizes are now steps of the density and paddings are em. At the
  default 14px nothing changes — 12 / 13 / 14px and 28 / 32 / 40px; at 16px all three steps grow in order and
  buttons and fields stay level.

## [0.1.3] - 2026-10-06

### Fixed

- **A sidebar group holding the current page keeps a readable header.** `@iyulab/modern-app` derived that header's
  text from the active background, which this theme makes light (`--hs-brand-soft`), so the text sank into the
  panel (about 1.6:1 light, 1.1:1 dark). The theme now sets `--app-sidebar-group-active-fg` to `--hs-brand-ink`, the
  color it already uses for text on that background (`@iyulab/modern-app` 0.39 reads it).
- **Patterns follow the type ladder.** `patterns.css` set font sizes in px (11, 12, 13, 28 — 19 places) and flex-table
  cells and headers did too, so a consumer who rescaled `--u-text-*-size` saw components and body text change while
  tables, pagers, definition lists and stats stayed put. They now read the steps — label, caption and overline, plus
  two house steps derived from the ladder: `--hs-text-dense-size` (between body and label — the 13px of table cells,
  definition lists, callouts) and `--hs-text-hero-size` (display + 6px — the 28px headline figure). Each read keeps
  the current px as its fallback, so nothing changes at the house ladder. Button and field font sizes stay literal:
  they are terms of the 28/32/40 control-height formula.

## [0.1.2] - 2026-10-06

### Fixed

- **Plain links take the house link colour.** The theme defined `--u-link-txt-color` but only
  `hs-*` classes read it, so a link without a class kept the browser's blue (`#0000EE`, and a
  different blue again in dark mode). A zero-specificity `:where(a:any-link)` default now applies the
  token; a class on the link and any application rule still win. The underline stays.
- **A table's totals get one separating line, not one per row.** `.hs-table tfoot td` drew a top
  border on every totals row, so subtotal · tax · total read as stripes. The line is now on the first
  totals row only.
- A whole card as a link (`a.hs-card`) keeps ink text and no underline, and a `.hs-views__tab`
  rendered as a link has no underline — both used to take the browser's link styling.

## [0.1.1] - 2026-10-05

### Fixed

- **`import '@iyulab/house-style'` type-checks.** The package entry resolved straight to a `.css`
  file, which TypeScript cannot read, so a project with `noUncheckedSideEffectImports` (Vite's
  TypeScript templates turn it on) failed with TS2882. The entry now carries a `types` condition
  pointing at an empty declaration; bundlers still load `styles/index.css`.
- The `examples/list-app` starter used the removed `color="gray"` for pending tags; it now uses
  `neutral`, matching the guide.

## [0.1.0] - 2026-10-05

First release as a package. Until now `@iyulab/house-style` was only the guide site.

### Added

- **Speaks `@iyulab/components` 2.0's appearance vocabulary** — the guide, the reference app and
  the example use `appearance` (`plain` for the former `ghost`, `soft` for `filled`), status tags
  are `soft` with a `dot`, `color="neutral"` is the grey label. Text fields get the same three
  heights as buttons (28 / 32 / 40) through `size`.

- **The house theme, CSS only, in the `iyu.house` cascade layer** (requires `@iyulab/components`
  2.0, whose defaults sit in `iyu.base`; unlayered application CSS always wins):
  - `styles/tokens.css` — warm-grey neutrals, ink primary action, blue reserved for links and
    focus (`--u-focus-ring-color`), status tints with AA text, canvas vs surface
    (`--u-canvas-bg-color`), radius 4/6/10, a flat surface lift and one overlay shadow,
    Pretendard and the 22/18/15/14/13/12/11 type ladder — light and dark. Brand tokens
    `--hs-brand`, `--hs-brand-soft`, `--hs-brand-ink` (neutral by default).
  - `styles/components.css` — 28/32/40 buttons, flat cards, side-sheet header and visible body
    scrollbar, 40px `flex-table` rows with a quiet header and no zebra, page header eyebrow and
    description, the shell's canvas and page padding.
  - `styles/patterns.css` — `hs-*` patterns: page head, saved-view tabs with counts, filter bar,
    stat strip, table card with selection toolbar and pager, plain table with row actions on
    hover, card and description list, two-column detail, callout (info · success · warning ·
    danger · note), form sections and fields, side-sheet footer, attribute label, days-left mark.
  - `styles/tailwind.css` — the Tailwind CSS v4 entry: imports the theme into Tailwind's
    `components` layer (Tailwind's preflight would otherwise beat the house layer) and maps the
    roles to utilities. `styles/tailwind-neutrals.css` (opt-in) points Tailwind's grey ramps at the
    house neutrals.
  - `styles/fonts.css` — Pretendard Variable, dynamic subset.
- Absorbs `@iyulab/enterprise/styles/preset.css`: the type scale, radius and elevation values now
  live here with the rest of the house values (enterprise drops its copy in its next minor).
- `npm test` — token contract: every light colour has a dark value (the house layer would
  otherwise leak a light value into dark mode) and the promised contrast pairs hold in both modes.
