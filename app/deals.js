// Deal data for DealScout — Black Friday 2026.
// Every price below was read by the maker on 28 Nov 2026 (about 07:30 WIB)
// from the store or the deals source named on each deal. Sale and usual
// prices are in US dollars; the discount is computed from the two prices,
// never typed in by hand, so the numbers always add up.

export const CHECKED_AT = "28 Nov 2026, 07:30 WIB";
export const CHECKED_LABEL = "Prices checked " + CHECKED_AT + " — check the store before you buy, prices move fast on Black Friday weekend.";

export const DEALS = [
  {
    id: "airpods-pro-3",
    name: "Apple AirPods Pro 3",
    category: "Audio",
    store: "Amazon",
    sale: 149.00,
    usual: 249.00,
    url: "https://www.amazon.com/s?k=AirPods+Pro+3",
    source: "MacRumors",
    signal: "new-low",
    note: "All-time low, $100 off. MacRumors calls it the best price of the season."
  },
  {
    id: "sony-xm5",
    name: "Sony WH-1000XM5 Noise Cancelling Headphones",
    category: "Audio",
    store: "Best Buy",
    sale: 169.99,
    usual: 399.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    source: "The Verge",
    signal: "new-low",
    note: "Lowest price ever for a new pair; $29 under last month's best. Doorbuster, ends 28 Nov."
  },
  {
    id: "beats-360",
    name: "Beats 360 Headphones",
    category: "Audio",
    store: "Amazon",
    sale: 249.00,
    usual: 349.00,
    url: "https://www.amazon.com/s?k=Beats+360+headphones",
    source: "MacRumors",
    signal: "strong",
    note: "First big discount on the brand-new model; earlier cuts were only about $20."
  },
  {
    id: "sony-xm6",
    name: "Sony WH-1000XM6 Noise Cancelling Headphones",
    category: "Audio",
    store: "Amazon",
    sale: 348.00,
    usual: 450.00,
    url: "https://www.amazon.com/s?k=Sony+WH-1000XM6",
    source: "CNN Underscored",
    signal: "strong",
    note: "The current flagship model at $102 off; the older XM5 is cheaper, this is the newer set."
  },
  {
    id: "watch-se-3",
    name: "Apple Watch SE 3 (40mm GPS)",
    category: "Wearables",
    store: "Amazon",
    sale: 179.00,
    usual: 249.00,
    url: "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm",
    source: "MacRumors",
    signal: "new-low",
    note: "All-time low and the first discount on the SE 3 this Black Friday season."
  },
  {
    id: "watch-series-12",
    name: "Apple Watch Series 12 (42mm GPS)",
    category: "Wearables",
    store: "Amazon",
    sale: 299.00,
    usual: 399.00,
    url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm",
    source: "MacRumors",
    signal: "new-low",
    note: "All-time low, $100 off; Best Buy matches the price."
  },
  {
    id: "watch-ultra-3",
    name: "Apple Watch Ultra 3",
    category: "Wearables",
    store: "Best Buy",
    sale: 549.00,
    usual: 799.00,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+Watch+Ultra+3",
    source: "MacRumors",
    signal: "new-low",
    note: "All-time low, a $250 cut on the previous-generation Ultra."
  },
  {
    id: "macbook-air-m5-15",
    name: "Apple MacBook Air 15-inch, M5 (16GB / 1TB)",
    category: "Computers",
    store: "Amazon",
    sale: 1399.99,
    usual: 1799.00,
    url: "https://www.amazon.com/s?k=MacBook+Air+15+inch+M5+1TB",
    source: "MacRumors",
    signal: "new-low",
    note: "$399 markdown and another all-time low for Black Friday."
  },
  {
    id: "macbook-pro-m6-14",
    name: "Apple MacBook Pro 14-inch, M6 (16GB / 1TB)",
    category: "Computers",
    store: "Amazon",
    sale: 1749.00,
    usual: 1999.00,
    url: "https://www.amazon.com/s?k=MacBook+Pro+14+inch+M6+1TB",
    source: "MacRumors",
    signal: "strong",
    note: "Brand-new model, $250 off at launch season; the cheapest M6 Pro yet."
  },
  {
    id: "macbook-neo-256",
    name: "Apple MacBook Neo 256GB",
    category: "Computers",
    store: "Amazon",
    sale: 599.99,
    usual: 699.00,
    url: "https://www.amazon.com/s?k=MacBook+Neo+256GB",
    source: "MacRumors",
    signal: "strong",
    note: "Matches the best price seen since Apple's summer price increases."
  },
  {
    id: "ipad-air-m4-11",
    name: "Apple iPad Air 11-inch, M4 (128GB Wi-Fi)",
    category: "Computers",
    store: "Amazon",
    sale: 649.00,
    usual: 749.00,
    url: "https://www.amazon.com/s?k=iPad+Air+11+inch+M4+128GB",
    source: "MacRumors",
    signal: "strong",
    note: "$100 off nearly every M4 iPad Air model; best price since the summer hikes."
  },
  {
    id: "lg-c6-65",
    name: "LG C6 65-inch OLED evo 4K TV",
    category: "TVs",
    store: "Amazon",
    sale: 1399.99,
    usual: 2699.99,
    url: "https://www.amazon.com/s?k=LG+C6+65+inch+OLED+TV",
    source: "TechRadar",
    signal: "new-low",
    note: "Never seen cheaper — TechRadar's favourite TV of the year, $1,300 off."
  },
  {
    id: "lg-b6-48",
    name: "LG B6 48-inch OLED 4K TV",
    category: "TVs",
    store: "Best Buy",
    sale: 599.00,
    usual: 1199.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+B6+48+inch+OLED+TV",
    source: "TechRadar",
    signal: "new-low",
    note: "Record low of $699 from a couple of months ago already smashed — now $599."
  },
  {
    id: "samsung-s90h-65",
    name: "Samsung S90H 65-inch OLED 4K TV",
    category: "TVs",
    store: "Best Buy",
    sale: 1399.99,
    usual: 2699.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+S90H+65+inch+OLED+TV",
    source: "The Shortcut",
    signal: "new-low",
    note: "Lowest price ever tracked for this 2026 OLED; $1,300 off list."
  },
  {
    id: "tcl-qm6k-65",
    name: "TCL 65-inch QM6K QD Mini-LED 4K TV",
    category: "TVs",
    store: "Best Buy",
    sale: 598.00,
    usual: 749.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+QM6K+65+inch+TV",
    source: "TechRadar",
    signal: "strong",
    note: "Already at a historic low for a 144Hz QD Mini-LED set; the 75-inch is $699.99 at Best Buy."
  },
  {
    id: "switch-2-bundle",
    name: "Nintendo Switch 2 + Mario Kart World Bundle",
    category: "Gaming",
    store: "Best Buy",
    sale: 499.99,
    usual: 549.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Nintendo+Switch+2+Mario+Kart+World+bundle",
    source: "Nintendo, via Dealizard",
    signal: "routine",
    note: "Nintendo's own confirmed Black Friday price, 22 Nov–5 Dec — a real cut, but only 9%."
  },
  {
    id: "ps5-slim-bundle",
    name: "PlayStation 5 Slim Digital + Red DualSense Bundle",
    category: "Gaming",
    store: "Walmart",
    sale: 699.99,
    usual: 749.99,
    url: "https://www.walmart.com/search?q=PlayStation+5+Slim+Digital+Red+DualSense+bundle",
    source: "ComicBook",
    signal: "routine",
    note: "Only $50 off the bundle — the console itself barely moves; buy it for the bundle, not the discount."
  },
  {
    id: "dyson-v12",
    name: "Dyson V12 Detect Slim Cordless Vacuum",
    category: "Home",
    store: "Walmart",
    sale: 429.99,
    usual: 729.99,
    url: "https://www.walmart.com/search?q=Dyson+V12+Detect+Slim",
    source: "ComicBook",
    signal: "strong",
    note: "$300 off list — one of the deepest Dyson cuts of the Walmart sale."
  },
  {
    id: "dyson-v10-restored",
    name: "Dyson V10 Animal+ Cordless Vacuum (Restored)",
    category: "Home",
    store: "Walmart",
    sale: 199.99,
    usual: 349.99,
    url: "https://www.walmart.com/search?q=Dyson+V10+Animal+restored",
    source: "ComicBook",
    signal: "strong",
    note: "Restored, not new — that is why it is this cheap. Same V10 cleaning head, shorter warranty."
  },
  {
    id: "nespresso-vertuo-pop",
    name: "Nespresso Vertuo Pop Coffee Machine",
    category: "Home",
    store: "Walmart",
    sale: 59.00,
    usual: 119.00,
    url: "https://www.walmart.com/search?q=Nespresso+Vertuo+Pop",
    source: "TechRadar",
    signal: "strong",
    note: "Half price at Walmart for Black Friday — the cheapest way into Vertuo pods."
  },
  {
    id: "fire-tv-stick-4k",
    name: "Amazon Fire TV Stick 4K (Newest Model)",
    category: "Smart Home",
    store: "Amazon",
    sale: 19.99,
    usual: 59.99,
    url: "https://www.amazon.com/s?k=Fire+TV+Stick+4K+newest+model",
    source: "9to5Google",
    signal: "new-low",
    note: "All-time low, 67% off — the 4K line has hit about $20 every Black Friday on record."
  },
  {
    id: "ring-doorbell-2k",
    name: "Ring Battery Doorbell 2K",
    category: "Smart Home",
    store: "Amazon",
    sale: 39.99,
    usual: 99.99,
    url: "https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K",
    source: "9to5Google",
    signal: "new-low",
    note: "Lowest price on the newest 2K doorbell; video recording still needs a Ring plan."
  },
  {
    id: "echo-dot",
    name: "Amazon Echo Dot (Newest Model)",
    category: "Smart Home",
    store: "Amazon",
    sale: 55.00,
    usual: 100.00,
    url: "https://www.amazon.com/s?k=Echo+Dot+newest+model",
    source: "9to5Google",
    signal: "new-low",
    note: "New all-time low on the latest Echo Dot, $45 off."
  }
];

export const CATEGORIES = ["All", "Audio", "Wearables", "Computers", "TVs", "Gaming", "Home", "Smart Home"];
export const STORES = ["All", "Amazon", "Best Buy", "Walmart"];
export const SIGNALS = {
  "new-low": { label: "NEW LOW", blurb: "Lowest price ever tracked" },
  "strong": { label: "STRONG DEAL", blurb: "A genuinely big cut" },
  "routine": { label: "ROUTINE", blurb: "A small cut — fine, not a steal" }
};
