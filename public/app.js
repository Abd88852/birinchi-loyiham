(() => {
  const GAMES = window.GAMES;
  const byId = Object.fromEntries(GAMES.map(g => [g.id, g]));
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = n => "$" + n.toFixed(2);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PLATFORM_LABEL = { PS5: "PS5", Xbox: "Xbox Series X|S", PC: "PC (Steam)", "Switch 2": "Switch 2" };
  const FEE_RATE = 0.029;

  const state = { platform: "all", genre: "all", q: "", sort: "featured" };

  /* ---------- covers ---------- */
  const cover = (g, size = "") => `
    <div class="cover ${size} m-${g.art.motif}" style="--a:${g.art.a};--b:${g.art.b};--c:${g.art.c}">
      <span class="cover-motif"></span>
      <span class="cover-title">${esc(g.short)}</span>
      <span class="cover-studio">${esc(g.studio)}</span>
    </div>`;

  const priceOf = g => g.sale ?? g.price;
  const discount = g => (g.sale ? Math.round((1 - g.sale / g.price) * 100) : 0);

  /* ---------- grid ---------- */
  const genres = ["all", ...new Set(GAMES.map(g => g.genre))];
  $("#genreFilters").innerHTML = genres
    .map(g => `<button class="chip small${g === "all" ? " active" : ""}" data-genre="${esc(g)}">${g === "all" ? "Every genre" : esc(g)}</button>`)
    .join("");

  function filtered() {
    const q = state.q.trim().toLowerCase();
    let list = GAMES.filter(g =>
      (state.platform === "all" || g.platforms.includes(state.platform)) &&
      (state.genre === "all" || g.genre === state.genre) &&
      (!q || `${g.title} ${g.studio} ${g.genre}`.toLowerCase().includes(q))
    );
    const sorters = {
      "price-asc": (a, b) => priceOf(a) - priceOf(b),
      "price-desc": (a, b) => priceOf(b) - priceOf(a),
      rating: (a, b) => b.rating - a.rating,
      new: (a, b) => b.released.localeCompare(a.released)
    };
    if (sorters[state.sort]) list = [...list].sort(sorters[state.sort]);
    return list;
  }

  function renderGrid() {
    const list = filtered();
    $("#resultCount").textContent = list.length;
    $("#empty").hidden = list.length > 0;
    $("#grid").innerHTML = list.map((g, i) => `
      <article class="card" style="--i:${i}">
        <button class="card-hit" data-open="${g.id}" aria-label="View ${esc(g.title)}">
          ${cover(g)}
          ${g.badge ? `<span class="badge">${esc(g.badge)}</span>` : ""}
          ${g.sale ? `<span class="off">-${discount(g)}%</span>` : ""}
        </button>
        <div class="card-info">
          <h3>${esc(g.title)}</h3>
          <p class="meta">${esc(g.genre)} · ★ ${g.rating.toFixed(1)}</p>
          <p class="plats">${g.platforms.map(p => `<span>${esc(p)}</span>`).join("")}</p>
          <div class="card-buy">
            <span class="price">${g.sale ? `<s>${money(g.price)}</s>` : ""}${money(priceOf(g))}</span>
            <button class="add" data-quick-add="${g.id}" aria-label="Add ${esc(g.title)} to cart">+</button>
          </div>
        </div>
      </article>`).join("");
  }

  /* ---------- cart ---------- */
  const CART_KEY = "savepoint-cart-v1";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { cart = []; }
  cart = cart.filter(l => byId[l.id]);

  const lineKey = l => `${l.id}|${l.platform}|${l.edition}`;
  const linePrice = l => {
    const g = byId[l.id];
    const ed = g.editions.find(e => e.name === l.edition) || g.editions[0];
    return +(priceOf(g) + ed.add).toFixed(2);
  };
  const totals = () => {
    const sub = cart.reduce((s, l) => s + linePrice(l) * l.qty, 0);
    const fee = sub ? +(sub * FEE_RATE).toFixed(2) : 0;
    return { sub, fee, total: +(sub + fee).toFixed(2) };
  };
  const save = () => localStorage.setItem(CART_KEY, JSON.stringify(cart));

  function addToCart(id, platform, edition, qty = 1) {
    const g = byId[id];
    platform = platform || g.platforms[0];
    edition = edition || g.editions[0].name;
    const key = lineKey({ id, platform, edition });
    const existing = cart.find(l => lineKey(l) === key);
    if (existing) existing.qty = Math.min(existing.qty + qty, 5);
    else cart.push({ id, platform, edition, qty });
    save();
    renderCart();
    bump();
    toast(`${g.short} (${PLATFORM_LABEL[platform]}) added`);
  }

  function renderCart() {
    const count = cart.reduce((s, l) => s + l.qty, 0);
    $("#cartCount").textContent = count;
    $("#cartEmpty").hidden = cart.length > 0;
    $("#cartFoot").hidden = cart.length === 0;
    $("#cartList").innerHTML = cart.map((l, i) => {
      const g = byId[l.id];
      return `
        <li class="cart-line">
          ${cover(g, "mini")}
          <div class="cl-info">
            <strong>${esc(g.title)}</strong>
            <span>${esc(PLATFORM_LABEL[l.platform])} · ${esc(l.edition)}</span>
            <div class="qty">
              <button data-qty="${i}" data-d="-1" aria-label="Decrease quantity">−</button>
              <span>${l.qty}</span>
              <button data-qty="${i}" data-d="1" aria-label="Increase quantity" ${l.qty >= 5 ? "disabled" : ""}>+</button>
            </div>
          </div>
          <div class="cl-price">
            <span>${money(linePrice(l) * l.qty)}</span>
            <button class="remove" data-remove="${i}">Remove</button>
          </div>
        </li>`;
    }).join("");
    const t = totals();
    $("#cartSubtotal").textContent = money(t.sub);
    $("#cartFee").textContent = money(t.fee);
    $("#cartTotal").textContent = money(t.total);
  }

  function bump() {
    const c = $("#cartCount");
    c.classList.remove("bump");
    void c.offsetWidth;
    c.classList.add("bump");
  }

  /* ---------- drawer ---------- */
  const drawer = $("#drawer"), scrim = $("#scrim");
  function showView(name) {
    ["cartView", "checkoutView", "doneView"].forEach(v => ($("#" + v).hidden = v !== name));
    $(".drawer-head h2").textContent = { cartView: "Your cart", checkoutView: "Checkout", doneView: "All set" }[name];
  }
  function openDrawer(view = "cartView") {
    showView(view);
    scrim.hidden = false;
    requestAnimationFrame(() => { drawer.classList.add("open"); scrim.classList.add("on"); });
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    drawer.classList.remove("open");
    scrim.classList.remove("on");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => (scrim.hidden = true), 300);
  }

  /* ---------- product modal ---------- */
  const modal = $("#productModal");
  function openProduct(id) {
    const g = byId[id];
    const released = new Date(g.released + "T12:00:00").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    $("#productBody").innerHTML = `
      <div class="pm-art">${cover(g, "big")}</div>
      <div class="pm-info">
        <p class="eyebrow">${esc(g.studio)} · ${esc(g.genre)}</p>
        <h2 id="pmTitle">${esc(g.title)}</h2>
        <p class="pm-meta">★ ${g.rating.toFixed(1)} · Released ${released}</p>
        <p class="pm-blurb">${esc(g.blurb)}</p>
        <form class="pm-form" id="pmForm">
          <fieldset><legend>Platform</legend>
            <div class="seg">${g.platforms.map((p, i) => `
              <label><input type="radio" name="platform" value="${esc(p)}" ${i === 0 ? "checked" : ""}/><span>${esc(PLATFORM_LABEL[p])}</span></label>`).join("")}
            </div>
          </fieldset>
          <fieldset><legend>Edition</legend>
            <div class="seg">${g.editions.map((e, i) => `
              <label><input type="radio" name="edition" value="${esc(e.name)}" ${i === 0 ? "checked" : ""}/><span>${esc(e.name)}${e.add ? ` <small>+${money(e.add)}</small>` : ""}</span></label>`).join("")}
            </div>
          </fieldset>
          <div class="pm-buy">
            <span class="price big" id="pmPrice"></span>
            <button class="btn btn-primary" type="submit">Add to cart</button>
          </div>
        </form>
      </div>`;
    const form = $("#pmForm");
    const pick = n => $(`input[name="${n}"]:checked`, form).value;
    const updatePrice = () => {
      const ed = g.editions.find(e => e.name === pick("edition"));
      const p = priceOf(g) + ed.add;
      $("#pmPrice").innerHTML = (g.sale ? `<s>${money(g.price + ed.add)}</s>` : "") + money(p);
    };
    form.addEventListener("change", updatePrice);
    form.addEventListener("submit", e => {
      e.preventDefault();
      addToCart(g.id, pick("platform"), pick("edition"));
      modal.close();
    });
    updatePrice();
    modal.showModal();
  }
  modal.addEventListener("click", e => { if (e.target === modal || e.target.closest("[data-close]")) modal.close(); });

  /* ---------- checkout ---------- */
  const orderForm = $("#orderForm");
  function fillSummary() {
    const t = totals();
    $("#orderSummary").innerHTML = cart.map(l => {
      const g = byId[l.id];
      return `<div class="row"><span>${l.qty}× ${esc(g.short)} <small>${esc(l.platform)} · ${esc(l.edition)}</small></span><span>${money(linePrice(l) * l.qty)}</span></div>`;
    }).join("") + `<div class="row muted"><span>Service fee</span><span>${money(t.fee)}</span></div><div class="row total"><span>Total</span><span>${money(t.total)}</span></div>`;
    $("#orderItems").value = cart.map(l => `${l.qty} x ${byId[l.id].title} [${PLATFORM_LABEL[l.platform]} / ${l.edition}] @ ${money(linePrice(l))}`).join("\n");
    $("#orderTotal").value = money(t.total);
  }

  function validate() {
    let ok = true;
    $$(".field", orderForm).forEach(f => {
      const input = $("input, select", f);
      if (!input || !input.required) return;
      const bad = !input.checkValidity();
      f.classList.toggle("invalid", bad);
      if (bad && ok) { input.focus(); ok = false; }
    });
    return ok;
  }
  orderForm.addEventListener("input", e => {
    const f = e.target.closest(".field");
    if (f && f.classList.contains("invalid") && e.target.checkValidity()) f.classList.remove("invalid");
  });

  orderForm.addEventListener("submit", async e => {
    e.preventDefault();
    if (!cart.length) return showView("cartView");
    if (!validate()) return;
    fillSummary();
    const btn = $("#placeOrder");
    btn.disabled = true;
    btn.textContent = "Sending order…";
    $("#formError").hidden = true;
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(orderForm)).toString()
      });
      if (!res.ok) throw new Error(res.status);
      const email = $('[name="email"]', orderForm).value;
      $("#doneMsg").textContent = `We've got it. A payment link for ${$("#orderTotal").value} is heading to ${email}.`;
      cart = [];
      save();
      renderCart();
      orderForm.reset();
      showView("doneView");
    } catch {
      $("#formError").hidden = false;
    } finally {
      btn.disabled = false;
      btn.textContent = "Place order";
    }
  });

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- events ---------- */
  document.addEventListener("click", e => {
    const quick = e.target.closest("[data-quick-add]");
    if (quick) { addToCart(quick.dataset.quickAdd); return; }
    const open = e.target.closest("[data-open]");
    if (open) { openProduct(open.dataset.open); return; }
    const plat = e.target.closest("[data-platform]");
    if (plat) {
      state.platform = plat.dataset.platform;
      $$("[data-platform]").forEach(b => b.classList.toggle("active", b === plat));
      renderGrid();
      return;
    }
    const gen = e.target.closest("[data-genre]");
    if (gen) {
      state.genre = gen.dataset.genre;
      $$("[data-genre]").forEach(b => b.classList.toggle("active", b === gen));
      renderGrid();
      return;
    }
    const q = e.target.closest("[data-qty]");
    if (q) {
      const l = cart[+q.dataset.qty];
      l.qty = Math.max(0, Math.min(5, l.qty + +q.dataset.d));
      if (!l.qty) cart.splice(+q.dataset.qty, 1);
      save(); renderCart();
      return;
    }
    const rm = e.target.closest("[data-remove]");
    if (rm) { cart.splice(+rm.dataset.remove, 1); save(); renderCart(); }
  });

  $("#search").addEventListener("input", e => { state.q = e.target.value; renderGrid(); });
  $("#sort").addEventListener("change", e => { state.sort = e.target.value; renderGrid(); });
  $("#clearFilters").addEventListener("click", () => {
    state.platform = "all"; state.genre = "all"; state.q = "";
    $("#search").value = "";
    $$("[data-platform]").forEach(b => b.classList.toggle("active", b.dataset.platform === "all"));
    $$("[data-genre]").forEach(b => b.classList.toggle("active", b.dataset.genre === "all"));
    renderGrid();
  });

  $("#cartOpen").addEventListener("click", () => openDrawer());
  $("#cartClose").addEventListener("click", closeDrawer);
  scrim.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && drawer.classList.contains("open")) closeDrawer(); });
  $("#toCheckout").addEventListener("click", () => { fillSummary(); showView("checkoutView"); });
  $("#backToCart").addEventListener("click", () => showView("cartView"));
  $("#keepShopping").addEventListener("click", closeDrawer);

  $$("[data-price-for]").forEach(el => (el.textContent = money(priceOf(byId[el.dataset.priceFor]))));

  renderGrid();
  renderCart();
})();
