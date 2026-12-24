/* Wardrobe Combos — build outfits from the H&M cart + planned shoes/watches */
"use strict";

/* ---------- Wardrobe data (from H&M cart, verified 2026-12-24) ---------- */
const ITEMS = [
  // Tops
  { id: "tee-white",    cat: "top",    kind: "Tee",    name: "Slim Fit T-Shirt",            color: "White",         hex: "#f2f2ef", formality: 1,   price: 12.99, planned: false, img: "img/tee-white.jpg" },
  { id: "tee-black",    cat: "top",    kind: "Tee",    name: "Slim Fit T-Shirt",            color: "Black",         hex: "#232323", formality: 1,   price: 12.99, planned: false, img: "img/tee-black.jpg" },
  { id: "oxford-white", cat: "top",    kind: "Shirt",  name: "Regular Fit Oxford Shirt",    color: "White",         hex: "#f4f4f0", formality: 3,   price: 34.99, planned: false, img: "img/oxford-white.jpg" },
  { id: "oxford-blue",  cat: "top",    kind: "Shirt",  name: "Regular Fit Oxford Shirt",    color: "Light blue",    hex: "#a9c6de", formality: 3,   price: 34.99, planned: false, img: "img/oxford-blue.jpg" },
  { id: "stretch-brown",cat: "top",    kind: "Shirt",  name: "Slim-Fit Stretch Shirt",      color: "Dark brown",    hex: "#4e3527", formality: 3,   price: 39.99, planned: false, img: "img/stretch-brown.jpg" },
  { id: "cord-green",   cat: "top",    kind: "Shirt",  name: "Regular-Fit Corduroy Shirt",  color: "Dark green",    hex: "#3d4a33", formality: 2.5, price: 34.99, planned: false, img: "img/cord-green.jpg" },
  { id: "polo-green",   cat: "top",    kind: "Polo",   name: "Regular-Fit Polo Shirt",      color: "Khaki green",   hex: "#5d6647", formality: 2,   price: 24.99, planned: false, img: "img/polo-green.jpg" },
  { id: "polo-brown",   cat: "top",    kind: "Polo",   name: "Cooling Knit Polo Shirt",     color: "Dark brown",    hex: "#4a362a", formality: 2,   price: 74.99, planned: false, img: "img/polo-brown.jpg" },
  // Bottoms
  { id: "jean-light",   cat: "bottom", kind: "Jeans",  name: "Regular Jeans",               color: "Light denim",   hex: "#9db8cd", formality: 1,   price: 44.99, planned: false, img: "img/jean-light.jpg" },
  { id: "jean-black",   cat: "bottom", kind: "Jeans",  name: "Regular Jeans",               color: "Black",         hex: "#262626", formality: 1,   price: 44.99, planned: false, img: "img/jean-black.jpg" },
  { id: "jean-navy",    cat: "bottom", kind: "Jeans",  name: "Regular Jeans",               color: "Dark denim",    hex: "#33415c", formality: 1,   price: 44.99, planned: false, img: "img/jean-navy.jpg" },
  { id: "jean-gray",    cat: "bottom", kind: "Jeans",  name: "Regular Jeans",               color: "Charcoal denim",hex: "#4b5058", formality: 1,   price: 44.99, planned: false, img: "img/jean-gray.jpg" },
  { id: "cargo-green",  cat: "bottom", kind: "Cargo",  name: "Slim Fit Cargo Trouser",      color: "Khaki green",   hex: "#6a7050", formality: 1.5, price: 44.99, planned: false, img: "img/cargo-green.jpg" },
  { id: "cargo-beige",  cat: "bottom", kind: "Cargo",  name: "Slim Fit Cargo Trouser",      color: "Light beige",   hex: "#d3c6a8", formality: 1.5, price: 44.99, planned: false, img: "img/cargo-beige.jpg" },
  { id: "chino-black",  cat: "bottom", kind: "Chinos", name: "Slim-Fit Cotton Chinos",      color: "Black",         hex: "#242424", formality: 2.5, price: 44.99, planned: false, img: "img/chino-black.jpg" },
  { id: "chino-beige",  cat: "bottom", kind: "Chinos", name: "Slim-Fit Cotton Chinos",      color: "Dark beige",    hex: "#b9a67e", formality: 2.5, price: 44.99, planned: false, img: "img/chino-beige.jpg" },
  // Shoes (planned purchases)
  { id: "af1",          cat: "shoe",   kind: "Sneaker",name: "Nike Air Force 1 '07",        color: "White",         hex: "#ececec", formality: 1,   price: 150,  planned: true,  img: "img/af1.png" },
  { id: "nb530",        cat: "shoe",   kind: "Sneaker",name: "New Balance 530",             color: "Silver gray",   hex: "#b9bcc2", formality: 1,   price: 110,  planned: true,  img: "img/nb530.jpg" },
  { id: "loafer-brown", cat: "shoe",   kind: "Loafer", name: "Leather Loafers",             color: "Dark brown",    hex: "#513a28", formality: 3,   price: 65,   planned: true,  img: "img/loafer.jpg" },
  { id: "boot-black",   cat: "shoe",   kind: "Boot",   name: "Chelsea Boots",               color: "Black",         hex: "#212121", formality: 2,   price: 65,   planned: true,  img: "img/chelsea.jpg" },
  // Watches (planned)
  { id: "watch-silver", cat: "watch",  kind: "Watch",  name: "Timex Fairfield",             color: "Silver / white",hex: "#d7dade", formality: 2,   price: 70,   planned: true,  img: "img/fairfield.jpg" },
  { id: "watch-black",  cat: "watch",  kind: "Watch",  name: "Timex Weekender",             color: "Black strap",   hex: "#2b2b2b", formality: 1.5, price: 65,   planned: true,  img: "img/weekender.png" },
];

