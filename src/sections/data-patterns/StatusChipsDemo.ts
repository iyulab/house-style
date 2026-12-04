import { LitElement, html } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';

import '@iyulab/components/dist/components/button/UButton.js';
import '@iyulab/components/dist/components/chip/UChip.js';
import '@iyulab/components/dist/components/icon/UIcon.js';
import '@iyulab/components/dist/components/input/UInput.js';
import '@iyulab/data-components/dist/components/u-rich-table/URichTable.js';
import type { UChip } from '@iyulab/components/dist/components/chip/UChip.js';
import type { UInput } from '@iyulab/components/dist/components/input/UInput.js';
import { Locale } from '@iyulab/components/dist/utilities/Locale.js';

import { COLUMNS, PAGED_ROWS, PAGED_PAGE_SIZE } from './constants.js';

const STATUSES = [
  { value: '', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'delivered', label: 'Delivered' },
];

/**
 * Status chips with counts — for a list whose one question is «which status». Pressing a chip filters at once; there is
 * no Search button. Each chip is `u-chip selectable`, a toggle button (`aria-pressed`), in a named group.
 */
@customElement('house-data-patterns-status-chips')
export class StatusChipsDemo extends LitElement {
  protected createRenderRoot() {
    return this;
  }

  @state() private status = '';
  @state() private keyword = '';

  /** Every criterion except the status — what the counts are taken over. A server list returns these counts with the page. */
  private get others() {
    return PAGED_ROWS.filter(row => !this.keyword
      || Locale.matchesSearch(row.customer, this.keyword) || Locale.matchesSearch(row.id, this.keyword));
  }

  private pick(e: Event) {
    const chip = e.currentTarget as UChip;
    // Pressing the chosen status again clears it; «All» stays chosen.
    this.status = chip.value === this.status ? '' : chip.value;
    this.requestUpdate();
    chip.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  render() {
    const others = this.others;
    const rows = others.filter(row => !this.status || row.status === this.status);
    return html`
      <div class="hs-page">
        <u-input type="search" label="Search" placeholder="Order or customer" .value=${this.keyword}
          @input=${(e: Event) => { this.keyword = (e.target as UInput).value ?? ''; }}></u-input>
        <!-- One line that scrolls sideways: wrapped chips would push the first rows off a phone. -->
        <div role="group" aria-label="Status" style="display: flex; gap: 8px; overflow-x: auto; padding: 3px; scrollbar-width: thin">
          ${STATUSES.map(({ value, label }) => html`<u-chip selectable rounded style="flex: none" .value=${value}
            .selected=${live(this.status === value)} color=${this.status === value ? 'primary' : 'neutral'}
            @pick=${this.pick}>${label} ${others.filter(row => !value || row.status === value).length}</u-chip>`)}
        </div>
        <u-rich-table layout="auto" data-mode="client" aria-label="Orders by status" .columns=${COLUMNS} .data=${rows}
          .pageSize=${PAGED_PAGE_SIZE} .pageSizes=${[]}></u-rich-table>
        <!-- On a phone only: the screen's main action stays in reach while the list scrolls. -->
        <u-button class="hs-fab" rounded color="primary"><u-icon slot="prefix" lib="bootstrap" name="plus-lg"></u-icon>New order</u-button>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'house-data-patterns-status-chips': StatusChipsDemo;
  }
}
