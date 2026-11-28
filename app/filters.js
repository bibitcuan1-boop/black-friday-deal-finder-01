// Filtering and sorting for DealScout. Pure functions only — no DOM here,
// so the rules are easy to test and easy to read.

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saving(deal) {
  return deal.usual - deal.sale;
}

export function money(amount) {
  return "$" + amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function matchesSearch(deal, query) {
  if (!query) return true;
  const hay = (deal.name + " " + deal.category + " " + deal.store).toLowerCase();
  return query.toLowerCase().split(/\s+/).every((word) => hay.includes(word));
}

export function applyFilters(deals, state) {
  return deals.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountPct(deal) < state.minOff) return false;
    return matchesSearch(deal, state.query);
  });
}

const SORTERS = {
  discount: (a, b) => discountPct(b) - discountPct(a) || saving(b) - saving(a),
  saving: (a, b) => saving(b) - saving(a) || discountPct(b) - discountPct(a),
  "price-asc": (a, b) => a.sale - b.sale,
  "price-desc": (a, b) => b.sale - a.sale
};

export function sortDeals(deals, key) {
  const sorter = SORTERS[key] || SORTERS.discount;
  return [...deals].sort(sorter);
}

export function readStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return {
    query: params.get("q") || "",
    category: params.get("cat") || "All",
    store: params.get("store") || "All",
    minOff: Number(params.get("min") || 0),
    sort: params.get("sort") || "discount"
  };
}

export function writeStateToUrl(state) {
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.category !== "All") params.set("cat", state.category);
  if (state.store !== "All") params.set("store", state.store);
  if (state.minOff > 0) params.set("min", String(state.minOff));
  if (state.sort !== "discount") params.set("sort", state.sort);
  const next = params.toString();
  const url = next ? "?" + next : window.location.pathname;
  window.history.replaceState(null, "", url);
}