const EARTH = ["Dark brown", "Khaki green", "Dark green", "Light beige", "Dark beige"];
const BLUE  = ["Light denim", "Dark denim", "Light blue"];
const NEUTRAL = ["White", "Black", "Silver gray", "Charcoal denim", "Silver / white", "Black strap"];
const isEarth = c => EARTH.includes(c);
const isBlue  = c => BLUE.includes(c);

/* ---------- State ---------- */
const LS_FAV = "wc_favorites_v1";
const LS_OFF = "wc_disabled_v1";
let favorites = new Set(JSON.parse(localStorage.getItem(LS_FAV) || "[]"));
let disabled  = new Set(JSON.parse(localStorage.getItem(LS_OFF) || "[]"));
let state = { occ: "all", sort: "score", seed: Math.random(), shown: 12 };
let ALL_COMBOS = [];

/* ---------- Combination engine ---------- */
function activeItems(cat) {
  return ITEMS.filter(i => i.cat === cat && !disabled.has(i.id));
}

function formalityOf(t, b, s) {
  return t.formality * 0.4 + b.formality * 0.3 + s.formality * 0.3;
}
function occasionOf(avg) {
  if (avg < 1.6) return "Casual";
  if (avg < 2.4) return "Smart-casual";
  return "Dressy";
}

