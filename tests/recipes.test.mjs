// House recipes — contract tests (node --test, no dependencies).
//
// ⑴ A plain link takes the house link colour, at zero specificity — a class on the link and any
//   application rule still win.
// ⑵ Links the patterns style as something else (a card, a tab) do not inherit the link look.
// ⑶ A table's totals are separated from the body by one line, not one per totals row.
// ⑷ The list page's filters row keeps the page's bottom alignment.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const read = name => readFileSync(fileURLToPath(new URL(`../styles/${name}`, import.meta.url)), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '');

/** Declarations of the first rule whose selector list is exactly `selector`. */
function rule(source, selector) {
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m;
  while ((m = re.exec(source))) {
    if (m[1].trim().replace(/\s+/g, ' ') === selector) {
      const map = new Map();
      for (const d of m[2].matchAll(/([\w-]+)\s*:\s*([^;]+);/g)) map.set(d[1], d[2].trim());
      return map;
    }
  }
  return undefined;
}

const components = read('components.css');
const patterns = read('patterns.css');

test('a plain link takes the house link colour at zero specificity', () => {
  const link = rule(components, ':where(a:any-link)');
  assert.ok(link, 'components.css has a `:where(a:any-link)` rule');
  assert.equal(link.get('color'), 'var(--u-link-txt-color)');
});

test('one line separates the totals from the body', () => {
  assert.equal(rule(patterns, '.hs-table tfoot td')?.has('border-top'), false,
    'every totals row would get the line');
  assert.equal(rule(patterns, '.hs-table tfoot tr:first-child td')?.get('border-top'),
    '1px solid var(--u-border-color)');
});

test('a small tag stays an 18px mark under the house tag padding', () => {
  assert.equal(rule(components, 'u-tag')?.get('--tag-padding-block'), '1px');
  assert.equal(rule(components, "u-tag[size='sm']")?.get('--tag-padding-block'), '0',
    'the house padding on every tag would make the small step 20px');
});

test('tabs draw the current tab in the preset tab colour (accent ink · ink under warm)', () => {
  assert.equal(rule(components, 'u-tab-nav')?.get('--tab-nav-color'), 'var(--hs-tab-current-color)');
  assert.equal(rule(components, 'u-tab-panel')?.get('--tab-panel-color'), 'var(--hs-tab-current-color)');
  assert.equal(rule(components, ':is(u-tab-nav, u-tab-panel) u-tab[active]')?.get('font-weight'), '600');
});

test('a tag is a pill', () => {
  assert.equal(rule(components, 'u-tag')?.get('border-radius'), 'var(--u-radius-pill, 9999px)');
});

