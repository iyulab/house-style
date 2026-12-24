import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';

import { Locale, type LocaleMessageKey } from '@iyulab/components/utilities/locale';
import '@iyulab/components/input';
import '@iyulab/components/field';
import '@iyulab/modern-app/dist/components/PageHeader.js';
import '@iyulab/modern-app/dist/components/GroupBox.js';
import '@iyulab/modern-app/dist/components/InfoSection.js';

/** Action labels the component library draws itself — the table below reads them from the library, not from this page. */
const SHIPPED_WORDS: LocaleMessageKey[] = ['apply', 'cancel', 'confirm', 'ok', 'close', 'copy', 'remove', 'search', 'loading'];

/**
 * §7 Voice & tone + accessibility.
 *
 * A few concrete, already-built pieces shown live, and an index of what the
 * packages' tests measure — with what nobody has measured said beside it.
 */
const REPO = 'https://github.com/iyulab';

/** What the packages' own tests measure, and where. Facts about a test run — not a statement of conformance. */
const CHECKED: { what: string; how: string; where: [label: string, href: string][] }[] = [
  {
    what: 'Text contrast 4.5 and non-text contrast 3.0 for the role colour tokens, light and dark',
    how: 'Computed from the token sheet',
    where: [['token-contrast', `${REPO}/node-components/blob/main/tests/build/token-contrast.test.ts`]],
  },
  {
    what: 'Pointer targets are 24×24 CSS px or spaced to match, and take a press where they are drawn (text size 14px and up)',
    how: 'Real presses in Chromium',
    where: [['target-size', `${REPO}/node-components/blob/main/tests/browser/target-size.browser.test.ts`]],
  },
  {
    what: 'The focus ring, a switch’s two states and an invalid field can be told apart when the system sets the colours',
    how: 'Pixels in Chromium with forced colours on',
    where: [
      ['forced-colors-focus', `${REPO}/node-components/blob/main/tests/browser/forced-colors-focus.browser.test.ts`],
      ['forced-colors-state', `${REPO}/node-components/blob/main/tests/browser/forced-colors-state.browser.test.ts`],
    ],
  },
  {
    what: 'A field’s label and description reach the control inside it as its accessible name and description',
    how: 'Chromium',
    where: [['field-label-association', `${REPO}/node-components/blob/main/tests/browser/field-label-association.browser.test.ts`]],
  },
  {
    what: 'What a screen reader said over links in a chat message and in the app shell',
    how: 'NVDA with Chromium on Windows, 12 October 2026 — chat-components 0.25.1 and modern-app 0.52.1. Not repeated on later versions',
    where: [],
  },
];

@customElement('house-voice-a11y-section')
export class VoiceA11ySection extends LitElement {
  protected createRenderRoot() {
    return this;
  }

  render() {
    return html`
      <u-page-header
        title="Voice, tone & accessibility"
        subtitle="Focus visibility, where focus lands, and keyboard interaction"
      ></u-page-header>

      <u-group-box level="2" title="Focus visibility">
        <u-info-section min="200">
          <u-field label="Focus me"><u-input placeholder="Tab to this field"></u-input></u-field>
        </u-info-section>
      </u-group-box>

      <u-group-box level="2" title="Keyboard interaction">
        <p>
          The date picker on the Data patterns page follows the WAI-ARIA Date Picker
          Dialog pattern — arrow keys move between days, Enter selects, Escape closes —
          built into the component rather than left for each consumer to implement.
        </p>
        <p>
          The component library ships its own contrast-ramp generation tooling,
          used when deriving new color ramps rather than picking values by eye.
        </p>
      </u-group-box>

      <u-group-box level="2" title="Where focus lands when a screen opens">
        <p>
          A screen whose job starts with typing — a scan field, a search box, a sign-in form, a
          new-record form — marks that one control with <code>autofocus</code>. Nothing else is
          needed: the app shell focuses it when the route finishes (through component shadow roots,
          after the screen has rendered, for Lit and React screens alike), and a modal
          <code>u-dialog</code> or <code>u-drawer</code> does the same when it opens. A screen that
          marks nothing gets the content area, so the keyboard scrolls it straight away.
        </p>
        <p>
          Two places move no focus on their own, by design: a route outside the shell (a sign-in
          page with no sidebar), and a <code>non-modal</code> drawer or dialog, which leaves the page
          behind it usable. There the screen calls <code>focus()</code> itself — the reference app's
          sign-in page does exactly that when its panel opens.
        </p>
        <p>
          Mark one control per screen, and only where typing is the first thing a person does — on a
          dashboard or a record page, pulling focus into a field skips everything a screen-reader
          user would otherwise hear first.
        </p>
      </u-group-box>

      <u-group-box level="2" title="Words — the labels the components already use">
        <p>
          There is no separate glossary: an action is called what the shipped components call it, so a
          button an app writes and a button a component draws read alike.
        </p>
        <table class="hs-table hs-table--compact">
          <thead>
            <tr><th>English</th><th>Korean</th></tr>
          </thead>
          <tbody>
            ${SHIPPED_WORDS.map(
              (key) => html`<tr>
                <td>${Locale.getValue(key, undefined, 'en')}</td>
                <td lang="ko">${Locale.getValue(key, undefined, 'ko')}</td>
              </tr>`,
            )}
          </tbody>
        </table>
        <p>
          Words the component library does not draw follow the package that does:
          <span lang="ko" style="word-break: keep-all">저장</span> (Save) and <span lang="ko" style="word-break: keep-all">삭제</span> (Delete) as in the data tables,
          <span lang="ko" style="word-break: keep-all">뒤로</span> for going back a page and <span lang="ko" style="word-break: keep-all">이전</span> /
          <span lang="ko" style="word-break: keep-all">다음</span> for a wizard's steps as in the app shell.
        </p>
      </u-group-box>

      <u-group-box level="2" title="What has been checked">
        <p>
          These are measurements, not a statement of conformance: a finished app is what conforms, and
          what an app draws itself is its own to check. The tests run in Chromium before every release of
          the package they belong to.
        </p>
        <ul style="max-width: 68ch; display: grid; gap: 0.75em">
          ${CHECKED.map(
            ({ what, how, where }) => html`<li>
              ${what}.<br />
              ${how}${where.map(([label, href], i) => html`${i ? ', ' : ' — '}<a href=${href}>${label}</a>`)}.
            </li>`,
          )}
        </ul>
        <p>
          <strong>Not checked:</strong> VoiceOver and TalkBack on a real device, a screen reader other than
          NVDA, and an audit by anyone outside the project. The component library’s
          <a href=${`${REPO}/node-components#accessibility`}>README</a> lists each criterion with its test, and which
          of the 33 items of the Korean guideline (KWCAG 2.2) an app has to see to itself.
        </p>
      </u-group-box>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'house-voice-a11y-section': VoiceA11ySection;
  }
}
