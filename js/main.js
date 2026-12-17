/* The Whole Element — site behaviour. You don't need to edit this file;
   weekly changes live in data/menu.js */
(function () {
  const SITE = window.SITE || {};
  const MENU = window.MENU || { dishes: [], sauces: [] };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "$" + (Number(n) % 1 ? Number(n).toFixed(2) : Number(n));

  /* ---------- Nav ---------- */
  const nav = $(".nav"), toggle = $(".menu-toggle"), links = $(".nav-links");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 30);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  });
  $$("a", links).forEach((a) => a.addEventListener("click", () => { links.classList.remove("open"); toggle.classList.remove("open"); }));

  /* ---------- Contact details from data/menu.js ---------- */
  $$("[data-email]").forEach((el) => { el.textContent = SITE.email; if (el.tagName === "A") el.href = "mailto:" + SITE.email; });
  $$("[data-phone]").forEach((el) => { if (SITE.phone) { el.textContent = SITE.phone; if (el.tagName === "A") el.href = "tel:" + SITE.phone.replace(/\s/g, ""); } else el.remove(); });
  $$("[data-location]").forEach((el) => (el.textContent = SITE.location));
  $$("[data-instagram]").forEach((el) => { if (SITE.instagram) el.href = SITE.instagram; else el.remove(); });
  $$("[data-week]").forEach((el) => (el.textContent = MENU.weekLabel));
  $$("[data-orderby]").forEach((el) => (el.textContent = MENU.orderBy));
  $$("[data-cookday]").forEach((el) => (el.textContent = MENU.cookDay));
  $$("[data-delivery]").forEach((el) => (el.textContent = MENU.delivery));
  $$("[data-intro]").forEach((el) => (el.textContent = MENU.intro));
  const yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Plant counting ---------- */
  const goal = SITE.plantGoal || 32;
  const plantSet = new Map();
  (MENU.dishes || []).forEach((d) => (d.plants || []).forEach((p) => { const k = String(p).trim().toLowerCase(); if (k) plantSet.set(k, k); }));
  const plantList = Array.from(plantSet.keys()).sort();
  const plantCount = plantList.length;
  $$("[data-plant-count]").forEach((el) => (el.textContent = plantCount));
  $$("[data-plant-goal]").forEach((el) => (el.textContent = goal));
  if (plantCount >= goal) $$("[data-goal-slot]").forEach((el) => (el.innerHTML = " ✓ goal of " + goal + " reached"));

  /* ---------- Templates ---------- */
  const baseClass = (b) => { b = (b || "").toLowerCase(); return b.includes("fish") ? "fish" : (b.includes("veg") || b.includes("plant") || b.includes("none")) ? "veg" : ""; };
  const keysOf = (item) => {
    const k = new Set(item.tags || []);
    const b = (item.base || "").toLowerCase();
    if (b.includes("chicken")) k.add("Chicken broth");
    if (b.includes("fish")) k.add("Fish broth");
    return Array.from(k);
  };
  const dishCard = (d, orderable) => {
    const n = (d.plants || []).length;
    return `<article class="dish reveal ${d.soldOut ? "sold" : ""}" data-keys='${esc(JSON.stringify(keysOf(d)))}'>
      <div class="dish-top"><span class="base ${baseClass(d.base)}">${esc(d.base)}</span><span class="cuisine">${esc(d.cuisine)}</span></div>
      <h3>${esc(d.name)}</h3>
      <p>${esc(d.description)}</p>
      <div class="dish-tags">${(d.tags || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      ${n ? `<div class="plant-line">🌿 ${n} plant varieties</div>` : ""}
      <div class="dish-foot">
        <span class="price">${money(d.price)}</span>
        ${d.soldOut ? `<span class="soldtag">Sold out</span>` : orderable ? qtyControl(d.name, d.price) : ""}
      </div>
    </article>`;
  };
  const sauceCard = (s, orderable) => `<article class="sauce reveal ${s.soldOut ? "sold" : ""}" data-keys='${esc(JSON.stringify(keysOf(s)))}'>
      <div class="jar"></div>
      <h3>${esc(s.name)}</h3>
      <p>${esc(s.description)}</p>
      <div class="dish-tags">${(s.tags || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      <div class="meta">${esc(s.size)}</div>
      <div class="dish-foot"><span class="price">${money(s.price)}</span>${s.soldOut ? `<span class="soldtag">Sold out</span>` : orderable ? qtyControl(s.name, s.price) : ""}</div>
    </article>`;
  const qtyControl = (name, price) => `<div class="qty" data-name="${esc(name)}" data-price="${price}"><button type="button" aria-label="Remove one" data-d="-1">−</button><output>0</output><button type="button" aria-label="Add one" data-d="1">+</button></div>`;

  /* ---------- Home page bits ---------- */
  const preview = $("#previewGrid");
  if (preview) preview.innerHTML = (MENU.dishes || []).filter((d) => !d.soldOut).slice(0, 3).map((d) => dishCard(d, false)).join("");
  const sauceGrid = $("#sauceGrid");
  if (sauceGrid) sauceGrid.innerHTML = (MENU.sauces || []).map((s) => sauceCard(s, false)).join("");

  const dots = $("#plantDots");
  if (dots) {
    dots.innerHTML = Array.from({ length: goal }, () => '<i class="dot"></i>').join("");
    const chips = $("#plantChips");
    if (chips) chips.innerHTML = plantList.map((p) => `<span>${esc(p)}</span>`).join("");
  }

  /* ---------- Menu page ---------- */
  const root = $("#menuRoot");
  if (root) {
    const order = ["Stews & Curries", "Grains & Bowls", "Soups & Broths", "Sides"];
    const cats = Array.from(new Set((MENU.dishes || []).map((d) => d.category)));
    cats.sort((a, b) => (order.indexOf(a) + 99) % 99 - (order.indexOf(b) + 99) % 99);
    let html = cats.map((c) => `<section class="cat" data-cat><h2 class="cat-title">${esc(c)}</h2><div class="dish-grid">${MENU.dishes.filter((d) => d.category === c).map((d) => dishCard(d, true)).join("")}</div></section>`).join("");
    if ((MENU.sauces || []).length) html += `<section class="cat" data-cat><h2 class="cat-title">Broth-based sauces</h2><div class="sauce-grid">${MENU.sauces.map((s) => sauceCard(s, true)).join("")}</div></section>`;
    root.innerHTML = html;

    // filters
    const allKeys = {};
    [...(MENU.dishes || []), ...(MENU.sauces || [])].forEach((i) => keysOf(i).forEach((k) => (allKeys[k] = 1)));
    const wanted = ["Chicken broth", "Fish broth", "Vegan", "Gluten-free", "Dairy-free"].filter((k) => allKeys[k]);
    const f = $("#filters");
    f.innerHTML = ["All", ...wanted].map((k, i) => `<button type="button" class="${i ? "" : "on"}" data-f="${esc(k)}">${esc(k)}</button>`).join("");
    f.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      $$("button", f).forEach((x) => x.classList.toggle("on", x === b));
      const key = b.dataset.f;
      $$("[data-keys]", root).forEach((card) => { card.style.display = key === "All" || JSON.parse(card.dataset.keys).includes(key) ? "" : "none"; });
      $$("[data-cat]", root).forEach((s) => { s.style.display = $$("[data-keys]", s).some((c) => c.style.display !== "none") ? "" : "none"; });
    });

    // order basket
    const bar = $("#orderBar"), basket = {};
    root.addEventListener("click", (e) => {
      const b = e.target.closest(".qty button"); if (!b) return;
      const q = b.closest(".qty"), name = q.dataset.name, price = Number(q.dataset.price);
      const n = Math.max(0, (basket[name]?.qty || 0) + Number(b.dataset.d));
      if (n) basket[name] = { qty: n, price }; else delete basket[name];
      $("output", q).textContent = n;
      const items = Object.values(basket), count = items.reduce((a, i) => a + i.qty, 0), total = items.reduce((a, i) => a + i.qty * i.price, 0);
      $("#orderCount").textContent = count + (count === 1 ? " item" : " items");
      $("#orderTotal").textContent = money(total);
      bar.classList.toggle("show", count > 0);
    });
    $("#sendOrder").addEventListener("click", () => {
      const lines = Object.entries(basket).map(([n, i]) => `${i.qty} x ${n} — ${money(i.qty * i.price)}`);
      const total = Object.values(basket).reduce((a, i) => a + i.qty * i.price, 0);
      const body = `Hi! I'd like to order for ${MENU.weekLabel}:\n\n${lines.join("\n")}\n\nTotal: ${money(total)}\n\nName:\nPhone:\nPick-up or delivery (address):\nAllergies / notes:\n`;
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Order — " + MENU.weekLabel)}&body=${encodeURIComponent(body)}`;
    });

    const tracker = $("#trackerChips");
    if (tracker) tracker.innerHTML = plantList.map((p) => `<span>${esc(p)}</span>`).join("");
  }


  /* ---------- Structured data for Google (auto-built from data/menu.js) ---------- */
  if (root && (MENU.dishes || []).length) {
    const items = [...MENU.dishes, ...(MENU.sauces || [])].filter((i) => !i.soldOut).map((i) => ({
      "@type": "MenuItem", name: i.name, description: i.description,
      offers: { "@type": "Offer", price: String(i.price), priceCurrency: "AUD" },
      suitableForDiet: (i.tags || []).map((t) => ({ "Vegan": "https://schema.org/VeganDiet", "Gluten-free": "https://schema.org/GlutenFreeDiet" }[t])).filter(Boolean)
    }));
    const ld = { "@context": "https://schema.org", "@type": "Menu", name: "The Whole Element — " + MENU.weekLabel, description: MENU.intro,
      hasMenuSection: [{ "@type": "MenuSection", name: "This week", hasMenuItem: items }] };
    const tag = document.createElement("script"); tag.type = "application/ld+json"; tag.textContent = JSON.stringify(ld);
    document.head.appendChild(tag);
  }

  /* ---------- Contact form ---------- */
  const form = $("#contact-form");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = encodeURIComponent(`${d.get("interest")} enquiry from ${d.get("name")}`);
    const body = encodeURIComponent(`Name: ${d.get("name")}\nEmail: ${d.get("email")}\nInterested in: ${d.get("interest")}\n\n${d.get("message")}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    $(".form-msg").textContent = "Thank you! Your email app should open so you can press send.";
  });

  /* ---------- Reveal + counters ---------- */
  const animateNumber = (el, to) => {
    const t0 = performance.now(), dur = 1400;
    const step = (t) => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target; el.classList.add("in"); io.unobserve(el);
      $$(".dot", el).forEach((d, i) => { if (i < plantCount) setTimeout(() => d.classList.add("on"), 120 + i * 55); });
      $$("[data-count-up]", el).forEach((c) => animateNumber(c, plantCount));
    });
  }, { threshold: 0.15 });
  $$(".reveal").forEach((el) => io.observe(el));
})();