test('the contrast preset re-scopes the neutral roles inside the sidebar to the shell', () => {
  const shell = rule(components, ":root[hs-palette='contrast'] u-sidebar-layout::part(sidebar)");
  assert.ok(shell, 'components.css scopes the shell');
  for (const role of ['--u-bg-color', '--u-txt-color', '--u-txt-color-weak', '--u-bg-color-hover', '--u-border-color']) {
    assert.match(shell.get(role) ?? '', /^var\(--hs-shell-/, role);
  }
});

test('an inline alert puts its actions in a right-hand column', () => {
  const container = rule(components, 'u-alert[inline]::part(container)');
  assert.equal(container?.get('display'), 'grid');
  // In a narrow place two actions used to leave the title one word per line.
  assert.equal(container?.get('grid-template-columns'), 'minmax(0, 1fr) fit-content(50%)');
  const footer = rule(components, 'u-alert[inline]::part(footer)');
  assert.equal(footer?.get('grid-column'), '2');
  assert.equal(footer?.get('grid-row'), '1 / span 2');
  assert.equal(footer?.get('flex-wrap'), 'wrap');
});

test('the 0.4.0 deprecations are gone', () => {
  for (const cls of ['.hs-page-head', '.hs-kbd', '.hs-stats', '.hs-stat', '.hs-sheet-footer']) {
    assert.equal(rule(patterns, cls), undefined, `${cls} was removed in 0.5.0`);
  }
});

// ⑷ The list page's filters row keeps the page's own bottom alignment — a field with a visible label stays level with
//   the buttons beside it. Centring it put a button level with the middle of «label + field», about 10px above the field.
test('the list page filters row does not override the page alignment', () => {
  const filters = rule(components, 'u-list-page::part(filters)');
  assert.ok(filters, 'components.css styles the filters row');
  assert.equal(filters.has('align-items'), false, 'the page aligns the row to the bottom (`flex-end`)');
});

// ⑸ Cell marks stand alone, so a table that renders cells in a shadow root can adopt the file as a constructable
//   stylesheet (`table.stylesheets = [sheet]`). A constructable sheet rejects `@import`, and the page theme still gets
//   the marks through patterns.css.
test('cell marks stand alone and the page theme still imports them', () => {
  const raw = readFileSync(fileURLToPath(new URL('../styles/marks.css', import.meta.url)), 'utf8');
  const marks = raw.replace(/\/\*[\s\S]*?\*\//g, '');
  assert.equal(/@import|@layer/.test(marks), false, 'marks.css has no @import and no layer of its own');
  for (const cls of ['.hs-num', '.hs-id', '.hs-empty', '.hs-due', '.hs-due--soon', '.hs-due--over']) {
    assert.ok(rule(marks, cls), `marks.css defines ${cls}`);
    assert.equal(rule(patterns, cls), undefined, `${cls} is defined once — in marks.css`);
  }
  const src = readFileSync(fileURLToPath(new URL('../styles/patterns.css', import.meta.url)), 'utf8');
  assert.match(src, /@import '\.\/marks\.css' layer\(iyu\.house\);/);
});

// ⑸ A table that scrolls inside its own box keeps its head (and, opted in, its totals) in view. The borders are separate
//   there: collapsed borders belong to the table and scroll away from the cell that stays.
test('the sticky head and totals variants keep their rows and borders in view', () => {
  const both = rule(patterns, '.hs-table--sticky-head, .hs-table--sticky-foot');
  assert.equal(both?.get('border-collapse'), 'separate');
  assert.equal(both?.get('border-spacing'), '0');
  const head = rule(patterns, '.hs-table--sticky-head thead');
  assert.equal(head?.get('position'), 'sticky');
  assert.equal(head?.get('inset-block-start'), '0');
  const foot = rule(patterns, '.hs-table--sticky-foot tfoot');
  assert.equal(foot?.get('position'), 'sticky');
  assert.equal(foot?.get('inset-block-end'), '0');
  assert.equal(rule(patterns, '.hs-table--sticky-foot tfoot :is(td, th)')?.get('background'), 'var(--u-bg-color-raised)',
    'rows pass under the totals — their cells need an opaque surface');
});

test('the floating main action and the header button it replaces never show together', () => {
  const at = patterns.indexOf('@media (max-width: 767.98px)');
  assert.ok(at > 0, 'patterns.css has the phone block');
  assert.equal(rule(patterns.slice(0, at), '.hs-fab')?.get('display'), 'none');
  const phone = patterns.slice(patterns.indexOf('{', at) + 1);
  assert.equal(rule(phone, '.hs-wide-only')?.get('display'), 'none');
  assert.equal(rule(phone, '.hs-fab')?.get('display'), 'flex');
  assert.equal(rule(phone, '.hs-fab')?.get('position'), 'sticky');
});

test('the detail side keeps 340px unless the wide side is asked for', () => {
  assert.equal(rule(patterns, '.hs-detail__cols > :last-child:not(:first-child)')?.get('min-width'), 'min(var(--hs-detail-side, 340px), 100%)');
  assert.equal(rule(patterns, '.hs-detail__cols--wide-side')?.get('--hs-detail-side'), '372px');
});

test('a panel draws its surface and leaves the inset to its parts', () => {
  const panel = rule(patterns, '.hs-panel');
  assert.equal(panel?.get('background'), 'var(--u-panel-bg-color)');
  assert.equal(panel?.has('padding'), false, 'tables and split columns run to the edge');
  assert.equal(rule(patterns, '.hs-panel__head > :last-child:not(:first-child)')?.get('margin-inline-start'), 'auto');
});

test('a sum row writes each operator before its figure, and drops them when the row folds', () => {
  assert.equal(rule(patterns, '.hs-sum-row > div[data-op]::before')?.get('content'), 'attr(data-op)');
  assert.equal(rule(patterns, '.hs-sum-row dd')?.get('font-variant-numeric'), 'tabular-nums');
  const phone = patterns.slice(patterns.lastIndexOf('@media (max-width: 767.98px)'));
  assert.equal(rule(phone, '.hs-sum-row > div[data-op]::before')?.get('display'), 'none');
  assert.equal(rule(phone, '.hs-sum-row > div:last-child')?.get('grid-column'), '1 / -1');
});

test('the current step is twice as thick as its neighbours and its name is bold, also inside other components', () => {
  assert.match(components, /:root\s*\{[^}]*--steps-bar-height:\s*4px;[^}]*--steps-current-bar-height:\s*8px;[^}]*--steps-current-title-weight:\s*700;/);
});

test('time lanes draw what is under way in the «now» role, which follows the accent', () => {
  assert.equal(rule(components, 'd-time-lanes')?.get('--d-lanes-now-color'), 'var(--hs-now-color)');
  assert.match(read('tokens.css'), /--hs-now-color:\s*var\(--hs-accent\);/);
});

test('a density tier is scoped to the element that asks for it, and moves the rows with the controls', () => {
  const compact = rule(components, "[hs-density='compact']");
  assert.equal(compact?.get('--hs-row'), '36px');
  assert.equal(compact?.has('--u-density'), false, 'compact keeps the text size — the step is the padding');
  const touch = rule(components, "[hs-density='touch']");
  assert.equal(touch?.get('--u-density'), '16px');
  assert.equal(touch?.get('--u-target-size'), '44px');
  assert.equal(touch?.get('--hs-row'), '60px');
  assert.doesNotMatch(read('tokens.css'), /hs-density/, 'the root ladder is not touched');
});

test('a verdict takes its face, edge and stripe from one role, and says it without colour alone', () => {
  const tokens = read('tokens.css');
  for (const role of ['info', 'success', 'warning', 'danger']) {
    assert.match(tokens, new RegExp(`--hs-${role}-surface:\\s*color-mix\\([^;]*--u-${role}-color-weakest`));
    const toned = rule(patterns, `.hs-verdict[data-tone='${role}']`);
    assert.equal(toned?.get('--hs-verdict-surface'), `var(--hs-${role}-surface)`);
    assert.equal(toned?.get('--hs-verdict-tone'), `var(--u-${role}-color-strong)`, 'text on the face is the strong step');
  }
  assert.equal(rule(patterns, '.hs-verdict::before')?.get('background'), 'var(--hs-verdict-tone)');
  assert.equal(rule(patterns, ".hs-verdict[data-tone='pending']")?.get('border-style'), 'dashed');
  assert.equal(rule(patterns, '.hs-verdict__title')?.get('font-size'), 'var(--hs-text-signal-size, 64px)');
});
