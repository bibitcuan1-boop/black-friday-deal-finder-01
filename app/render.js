// Rendering for DealScout: turns deals into cards and fills the header stats.
// No filtering or sorting here — render.js only paints what it is given.

import { DEALS, SIGNALS, CHECKED_AT, CHECKED_LABEL } from "./deals.js";
import { discountPct, saving, money } from "./filters.js";

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const count = document.getElementById("count");
const stats = document.getElementById("stats");

function signalBadge(deal) {
  const info = SIGNALS[deal.signal];
  return `<span class="signal signal-${deal.signal}" title="${info.blurb}">${info.label}</span>`;
}

function dealCard(deal) {
  const pct = discountPct(deal);
  const saved = saving(deal);
  return `
<article class="card">
  <div class="card-top">
    <span class="category">${deal.category}</span>
    ${signalBadge(deal)}
  </div>
  <h2>${deal.name}</h2>
  <p class="store">at <b>${deal.store}</b></p>
  <div class="price-row">
    <span class="sale">${money(deal.sale)}</span>
    <span class="usual">${money(deal.usual)}</span>
    <span class="off">−${pct}%</span>
  </div>
  <p class="save">You save ${money(saved)}</p>
  <p class="note">${deal.note}</p>
  <p class="checked">Checked ${CHECKED_AT} &middot; Source: <b>${deal.source}</b></p>
  <a class="visit" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} &rarr;</a>
</article>`;
}

export function renderDeals(list, total) {
  grid.innerHTML = list.map(dealCard).join("");
  empty.hidden = list.length > 0;
  count.innerHTML = `Showing <b>${list.length}</b> of ${total} deals`;
}

export function renderStats() {
  const totalSaved = DEALS.reduce((sum, deal) => sum + saving(deal), 0);
  const best = Math.max(...DEALS.map(discountPct));
  const newLows = DEALS.filter((deal) => deal.signal === "new-low").length;
  stats.innerHTML = `
    <span class="stat"><b>${DEALS.length}</b> deals checked</span>
    <span class="stat"><b>${newLows}</b> new all-time lows</span>
    <span class="stat">up to <b>${best}% off</b></span>
    <span class="stat"><b>${money(totalSaved)}</b> total savings</span>`;
  document.getElementById("checkedLine").textContent = CHECKED_LABEL;
}