function scoreOutfit(t, b, s) {
  let score = 70;
  const why = [];
  const add = (d, txt) => { score += d; if (d !== 0) why.push({ d, txt }); };

  // --- shoe / bottom leather rules ---
  if (s.color === "Dark brown" && b.color === "Black")
    add(-15, "brown leather clashes with black pants");
  if (s.color === "Dark brown" && (isBlue(b.color) || isEarth(b.color)))
    add(+10, "brown leather lifts blue & earth tones");
  if (s.color === "Black" && b.color === "Black")
    add(+6, "black shoes + black pants = sharp line");
  if (s.color === "Black" && b.color === "Dark denim")
    add(-3, "black on navy reads muddy");
  if (s.kind === "Sneaker" && (b.color === "Light denim" || b.color === "Charcoal denim" || isEarth(b.color)))
    add(+8, "sneakers keep denim & earth tones relaxed");
  if (s.kind === "Sneaker" && b.kind === "Chinos")
    add(+4, "sneakers dress chinos down nicely");

  // --- top / bottom colour harmony ---
  if (t.color === "White")
    add(+5, "white top is a blank canvas");
  if (t.color === b.color) {
    if (t.color === "Black") add(+6, "intentional all-black monochrome");
    else add(-4, "tone-on-tone needs more contrast");
  }
  if (isEarth(t.color) && isEarth(b.color))
    add(+8, "earth tones agree with each other");
  if (isEarth(t.color) && b.color === "Light beige")
    add(+5, "olive/brown over sand = easy win");
  if (t.color === "Black" && b.color === "Dark denim")
    add(-8, "black top + navy jeans muddies together");
  if (t.color === "Light blue" && b.color === "Dark denim")
    add(+7, "light blue on dark denim = classic");
  if (t.color === "Dark brown" && b.color === "Black")
    add(-5, "warm top over cold black feels off");

  // --- shoe formality vs top ---
  if (s.formality - t.formality > 1.5)
    add(-6, "loafers want a collared top");
  if (t.formality >= 3 && s.kind === "Sneaker")
    add(+3, "crisp shirt with sneakers = smart-casual sweet spot");
  if (t.kind === "Tee" && b.kind === "Chinos" && s.kind === "Loafer")
    add(-4, "tee + loafers skips a step");

  const whyTxt = why.length
    ? why.sort((a, b2) => Math.abs(b2.d) - Math.abs(a.d))[0]
    : null;
  return { score: Math.max(35, Math.min(98, Math.round(score))), why: whyTxt };
}

function pickWatch(t, b, s) {
  const cool = !isEarth(t.color) && !isEarth(b.color);
  if (s.color === "Black" || b.color === "Black" || t.color === "Black")
    return ITEMS.find(i => i.id === "watch-black");
  return cool ? ITEMS.find(i => i.id === "watch-silver")
              : ITEMS.find(i => i.id === "watch-black");
}

function buildCombos() {
  const tops = activeItems("top"), bottoms = activeItems("bottom"), shoes = activeItems("shoe");
  const out = [];
  for (const t of tops) for (const b of bottoms) for (const s of shoes) {
    const { score, why } = scoreOutfit(t, b, s);
    const avg = formalityOf(t, b, s);
    out.push({
      key: `${t.id}|${b.id}|${s.id}`,
      t, b, s, score, why,
      occ: occasionOf(avg),
      watch: pickWatch(t, b, s),
      cost: t.price + b.price + s.price,
    });
  }
  return out;
}

/* NOTE (innerHTML_xss): every string interpolated into innerHTML comes from the
   hardcoded ITEMS array above or from localStorage id sets — no user/remote input
   ever reaches these templates, so no sanitization is required. */

/* ---------- Rendering ---------- */
function currentList() {
  let list = ALL_COMBOS.slice();
  if (state.occ === "fav") list = list.filter(c => favorites.has(c.key));
  else if (state.occ !== "all") list = list.filter(c => c.occ === state.occ);
  if (state.sort === "score") list.sort((a, b) => b.score - a.score);
  else if (state.sort === "random") list.sort(() => Math.random() - 0.5);
  else list.sort((a, b) => a.t.id.localeCompare(b.t.id) || b.score - a.score);
  return list;
}

const sw = hex => `<span class="sw" style="background:${hex}"></span>`;
const pic = (it, cls) =>
  `<span class="pic ${cls || ""}" style="background:${it.hex}">` +
  `<img src="${it.img}" alt="${it.color} ${it.name}" loading="lazy" onerror="this.style.display='none'"></span>`;
const slot = (lab, it) =>
  `<div class="slot">${pic(it)}<span class="lab">${lab}</span>
   <span class="nm">${it.color} ${it.kind.toLowerCase()} <small>· ${it.name}</small></span></div>`;

