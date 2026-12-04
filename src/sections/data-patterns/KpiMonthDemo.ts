import { LitElement, html } from 'lit';
import { customElement, state } from 'lit/decorators.js';

import '@iyulab/components/dist/components/button/UButton.js';
import '@iyulab/components/dist/components/icon/UIcon.js';
import '@iyulab/components/dist/components/progress-bar/UProgressBar.js';
import '@iyulab/components/dist/components/progress-ring/UProgressRing.js';
import '@iyulab/modern-app/dist/components/InfoSection.js';
import '@iyulab/modern-app/dist/components/InfoField.js';
// The line chart, and the sheet that gives it the page's colours.
import '@iyulab/u-widgets/charts';
import '@iyulab/u-widgets/themes/components.css';
import { Locale } from '@iyulab/components/dist/utilities/Locale.js';

/** New deals per month; no figure was recorded for some months. */
const DEALS: Record<string, number> = {
  '2025-12': 4, '2026-01': 6, '2026-02': 5, '2026-04': 8, '2026-05': 9, '2026-06': 7, '2026-07': 10, '2026-08': 9,
  '2026-10': 12, '2026-11': 11, '2026-12': 14,
};
const THIS_MONTH = '2026-12';

const addMonths = (month: string, n: number) => {
  const [y, m] = month.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1 + n)).toISOString().slice(0, 7);
};
const monthName = (month: string) =>
  new Intl.DateTimeFormat(Locale.get(), { year: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${month}-01`));

/** A line of 96 × 32 px: no axes, no points, no tooltip — the shape of a year. A month without a figure stays a gap. */
const trendSpec = (month: string) => ({
  widget: 'chart.line',
  data: Array.from({ length: 12 }, (_, i) => addMonths(month, i - 11)).map(m => ({ month: m, deals: DEALS[m] ?? null })),
  mapping: { x: 'month', y: 'deals' },
  options: {
    echarts: {
      xAxis: { show: false },
      yAxis: { show: false, scale: true },
      grid: { left: 2, right: 2, top: 2, bottom: 2, containLabel: false },
      tooltip: { show: false },
      series: [{ symbol: 'none' }],
    },
  },
});

/**
 * A monthly KPI screen: the month bar, and tiles that carry a small picture in `visual`. The figure and the line under it
 * say everything in words; the picture repeats it for the eye, so it is hidden from assistive technology.
 */
@customElement('house-data-patterns-kpi-month')
export class KpiMonthDemo extends LitElement {
  protected createRenderRoot() {
    return this;
  }

  @state() private month = THIS_MONTH;

  render() {
    const prev = addMonths(this.month, -1);
    const next = addMonths(this.month, 1);
    const deals = DEALS[this.month];
    return html`
      <div class="hs-page">
        <div role="group" aria-label="Month" style="display: flex; align-items: center; gap: 4px; flex-wrap: wrap">
          <u-button appearance="plain" aria-label=${`Previous month, ${monthName(prev)}`} @click=${() => { this.month = prev; }}>
            <u-icon lib="bootstrap" name="chevron-left"></u-icon></u-button>
          <strong aria-live="polite" style="min-width: 9em; text-align: center">${monthName(this.month)}</strong>
          <u-button appearance="plain" aria-label=${`Next month, ${monthName(next)}`} @click=${() => { this.month = next; }}>
            <u-icon lib="bootstrap" name="chevron-right"></u-icon></u-button>
          <u-button appearance="outlined" @click=${() => { this.month = THIS_MONTH; }}>This month</u-button>
        </div>
        <u-info-section min="220">
          <u-info-field appearance="tile" size="xl" label="New deals" unit=${deals === undefined ? '' : 'deals'} .value=${deals}
            blank-reason="No figure for this month" .trendLabel=${deals === undefined ? undefined : 'Last 12 months'}>
            <uw-chart slot="visual" aria-hidden="true" style="width: 96px; height: 32px" .spec=${trendSpec(this.month)}></uw-chart>
          </u-info-field>
          <u-info-field appearance="tile" size="xl" label="On-time delivery" unit="%" .value=${95.2} .trendLabel=${'From 90% to a target of 98%'}>
            <u-progress-bar slot="visual" aria-hidden="true" style="width: 96px" min="90" max="98" value="95.2"></u-progress-bar>
          </u-info-field>
          <u-info-field appearance="tile" size="xl" label="Weighted achievement" unit="%" .value=${62} .trendLabel=${'Three goals, by weight'}>
            <u-progress-ring slot="visual" aria-hidden="true" style="--progress-ring-size: 40px; --progress-ring-track-width: 12" value="62"></u-progress-ring>
          </u-info-field>
        </u-info-section>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'house-data-patterns-kpi-month': KpiMonthDemo;
  }
}
