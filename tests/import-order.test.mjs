// Published stylesheets — `@import` contract (node --test, no dependencies).
//
// A CSS `@import` takes effect only before every rule: after `@charset` and `@layer a, b;` statements, and nothing else.
// A later one is ignored by browsers and bundlers without an error, so the imported file's rules are simply absent.
//
// ⑴ No published stylesheet carries an `@import` that comes too late.
// ⑵ Following the imports that do take effect from the package entry reaches the cell marks.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('../styles/', import.meta.url));
const sheets = readdirSync(dir).filter(name => name.endsWith('.css'));

/** The top-level statements of a stylesheet, in order: `{ text, line, block }`. */
function statements(source) {
  // Comments are blanked, not removed, so line numbers stay true.
  const css = source.replace(/\/\*[\s\S]*?\*\//g, c => c.replace(/[^\n]/g, ' '));
  const out = [];
  let depth = 0;
  let start = 0;
  let quote = '';
  const push = (end, block) => {
    const raw = css.slice(start, end);
    const text = raw.trim();
    if (text) out.push({ text, block, line: css.slice(0, start + raw.indexOf(text[0])).split('\n').length });
  };
  for (let i = 0; i < css.length; i++) {
    const ch = css[i];
    if (quote) {
      if (ch === '\\') i++;
      else if (ch === quote) quote = '';
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '{') {
      if (depth++ === 0) push(i, true);
    } else if (ch === '}') {
      if (--depth === 0) start = i + 1;
    } else if (ch === ';' && depth === 0) {
      push(i, false);
      start = i + 1;
    }
  }
  return out;
}

/** Splits the top-level `@import` statements into those that take effect and those that are ignored. */
function imports(source) {
  const effective = [];
  const ignored = [];
  let open = true;
  for (const { text, line, block } of statements(source)) {
    if (!block && text.startsWith('@import')) {
      const target = text.match(/^@import\s+(?:url\()?\s*['"]?([^'")\s]+)/)?.[1];
      (open ? effective : ignored).push({ target, line });
    } else if (block || !/^@(charset|layer)\b/.test(text)) open = false;
  }
  return { effective, ignored };
}

const read = name => readFileSync(new URL(name, new URL('../styles/', import.meta.url)), 'utf8');

test('no published stylesheet imports after a rule', () => {
  assert.ok(sheets.length > 1, 'the styles directory has stylesheets');
  const late = sheets.flatMap(name => imports(read(name)).ignored.map(i => `${name}:${i.line} ${i.target}`));
  assert.deepEqual(late, [], 'these `@import`s are ignored — move them above the first rule');
});

test('the package entry reaches the cell marks through imports that take effect', () => {
  const seen = new Set();
  const follow = name => {
    if (seen.has(name)) return;
    seen.add(name);
    for (const { target } of imports(read(name)).effective) {
      if (target?.startsWith('./')) follow(target.slice(2));
    }
  };
  follow('index.css');
  assert.ok(seen.has('marks.css'), `index.css loads ${[...seen].join(', ')} — not marks.css`);
});
