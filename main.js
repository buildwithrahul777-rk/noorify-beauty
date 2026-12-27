/* ═══════════════════════════════════════════════════════════════════
   NOORIFY™ — 3D Scroll-Film Engine, Live Cart & WhatsApp Checkout
   ═══════════════════════════════════════════════════════════════════ */
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WA_NUM = "919316638373";

  const PRODUCTS = [
    {
      id: "hair-oil",
      cat: "hair",
      catLabel: "Haircare",
      name: "36 Herbs Hair Oil",
      size: "100 ml",
      tag: "Nourish • Strengthen • Grow",
      img: "assets/hair-oil.jpg",
      short: "Rich 36-herb infusion in 6 natural oils for stronger roots, less fall, and mirror-like shine.",
      benefits: ["Reduces Hair Fall", "Promotes Healthy Hair Growth", "Nourishes the Scalp Deeply", "Makes Hair Soft & Shiny", "No Paraben · No Sulfate"]
    },
    {
      id: "shampoo",
      cat: "hair",
      catLabel: "Haircare",
      name: "Organic Shampoo",
      size: "100 ml",
      tag: "Silk & Shine · 36 Herbs",
      img: "assets/glow-portrait.jpg",
      short: "Gentle sulfate-free cleansing enriched with 36 herbs for airy bounce, shine, and strength.",
      benefits: ["Deep Cleanses Gently", "Strengthens Weak Strands", "Adds Natural Shine & Volume", "Enriched with 36 Herbs", "Safe for Daily Use"]
    },
    {
      id: "face-wash",
      cat: "skin",
      catLabel: "Skincare",
      name: "Glutathione Gold Face Wash",
      size: "100 ml",
      tag: "Brightening & Glow Boosting",
      img: "assets/gold-wash.jpg",
      short: "Deep-cleansing golden gel formula that lifts dullness while keeping skin soft and calm.",
      benefits: ["Brightens Skin Radiance", "Deep Cleansing Formula", "Gentle & Safe on Skin", "Suited for All Skin Types", "No Harsh Chemicals"]
    },
    {
      id: "radiance-cream",
      cat: "skin",
      catLabel: "Skincare",
      name: "Radiance Cream",
      size: "15 gm",
      tag: "Brighten • Hydrate • Glow",
      img: "assets/radiance.jpg",
      short: "Feather-light daily cream powered by Saffron, Niacinamide, Alpha Arbutin & Vitamin E.",
      benefits: ["Brightens & Hydrates", "Helps Reduce Dark Spots", "Supports Even Skin Tone", "Soft & Glowing Finish", "Aloe Vera + Kojic Acid"]
    },
    {
      id: "hd-powder",
      cat: "makeup",
      catLabel: "Makeup",
      name: "HD Powder",
      size: "15 gm / 0.53 oz",
      tag: "Flawless Matte Finish",
      img: "assets/hero.jpg",
      short: "Weightless silky setting powder that controls excess oil and minimizes visible pores.",
      benefits: ["Flawless Soft-Focus Finish", "Ultra-Light Weight Feel", "Controls Excess Oil", "Pore Minimizing Effect", "For All Skin Types"]
    },
    {
      id: "full-kit",
      cat: "kit",
      catLabel: "Complete Bundle",
      name: "Complete 5-Piece Noorify Kit",
      size: "All 5 Full Products",
      tag: "Save with Combo Offer",
      img: "assets/poster.jpg",
      short: "Complete haircare, skincare & makeup ritual bundled together.",
      benefits: ["36 Herbs Hair Oil (100 ml)", "Organic Shampoo (100 ml)", "Glutathione Gold Face Wash (100 ml)", "Radiance Cream (15 gm)", "HD Powder (15 gm)"]
    }
  ];

  // Preloader
  const loader = document.getElementById("loader");
  const loadbar = document.getElementById("loadbar");
  const filmImgs = [...document.querySelectorAll(".film-layer img")];
  let loaded = 0;
  const finishLoad = () => { if (loadbar) loadbar.style.width = "100%"; loader?.classList.add("done"); };
  filmImgs.forEach((im) => {
    const ok = () => { loaded++; if (loadbar) loadbar.style.width = `${Math.round((loaded / filmImgs.length) * 100)}%`; if (loaded >= 2) setTimeout(finishLoad, 160); };
    if (im.complete) ok(); else { im.addEventListener("load", ok, { once: true }); im.addEventListener("error", ok, { once: true }); }
  });
  setTimeout(finishLoad, 1800);

  // Scroll-Film Engine
  const track = document.getElementById("track");
  const layers = [...document.querySelectorAll(".film-layer")];
  const captions = [...document.querySelectorAll(".caption")];
  const nav = document.getElementById("brandnav");
  const cue = document.getElementById("scroll-cue");
  const exitFade = document.querySelector(".film-exit-fade");
  const rail = document.getElementById("filmRail");
  const railFill = document.getElementById("railFill");
  const railNum = document.getElementById("railNum");
  const railDots = [...document.querySelectorAll(".rail-dots li")];
  const mobileBar = document.getElementById("mobileBar");
  const mobileDock = document.getElementById("mobileDock");

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smoothstep = (e0, e1, x) => { const t = clamp((x - e0) / Math.max(0.0001, e1 - e0)); return t * t * (3 - 2 * t); };
  const progress = () => { const m = (track?.offsetHeight || 0) - window.innerHeight; return m > 0 ? clamp(window.scrollY / m) : 1; };
  const baseT = (el) => el.classList.contains("cap-center") ? "translate(-50%, -50%)" : "translateY(-50%)";

  function render(p) {
    layers.forEach((l, i) => {
      const s = +l.dataset.start, e = +l.dataset.end;
      const fi = i === 0 ? 1 : smoothstep(s, s + 0.08, p);
      const fo = i === layers.length - 1 ? 1 : 1 - smoothstep(e - 0.08, e, p);
      const op = clamp(fi * fo);
      l.style.opacity = op.toFixed(4);
      l.style.zIndex = op > 0.01 ? String(i + 1) : "0";
      const im = l.querySelector("img");
      if (im && !reduced) {
        const loc = clamp((p - s) / Math.max(0.01, e - s));
        const sc = i === 4 ? 1.0 + loc * 0.04 : (i % 2 === 0 ? 1.02 + loc * 0.1 : 1.12 - loc * 0.08);
        const ry = i === 4 ? 0 : (i % 2 === 0 ? -1 : 1) * (loc - 0.5) * 3.8;
        const rx = i === 4 ? 0 : (loc - 0.5) * -1.8;
        im.style.transform = `translate3d(0, ${((loc - 0.5) * -2.2).toFixed(2)}%, 0) scale(${sc.toFixed(4)}) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`;
      }
    });

    captions.forEach((el) => {
      const tIn = +el.dataset.in, tHold = +el.dataset.hold, tOut = +el.dataset.out;
      let op = 0;
      if (p >= tIn && p <= tOut) {
        op = clamp(smoothstep(tIn, tIn + Math.max((tHold - tIn) * 0.7, 0.025), p) * (1 - smoothstep(tOut - Math.max((tOut - tHold) * 0.7, 0.025), tOut, p)));
      }
      el.style.opacity = op.toFixed(3);
      el.style.visibility = op > 0.01 ? "visible" : "hidden";
      el.style.transform = `${baseT(el)} translateY(${reduced ? 0 : ((p - tHold) * -44).toFixed(1)}px) scale(${reduced ? 1 : (0.96 + op * 0.04).toFixed(3)})`;
    });

    const maxF = (track?.offsetHeight || 0) - window.innerHeight;
    const past = window.scrollY > maxF * 0.94;
    nav?.classList.toggle("solid", past);
    const overBlush = !past && ((p >= 0.17 && p <= 0.36) || (p >= 0.54 && p <= 0.72));
    nav?.classList.toggle("over-light", overBlush);
    cue && (cue.style.opacity = p < 0.04 ? "1" : "0");
    exitFade && (exitFade.style.opacity = smoothstep(0.91, 1.0, p).toFixed(3));
    mobileBar && (mobileBar.style.width = `${(p * 100).toFixed(1)}%`);
    mobileDock?.classList.toggle("show", window.scrollY > window.innerHeight * 0.55);

    if (rail && railFill && railNum) {
      rail.classList.toggle("hide", past);
      railFill.style.height = `${(p * 100).toFixed(1)}%`;
      const idx = Math.min(5, Math.floor(p * 6));
      railNum.textContent = String(idx + 1).padStart(2, "0");
      railDots.forEach((d, k) => d.classList.toggle("active", k === idx));
    }
  }

  let tp = progress(), sp = tp, lt = performance.now();
  const loop = (now) => {
    const dt = Math.min((now - lt) / 1000, 0.25) || 0.016; lt = now;
    tp = progress();
    sp = reduced ? tp : sp + (tp - sp) * (1 - Math.exp(-dt * 11));
    if (Math.abs(tp - sp) < 0.0004) sp = tp;
    render(sp);
    requestAnimationFrame(loop);
  };
  render(sp); requestAnimationFrame(loop);
  railDots.forEach((d) => d.addEventListener("click", () => window.scrollTo({ top: +d.dataset.goto * (track.offsetHeight - window.innerHeight), behavior: "smooth" })));

  // Floating Rose-Gold Glow Motes
  const pc = document.getElementById("petalCanvas");
  if (pc && !reduced) {
    const ctx = pc.getContext("2d"); let pts = [];
    const rs = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      pc.width = Math.round(pc.clientWidth * dpr); pc.height = Math.round(pc.clientHeight * dpr);
      pts = Array.from({ length: 24 }, () => ({ x: Math.random() * pc.width, y: Math.random() * pc.height, r: (Math.random() * 2.2 + 0.8) * dpr, vy: -(Math.random() * 0.18 + 0.04) * dpr, vx: (Math.random() - 0.5) * 0.1 * dpr, a: Math.random() * 0.4 + 0.1 }));
    };
    rs(); window.addEventListener("resize", rs);
    const draw = () => {
      ctx.clearRect(0, 0, pc.width, pc.height);
      const blush = (sp >= 0.17 && sp <= 0.36) || (sp >= 0.54 && sp <= 0.72);
      for (const q of pts) {
        q.x += q.vx; q.y += q.vy;
        if (q.y < -10) { q.y = pc.height + 10; q.x = Math.random() * pc.width; }
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
        ctx.fillStyle = blush ? `rgba(139,22,71,${(q.a * 0.35).toFixed(3)})` : `rgba(242,217,162,${q.a.toFixed(3)})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  // Render 5 Main Product Cards
  const grid = document.getElementById("prodGrid");
  const mainProducts = PRODUCTS.filter((p) => p.cat !== "kit");
  grid.innerHTML = mainProducts.map((p) => `
    <article class="prod-card" data-id="${p.id}" data-cat="${p.cat}" data-reveal>
      <div class="prod-media">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <span class="prod-cat-pill">${p.catLabel}</span>
        <span class="prod-size">${p.size}</span>
      </div>
      <div class="prod-body">
        <h3>${p.name}</h3>
        <span class="prod-tag">${p.tag}</span>
        <p>${p.short}</p>
        <div class="prod-foot">
          <span class="prod-price-note">MRP on WhatsApp</span>
          <button type="button" class="add-btn" data-add="${p.id}">+ Add to Bag</button>
        </div>
      </div>
    </article>
  `).join("");

  // 3D Tilt on Desktop Hover
  if (!reduced && window.matchMedia("(hover: hover)").matches) {
    grid.querySelectorAll(".prod-card").forEach((c) => {
      c.addEventListener("mousemove", (e) => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.transform = `perspective(1000px) rotateX(${((0.5 - y) * 6).toFixed(2)}deg) rotateY(${((x - 0.5) * 8).toFixed(2)}deg) translateY(-4px)`;
      });
      c.addEventListener("mouseleave", () => { c.style.transform = ""; });
    });
  }

  // Category Tabs
  document.querySelectorAll(".filter-tabs .tab").forEach((tab) => tab.addEventListener("click", () => {
    document.querySelectorAll(".filter-tabs .tab").forEach((x) => x.classList.remove("active"));
    tab.classList.add("active");
    const c = tab.dataset.cat;
    grid.querySelectorAll(".prod-card").forEach((card) => {
      const show = c === "all" || card.dataset.cat === c;
      card.classList.toggle("hidden", !show);
      if (show) card.classList.add("in");
    });
  }));

  // Ingredients Toggle
  const ingOils = document.getElementById("ingOils");
  const ingSkin = document.getElementById("ingSkin");
  document.querySelectorAll(".ing-tab").forEach((t) => t.addEventListener("click", () => {
    document.querySelectorAll(".ing-tab").forEach((x) => x.classList.remove("active"));
    t.classList.add("active");
    const isOils = t.dataset.ing === "oils";
    ingOils.hidden = !isOils;
    ingSkin.hidden = isOils;
    if (!isOils) ingSkin.classList.add("in");
  }));

  // Toast helper
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(txt) {
    toast.textContent = txt;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  // Live Shopping Bag State
  const bag = new Map();
  const bagDrawer = document.getElementById("bagDrawer");
  const bagBackdrop = document.getElementById("bagBackdrop");
  const bagItemsEl = document.getElementById("bagItems");
  const bagCount = document.getElementById("bagCount");
  const mobileBagCount = document.getElementById("mobileBagCount");

  function openBag() { bagBackdrop.hidden = false; bagDrawer.hidden = false; document.body.style.overflow = "hidden"; }
  function closeBag() { bagBackdrop.hidden = true; bagDrawer.hidden = true; document.body.style.overflow = ""; }

  function renderBag() {
    let totalQty = 0;
    bag.forEach((q) => totalQty += q);
    bagCount.textContent = totalQty;
    mobileBagCount.textContent = totalQty;
    if (bag.size === 0) {
      bagItemsEl.innerHTML = `<div class="bag-empty">Your Noorify bag is empty.<br>Tap <strong>+ Add to Bag</strong> on any product to build your order.</div>`;
      return;
    }
    bagItemsEl.innerHTML = [...bag.entries()].map(([id, qty]) => {
      const p = PRODUCTS.find((x) => x.id === id);
      return `
        <div class="bag-row">
          <img src="${p.img}" alt="${p.name}">
          <div>
            <b>${p.name}</b>
            <small>${p.size} · Price on WhatsApp</small>
            <div class="qty-row">
              <button type="button" class="qty-btn" data-q="-1" data-id="${id}">−</button>
              <span>${qty}</span>
              <button type="button" class="qty-btn" data-q="1" data-id="${id}">+</button>
              <button type="button" class="bag-rm" data-rm="${id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  function addToBag(id, openDrawerAfter = false) {
    bag.set(id, (bag.get(id) || 0) + 1);
    const p = PRODUCTS.find((x) => x.id === id);
    renderBag();
    showToast(`Added: ${p.name}`);
    if (openDrawerAfter) openBag();
  }

  bagItemsEl.addEventListener("click", (e) => {
    const qb = e.target.closest("[data-q]");
    const rb = e.target.closest("[data-rm]");
    if (qb) {
      const id = qb.dataset.id, nq = (bag.get(id) || 0) + +qb.dataset.q;
      if (nq <= 0) bag.delete(id); else bag.set(id, nq);
      renderBag();
    } else if (rb) {
      bag.delete(rb.dataset.rm); renderBag();
    }
  });

  document.getElementById("bagToggle").addEventListener("click", openBag);
  document.getElementById("mobileBagBtn").addEventListener("click", openBag);
  document.getElementById("bagClose").addEventListener("click", closeBag);
  bagBackdrop.addEventListener("click", closeBag);
  document.getElementById("addKitBtn").addEventListener("click", () => addToBag("full-kit", true));
  document.getElementById("addFullKitHero").addEventListener("click", () => addToBag("full-kit", true));

  document.getElementById("checkoutWa").addEventListener("click", () => {
    if (bag.size === 0) { showToast("Add at least 1 product first!"); return; }
    const lines = ["Hello Noorify™ Team, I would like to order:"];
    bag.forEach((qty, id) => {
      const p = PRODUCTS.find((x) => x.id === id);
      lines.push(`• ${p.name} (${p.size}) × ${qty}`);
    });
    lines.push("", "Please share total price, combo offer & delivery details.");
    window.open(`https://wa.me/${WA_NUM}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  });

  renderBag();

  // Product Modal & Card Click
  const modal = document.getElementById("prodModal");
  let activeModalId = null;
  const closeM = () => { modal.hidden = true; document.body.style.overflow = ""; };

  grid.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) { e.stopPropagation(); addToBag(addBtn.dataset.add); return; }
    const card = e.target.closest(".prod-card");
    if (!card) return;
    const p = PRODUCTS.find((x) => x.id === card.dataset.id);
    activeModalId = p.id;
    document.getElementById("mImg").src = p.img;
    document.getElementById("mImg").alt = p.name;
    document.getElementById("mKicker").textContent = p.catLabel;
    document.getElementById("mTitle").textContent = p.name;
    document.getElementById("mSize").textContent = `${p.size} · ${p.tag}`;
    document.getElementById("mList").innerHTML = p.benefits.map((b) => `<li>${b}</li>`).join("");
    document.getElementById("mWa").href = `https://wa.me/${WA_NUM}?text=${encodeURIComponent(`Hello Noorify™, please share MRP & details for ${p.name} (${p.size}).`)}`;
    modal.hidden = false; document.body.style.overflow = "hidden";
  });
  document.getElementById("mAddBag").addEventListener("click", () => { if (activeModalId) { addToBag(activeModalId, true); modal.hidden = true; } });
  document.getElementById("modalClose").addEventListener("click", closeM);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeM(); });

  // Gallery Lightbox
  const lb = document.getElementById("lightbox");
  const closeLB = () => { lb.hidden = true; document.body.style.overflow = ""; };
  document.querySelectorAll(".g-item").forEach((b) => b.addEventListener("click", () => {
    document.getElementById("lbImg").src = b.dataset.full; document.getElementById("lbCap").textContent = b.dataset.cap;
    lb.hidden = false; document.body.style.overflow = "hidden";
  }));
  document.getElementById("lbClose").addEventListener("click", closeLB);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLB(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { if (!modal.hidden) closeM(); if (!lb.hidden) closeLB(); if (!bagDrawer.hidden) closeBag(); } });

  // Scroll Reveals
  const revEls = [...document.querySelectorAll("[data-reveal]")];
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  revEls.forEach((el) => io.observe(el));
  window.addEventListener("scroll", () => revEls.forEach((el) => { if (!el.classList.contains("in")) { const r = el.getBoundingClientRect(); if (r.top < window.innerHeight * 0.95 && r.bottom > 0) el.classList.add("in"); } }), { passive: true });

  // Enquiry Form
  document.getElementById("enquiryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const msg = document.getElementById("formMsg");
    if (name.length < 2) { msg.className = "form-msg"; msg.textContent = "Please enter your name."; return; }
    const goal = document.getElementById("cGoal").value;
    const note = document.getElementById("cMsg").value.trim();
    const text = `Hello Noorify™ Team,\n• Name: ${name}\n• Looking for: ${goal}${note ? `\n• Concern: ${note}` : ""}\nPlease guide me with MRP & offers.`;
    msg.className = "form-msg ok"; msg.textContent = "Opening WhatsApp with your beauty enquiry…";
    window.open(`https://wa.me/${WA_NUM}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
})();
