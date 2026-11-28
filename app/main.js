// DealScout wiring: controls in, filtered deals out.
// Reads the starting state from the URL so a filtered view is shareable
// (?q=airpods&cat=TVs&min=50&sort=saving), then re-renders on every change.

import { DEALS, CATEGORIES, STORES } from "./deals.js";
import { applyFilters, sortDeals, readStateFromUrl, writeStateToUrl } from "./filters.js";
import { renderDeals, renderStats } from "./render.js";

const searchBox = document.getElementById("search");
const categoryBox = document.getElementById("category");
const storeBox = document.getElementById("store");
const minOffBox = document.getElementById("minOff");
const sortBox = document.getElementById("sort");

function fillSelect(box, values) {
  box.innerHTML = values.map((value) => `<option value="${value}">${value}</option>`).join("");
}

function currentState() {
  return {
    query: searchBox.value.trim(),
    category: categoryBox.value,
    store: storeBox.value,
    minOff: Number(minOffBox.value),
    sort: sortBox.value
  };
}

function refresh() {
  const state = currentState();
  writeStateToUrl(state);
  const visible = sortDeals(applyFilters(DEALS, state), state.sort);
  renderDeals(visible, DEALS.length);
}

function startFromUrl() {
  const state = readStateFromUrl();
  searchBox.value = state.query;
  categoryBox.value = CATEGORIES.includes(state.category) ? state.category : "All";
  storeBox.value = STORES.includes(state.store) ? state.store : "All";
  minOffBox.value = String([0, 20, 30, 40, 50].includes(state.minOff) ? state.minOff : 0);
  sortBox.value = ["discount", "saving", "price-asc", "price-desc"].includes(state.sort)
    ? state.sort
    : "discount";
}

fillSelect(categoryBox, CATEGORIES);
fillSelect(storeBox, STORES);
startFromUrl();
renderStats();
refresh();

for (const box of [searchBox, categoryBox, storeBox, minOffBox, sortBox]) {
  box.addEventListener("input", refresh);
  box.addEventListener("change", refresh);
}
