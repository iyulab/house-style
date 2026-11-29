import { LitElement, html } from 'lit';
import { customElement, state } from 'lit/decorators.js';

import '@iyulab/components/dist/components/input/UInput.js';

/** One line of the sheet. Amounts are whole currency units. */
interface Line { id: string; item: string; qty: number; price: number; }

/**
 * A document-like screen: `.hs-sheet` is one surface with a heavy rule under its head, and its sections continue on
 * that surface. The lines are a `.hs-table.hs-table--editable` — plain fields that read as text until pointed at or
 * focused; the amount is `readonly` (computed) and a zero stays quiet with `.hs-zero`.
 *
 * The demo renders into light DOM so the page's house classes reach it.
 */
@customElement('house-sheet-demo')
export class SheetDemo extends LitElement {
  @state() private lines: Line[] = [
    { id: 'a', item: 'Train, round trip', qty: 1, price: 59800 },
    { id: 'b', item: 'Lodging, one night', qty: 1, price: 88000 },
    { id: 'c', item: 'Local transport', qty: 0, price: 12000 },
  ];

  protected createRenderRoot() { return this; }

  render() {
    const total = this.lines.reduce((sum, l) => sum + l.qty * l.price, 0);
    return html`
      <article class="hs-sheet" aria-labelledby="sheet-demo-title">
        <header class="hs-sheet__head">
          <h3 class="hs-sheet__title" id="sheet-demo-title">TRIP EXPENSES</h3>
        </header>
        <section class="hs-sheet__section">
          <dl class="hs-dl">
            <dt>Traveller</dt><dd>J. Kim</dd>
            <dt>Period</dt><dd>2026-11-23 – 2026-11-24</dd>
          </dl>
        </section>
        <section class="hs-sheet__section">
          <table class="hs-table hs-table--editable">
            <thead>
              <tr><th>Item</th><th class="hs-num">Qty</th><th class="hs-num">Unit price</th><th class="hs-num">Amount</th></tr>
            </thead>
            <tbody>
              ${this.lines.map((line) => html`
                <tr>
                  <td><u-input appearance="plain" aria-label="Item" .value=${line.item}
                    @change=${(e: Event) => this.edit(line.id, { item: (e.target as HTMLInputElement).value })}></u-input></td>
                  <td class="hs-num"><u-input appearance="plain" inputmode="numeric" aria-label="Qty" chars="4"
                    class=${line.qty ? '' : 'hs-zero'} .value=${String(line.qty)}
                    @change=${(e: Event) => this.edit(line.id, { qty: Number((e.target as HTMLInputElement).value) || 0 })}></u-input></td>
                  <td class="hs-num"><u-input appearance="plain" inputmode="numeric" aria-label="Unit price" chars="8" .value=${String(line.price)}
                    @change=${(e: Event) => this.edit(line.id, { price: Number((e.target as HTMLInputElement).value) || 0 })}></u-input></td>
                  <td class="hs-num"><u-input appearance="plain" readonly aria-label="Amount" chars="9"
                    class=${line.qty * line.price ? '' : 'hs-zero'} .value=${(line.qty * line.price).toLocaleString('en')}></u-input></td>
                </tr>`)}
            </tbody>
            <tfoot>
              <tr><td colspan="3">Total</td><td class="hs-num">${total.toLocaleString('en')}</td></tr>
            </tfoot>
          </table>
        </section>
      </article>
    `;
  }

  private edit(id: string, change: Partial<Line>) {
    this.lines = this.lines.map((l) => (l.id === id ? { ...l, ...change } : l));
  }
}