function render() {
  const list = currentList();
  const grid = document.getElementById("grid");
  const empty = document.getElementById("empty");
  const more = document.getElementById("moreBtn");

  document.getElementById("subline").textContent =
    `${ITEMS.length} items → ${ALL_COMBOS.length} possible outfits · ` +
    `${activeItems("top").length} tops × ${activeItems("bottom").length} bottoms × ${activeItems("shoe").length} shoes`;

  if (!list.length) {
    grid.innerHTML = "";
    empty.hidden = false;
    more.style.display = "none";
    return;
  }
  empty.hidden = true;
  const slice = list.slice(0, state.shown);
  grid.innerHTML = slice.map(c => {
    const sc = c.score >= 80 ? "hi" : c.score >= 60 ? "md" : "lo";
    const why = c.why
      ? (c.why.d > 0 ? `✅ <b>+${c.why.d}</b> ${c.why.txt}` : `⚠️ <b>${c.why.d}</b> ${c.why.txt}`)
      : `Solid everyday pairing`;
    return `
    <article class="outfit" data-key="${c.key}">
      <button class="fav ${favorites.has(c.key) ? "on" : ""}" title="Favorite"
              onclick="toggleFav('${c.key}')">${favorites.has(c.key) ? "★" : "☆"}</button>
      <div class="oc-head">
        <span class="occ ${c.occ}">${c.occ}</span>
        <span class="score ${sc}">${c.score}/100</span>
      </div>
      <div class="slots">
        ${slot("Top", c.t)}
        ${slot("Bottom", c.b)}
        ${slot("Shoes", c.s)}
      </div>
      <div class="watch-line">${pic(c.watch, "mini")} pairs with: <b>${c.watch.color} ${c.watch.name}</b></div>
      <div class="why">${why}</div>
      <div class="price-row"><span>outfit cost</span><b>$${c.cost.toFixed(2)}</b></div>
    </article>`;
  }).join("");

  more.style.display = list.length > state.shown ? "" : "none";
}

function renderLegend() {
  const cats = [["top", "Tops"], ["bottom", "Bottoms"], ["shoe", "Shoes"], ["watch", "Watches"]];
  document.getElementById("itemCount").textContent = ITEMS.length;
  document.getElementById("legend").innerHTML = cats.map(([cat, label]) =>
    `<div style="grid-column:1/-1;color:var(--dim);font-size:12px;text-transform:uppercase;letter-spacing:.6px;margin-top:6px">${label}</div>` +
    ITEMS.filter(i => i.cat === cat).map(i => `
      <div class="lg ${disabled.has(i.id) ? "off" : ""}" onclick="toggleItem('${i.id}')">
        ${pic(i, "lgpic")}
        <span>${i.color} ${i.kind.toLowerCase()}${i.planned ? '<span class="tag">planned</span>' : ""}</span>
        <span class="cat">$${i.price}</span>
      </div>`).join("")
  ).join("");
}

/* ---------- Actions (global for inline handlers) ---------- */
function toggleFav(key) {
  favorites.has(key) ? favorites.delete(key) : favorites.add(key);
  localStorage.setItem(LS_FAV, JSON.stringify([...favorites]));
  render();
}
function toggleItem(id) {
  disabled.has(id) ? disabled.delete(id) : disabled.add(id);
  localStorage.setItem(LS_OFF, JSON.stringify([...disabled]));
  ALL_COMBOS = buildCombos();
  renderLegend();
  render();
}
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(el._t);
  el._t = setTimeout(() => (el.hidden = true), 2600);
}

/* ---------- Wire up ---------- */
document.getElementById("chips").addEventListener("click", e => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  state.occ = btn.dataset.occ;
  state.shown = 12;
  render();
});
document.getElementById("sortSel").addEventListener("change", e => {
  state.sort = e.target.value;
  render();
});
document.getElementById("shuffleBtn").addEventListener("click", () => {
  state.sort = "random";
  document.getElementById("sortSel").value = "random";
  state.shown = 12;
  render();
  toast("🔀 Shuffled!");
});
document.getElementById("surpriseBtn").addEventListener("click", () => {
  const list = currentList();
  if (!list.length) return toast("No outfits to pick from");
  const pick = list[Math.floor(Math.random() * list.length)];
  state.shown = Math.max(state.shown, list.indexOf(pick) + 1);
  render();
  const el = document.querySelector(`.outfit[data-key="${pick.key}"]`);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("flash");
    setTimeout(() => el.classList.remove("flash"), 2200);
  }
  toast(`🎲 ${pick.occ}: ${pick.t.color} top / ${pick.b.color} bottom / ${pick.s.color} shoes`);
});
document.getElementById("moreBtn").addEventListener("click", () => {
  state.shown += 12;
  render();
});

/* ---------- Boot ---------- */
ALL_COMBOS = buildCombos();
renderLegend();
render();
