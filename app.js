(() => {
  const root = document.documentElement;
  const app = document.getElementById("app");
  const toggle = document.querySelector(".toggle");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const deckOK = () => fine && innerWidth >= 900;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let cleanup = [];
  const on = (t, e, f, o) => { t.addEventListener(e, f, o); cleanup.push(() => t.removeEventListener(e, f, o)); };
  const cap = document.createElement("div"); cap.className = "cur-cap"; cap.setAttribute("aria-hidden", "true");
  let deckHot = null;

  try { if (localStorage.getItem("rb-view") === "list") root.classList.add("view-list"); } catch (e) {}

  // smooth inertial scrolling
  let lenis = null;
  if (!reduce && window.Lenis && fine) {
    lenis = new Lenis({ lerp: .15 });
    // drive Lenis every frame (this version has no autoRaf); without this the wheel is swallowed and the page never moves
    const tick = t => { lenis.raf(t); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    // page height changes on every route and as images load: keep Lenis's scroll limit in sync
    new ResizeObserver(() => lenis.resize()).observe(app);
  }

  // loading bar
  const bar = document.querySelector(".loadbar"), fill = bar.firstChild;
  const loading = () => {
    bar.classList.remove("done"); fill.style.transition = "none"; fill.style.transform = "scaleX(.08)";
    const imgs = [...app.querySelectorAll("img")].filter(i => { const r = i.getBoundingClientRect(); return r.top < innerHeight * 1.6 && !i.complete; }).slice(0, 10);
    let done = 0; const total = imgs.length || 1;
    const step = () => { fill.style.transition = "transform .35s ease-out"; fill.style.transform = `scaleX(${.08 + .92 * (++done / total)})`; if (done >= total) setTimeout(() => bar.classList.add("done"), 380); };
    if (!imgs.length) step();
    imgs.forEach(i => { i.loading = "eager"; i.addEventListener("load", step, { once: true }); i.addEventListener("error", step, { once: true }); });
  };

  const split = el => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(w => `<span class="w">${esc(w)}</span>`).join(" ");
    const lines = []; let top = null;
    el.querySelectorAll(".w").forEach(w => { if (w.offsetTop !== top) { lines.push([]); top = w.offsetTop; } lines.at(-1).push(w.textContent); });
    el.innerHTML = lines.map((l, i) => `<span class="ln" style="--l:${i}"><span>${esc(l.join(" "))}</span></span>`).join("");
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("in")));
  };
  const splits = () => (document.fonts?.ready || Promise.resolve()).then(() => app.querySelectorAll(".split").forEach(split));

  const reveals = () => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    app.querySelectorAll(".reveal-t,.reveal-m,.thumb").forEach(el => reduce ? el.classList.add("in") : io.observe(el));
    const vo = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), { rootMargin: "200px 0px" });
    app.querySelectorAll(".p-body video").forEach(v => vo.observe(v));
    cleanup.push(() => { io.disconnect(); vo.disconnect(); });
  };

  const foot = () => `<footer class="site-foot"><a href="mailto:${ABOUT.email}">Email</a><a href="${ABOUT.linkedin}" target="_blank" rel="noopener">LinkedIn</a></footer>`;
  const brand = () => `<div class="brand"><h1 class="brand-n">RIBAS</h1><p class="brand-d">Creative Director &amp; Brand Design</p></div>`;
  const capText = p => `${p.title} — ${p.client}, ${p.year}`;

  // ---------- DECK: covers stacked from bottom-left (near) to top-right (far); wheel moves along it ----------
  function renderDeck() {
    root.classList.add("deck-on");
    lenis?.stop();   // the deck uses the wheel itself; the page doesn't scroll here
    const N = PROJECTS.length;
    app.innerHTML = brand() + `<div class="deck">${PROJECTS.map(p => `<a class="dk" href="#/${p.slug}" data-cap="${esc(capText(p))}">
      <span class="dk-b dk-b1"><img src="${p.cover}" alt=""></span><span class="dk-b dk-b2"><img src="${p.cover}" alt=""></span>
      <span class="dk-face"><img class="cv" src="${p.cover}" alt="${esc(p.title)}" style="object-position:${p.pos || "center"}">${p.loop ? `<video muted loop playsinline preload="none" data-src="${p.loop}"></video>` : ""}</span></a>`).join("")}</div>`;
    const deck = app.querySelector(".deck"), cards = [...deck.children];
    const lift = cards.map(() => 0), geo = cards.map(() => null);
    let pos = 4 % N, cur = pos, hot = -1, raf = 0, opening = false, mx = -1, my = -1;
    const place = () => {
      raf = 0;
      const W = innerWidth, H = innerHeight, ch = H * .368, cw = ch * 1.28;
      deck.style.setProperty("--cw", cw + "px");
      cur += (pos - cur) * (reduce ? 1 : .06);
      let moving = Math.abs(pos - cur) > .0005;
      const SK = Math.tan(12 * Math.PI / 180);
      cards.forEach((c, i) => {
        let d = ((i - cur) % N + N) % N; if (d >= N / 2) d -= N;
        lift[i] += ((i === hot ? 1 : 0) - lift[i]) * .14;
        if (Math.abs((i === hot ? 1 : 0) - lift[i]) > .002) moving = true;
        if (opening) return;
        const cx = W * .5 + d * W * .05, cy = H * .5 - d * H * .088;
        const sl = lift[i] * cw * .42;
        const x = cx - cw / 2 + sl, y = cy - ch / 2 - cw / 2 * SK + sl * SK;
        const op = d < -6.5 ? Math.max(0, 1 + (d + 6.5) / 1.2) : d > 6 ? Math.max(0, 1 - (d - 6) / 2.5) : 1;
        c.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) skewY(12deg)`;
        c.style.opacity = op.toFixed(3);
        c.style.zIndex = Math.round(1000 - d * 10);
        c.style.pointerEvents = "none";
        geo[i] = { x: cx - cw / 2, y: cy - ch / 2 - cw / 2 * SK, w: cw, h: ch, sk: SK, z: Math.round(1000 - d * 10), on: op > .5 };
      });
      if (moving) raf = requestAnimationFrame(place);
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(place); };
    const setHot = n => {
      if (n === hot) return;
      if (hot >= 0) { const c = cards[hot], v = c.querySelector("video"); c.classList.remove("hot"); if (v) { v.pause(); v.classList.remove("on"); } }
      hot = n; deckHot = hot >= 0 ? cards[hot] : null;
      if (hot >= 0) { const c = cards[hot], v = c.querySelector("video"); c.classList.add("hot"); if (v) { if (!v.src) v.src = v.dataset.src; v.play().then(() => v.classList.add("on")).catch(() => {}); } }
      req();
    };
    const hit = () => {
      let best = -1, bz = -1;
      geo.forEach((g, i) => {
        if (!g || !g.on || g.z <= bz) return;
        const dx = mx - g.x; if (dx < 0 || dx > g.w) return;
        const top = g.y + dx * g.sk;
        if (my >= top && my <= top + g.h) { best = i; bz = g.z; }
      });
      return best;
    };
    on(window, "wheel", e => { if (opening) return; pos += (e.deltaY + e.deltaX) * .0028; req(); requestAnimationFrame(() => setHot(hit())); }, { passive: true });
    on(window, "keydown", e => {
      if (opening) return;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { pos = Math.round(pos) + 1; req(); }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") { pos = Math.round(pos) - 1; req(); }
    });
    on(window, "mousemove", e => { if (opening) return; mx = e.clientX; my = e.clientY; setHot(e.target.closest(".head") ? -1 : hit()); });
    on(document, "mouseleave", () => setHot(-1));
    on(deck, "click", e => {
      e.preventDefault();
      if (hot < 0 || opening) return;
      const c = cards[hot];
      if (e.metaKey || e.ctrlKey) { open(c.href, "_blank"); return; }
      opening = true; c.classList.add("picked"); deck.classList.add("opening"); cap.classList.remove("on");
      const W = innerWidth, H = innerHeight, cw = parseFloat(deck.style.getPropertyValue("--cw")) || 300, ch = cw / 1.28, s = Math.min(1.3, (H * .62) / ch);
      c.style.transformOrigin = "50% 50%";
      c.style.transform = `translate(${(W - cw) / 2}px,${(H - ch) / 2}px) skewY(0deg) scale(${s.toFixed(3)})`;
      setTimeout(() => { location.hash = c.getAttribute("href"); }, 850);
    });
    on(window, "resize", req);
    cleanup.push(() => { cancelAnimationFrame(raf); root.classList.remove("deck-on"); deckHot = null; cap.classList.remove("on"); lenis?.start(); });
    place();
  }

  // ---------- STACK (phones / narrow) ----------
  function renderStack() {
    app.innerHTML = brand() + `<section class="stack">${PROJECTS.map(p => `<a class="thumb" href="#/${p.slug}"><div class="frame"><img src="${p.cover}" alt="${esc(p.title)}" loading="lazy" style="object-position:${p.pos || "center"}">${p.loop ? `<video muted loop playsinline preload="none" data-src="${p.loop}"></video>` : ""}</div><div class="cap"><span>${esc(p.title)}</span><span>${esc(p.client)}, ${esc(p.year)}</span></div></a>`).join("")}</section>${foot()}`;
    reveals();
    // the thumb in the middle of the screen plays its loop
    const mid = new IntersectionObserver(es => es.forEach(e => { const v = e.target.querySelector("video"); if (!v) return; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().then(() => v.classList.add("on")).catch(() => {}); } else { v.pause(); v.classList.remove("on"); } }), { rootMargin: "-35% 0px -35% 0px" });
    app.querySelectorAll(".stack .thumb").forEach(t => mid.observe(t));
    cleanup.push(() => mid.disconnect());
  }

  // ---------- LIST: the row crossing the screen opens and shows its name ----------
  function renderList() {
    app.innerHTML = `<section class="plist">${PROJECTS.map(p => `<a class="prow" href="#/${p.slug}">
        <div class="pr-meta"><span>${esc(p.title)}</span><span>${esc(p.client)}, ${esc(p.year)}</span></div>
        <div class="pr-stage"><div class="pr-big">${esc(p.title)}</div><div class="pr-img"><img src="${p.cover}" alt="" style="object-position:${p.pos || "center"}">${p.loop ? `<video muted loop playsinline preload="none" data-src="${p.loop}"></video>` : ""}</div></div>
      </a>`).join("")}</section>${foot()}`;
    const list = app.querySelector(".plist"), rows = [...list.children], vids = rows.map(r => r.querySelector("video"));
    const SIG = .62, PEAK = 1 / (1 + 2 * Math.exp(-1 / (2 * SIG * SIG)) + 2 * Math.exp(-4 / (2 * SIG * SIG)));
    let H0 = 0, E = 0, cur = null, hover = null, queued = false;
    const measure = () => {
      const W = rows[0].querySelector(".pr-img").getBoundingClientRect().width || 320;
      H0 = Math.max(96, Math.min(124, innerHeight * .13));
      E = Math.max(0, W * .6 + 72 - H0) / PEAK;
    };
    const target = () => { const max = Math.max(1, document.documentElement.scrollHeight - innerHeight); return Math.min(rows.length - 1, Math.max(0, (rows.length - 1) * scrollY / max)); };
    const paint = () => {
      queued = false;
      const goal = hover ?? target();
      if (cur === null) cur = goal;
      cur += (goal - cur) * (reduce ? 1 : .12);
      if (Math.abs(goal - cur) < .001) cur = goal;
      const w = rows.map((_, i) => Math.exp(-((i - cur) ** 2) / (2 * SIG * SIG)));
      const sum = w.reduce((a, b) => a + b, 0);
      rows.forEach((r, i) => {
        const b = w[i] / sum, k = Math.min(1, b / PEAK), d = i - cur;
        r.style.setProperty("--h", (H0 + E * b).toFixed(1) + "px");
        r.style.setProperty("--a", (k * k * k).toFixed(3));
        r.style.setProperty("--o", (d > 0 ? Math.max(.1, Math.exp(-(d * d) / 12.5)) : Math.max(.05, Math.exp(-(d * d) / 1.5))).toFixed(3));
        const v = vids[i]; if (!v) return;
        if (k > .75) { if (!v.src) v.src = v.dataset.src; if (v.paused) v.play().then(() => v.classList.add("on")).catch(() => {}); }
        else if (!v.paused) { v.pause(); v.classList.remove("on"); }
      });
      if (cur !== goal) req();
    };
    const req = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    if (fine) {
      on(list, "mousemove", e => { if (!e.movementX && !e.movementY) return; const i = rows.indexOf(e.target.closest(".prow")); if (i >= 0 && i !== hover) { hover = i; req(); } });
      on(list, "mouseleave", () => { hover = null; req(); });
      on(window, "wheel", () => { if (hover !== null) { hover = null; req(); } }, { passive: true });
    }
    measure(); paint();
    on(window, "scroll", req, { passive: true });
    on(window, "resize", () => { measure(); req(); });
  }

  // ---------- PROJECT ----------
  const rowsOf = media => {
    const out = []; let buf = [];
    const flush = () => { while (buf.length) out.push(buf.splice(0, buf[0].quarter ? 4 : 2)); };
    media.forEach(m => { if (m.full) { flush(); out.push([m]); } else { if (buf.length && !!buf[0].quarter !== !!m.quarter) flush(); buf.push(m); } });
    flush(); return out;
  };
  function renderProject(p) {
    const i = PROJECTS.indexOf(p), prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(i + 1) % PROJECTS.length];
    document.title = `${p.title} — RIBAS`;
    const paras = p.text.map(t => t[1]);
    const half = Math.ceil(paras.length / 2);
    const col = list => list.map(t => `<p>${esc(t)}</p>`).join("");
    let k = 0;
    const fig = m => {
      if (m.embedTitle) {
        return `<figure><figcaption>${esc(m.embedTitle)}</figcaption><iframe src="${esc(m.src)}" title="${esc(m.embedTitle)}" loading="lazy" allow="fullscreen; picture-in-picture; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></figure>`;
      }
      const n = k++; return `<figure class="reveal-m">${m.video ? `<video muted loop playsinline preload="none" data-src="${m.src}"></video>` : `<img src="${m.src}" alt="${esc(p.title)} — ${n + 1}" loading="${n < 2 ? "eager" : "lazy"}">`}</figure>`;
    };
    app.innerHTML = `<article>
      <header class="p-head">
        <a class="back" href="#/" aria-label="Back to work"><svg width="44" height="20" viewBox="0 0 44 20"><path d="M10 1.5 1.5 10l8.5 8.5 1.4-1.4L5.3 11H43V9H5.3l6.6-6.1z"/></svg></a>
        <h1 class="split">${esc(p.title)}</h1>
        <div class="p-desc reveal-t"><div class="pcol">${col(paras.slice(0, half))}</div><div class="pcol">${col(paras.slice(half))}${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}</div></div>
        <dl class="credits reveal-t"><div><dt>Role</dt><dd>${esc(p.role)}</dd></div><div><dt>Scope</dt><dd>${esc(p.scope)}</dd></div><div><dt>Client</dt><dd>${esc(p.client)}</dd></div><div><dt>Year</dt><dd>${esc(p.year)}</dd></div>${p.link ? `<div><a href="${p.link[1]}" target="_blank" rel="noopener">${esc(p.link[0])} ↗</a></div>` : ""}</dl>
      </header>
      <div class="p-body">${rowsOf(p.media).map(r => `<div class="row">${r.map(fig).join("")}</div>`).join("")}</div>
      <nav class="pn"><a href="#/${prev.slug}"><span class="ar">←</span> ${esc(prev.title)}</a><a href="#/${next.slug}">${esc(next.title)} <span class="ar">→</span></a></nav>
    </article>${foot()}`;
    splits(); reveals();
    const lb = document.querySelector(".lightbox"), lbi = lb.querySelector("img");
    on(app, "click", e => { const im = e.target.closest(".p-body img"); if (!im) return; lbi.src = im.src; lb.hidden = false; lenis?.stop(); });
  }

  // ---------- ABOUT ----------
  function renderAbout() {
    document.title = "About — RIBAS";
    app.innerHTML = `<section class="about">
      <div><h1 class="a-title split">About</h1>
        <div class="a-row"><div class="col"><p class="t-lg">${esc(ABOUT.lead)}</p>${ABOUT.paragraphs.slice(0, 2).map(t => `<p class="t-lg">${esc(t)}</p>`).join("")}</div>
        <div class="col">${ABOUT.paragraphs.slice(2).map(t => `<p class="t-lg">${esc(t)}</p>`).join("")}</div></div></div>
      <div class="a-row reveal-t"><div class="col"><h2>Experience</h2><ul class="xp">${ABOUT.experience.map(([c, r, d]) => `<li><b style="font-weight:400">${esc(c)} — ${esc(r)}</b><span>${esc(d)}</span></li>`).join("")}</ul></div>
        <div class="col"><h2>Contact</h2><a class="t-lg" href="mailto:${ABOUT.email}">${esc(ABOUT.email)}</a><a class="t-lg" href="${ABOUT.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a></div></div>
    </section>${foot()}`;
    splits(); reveals();
  }

  // ---------- ROUTER with slide-up page change ----------
  const lb = document.querySelector(".lightbox");
  const closeLb = () => { lb.hidden = true; lenis?.start(); };
  lb.addEventListener("click", closeLb);
  addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });
  const curtain = document.createElement("div"); curtain.className = "curtain"; document.body.appendChild(curtain);

  let last = null;
  function render() {
    cleanup.forEach(f => f()); cleanup = [];
    lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0);
    const slug = location.hash.replace(/^#\/?/, "");
    const home = !slug, list = root.classList.contains("view-list");
    toggle.classList.toggle("hide", !home);
    toggle.setAttribute("aria-label", list ? "Show as grid" : "Show as list");
    document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("on", slug === "about" ? a.dataset.nav === "about" : home && a.dataset.nav === "work"));
    const p = PROJECTS.find(x => x.slug === slug);
    if (slug === "about") renderAbout();
    else if (p) renderProject(p);
    else { document.title = "RIBAS — Creative Director & Brand Design"; list ? renderList() : deckOK() ? renderDeck() : renderStack(); }
    loading();
    lenis?.resize();
    last = slug;
  }
  function route() {
    const slug = location.hash.replace(/^#\/?/, "");
    if (reduce || last === null) return render();
    curtain.className = "curtain up";
    setTimeout(() => {
      render();
      requestAnimationFrame(() => { curtain.className = "curtain away"; setTimeout(() => { curtain.className = "curtain"; }, 600); });
    }, 560);
  }

  toggle.addEventListener("click", () => {
    const list = !root.classList.contains("view-list");
    try { localStorage.setItem("rb-view", list ? "list" : "grid"); } catch (e) {}
    app.classList.add("vswap-out");
    setTimeout(() => {
      root.classList.toggle("view-list", list); render();
      app.classList.remove("vswap-out"); app.classList.add("vswap-in");
      requestAnimationFrame(() => requestAnimationFrame(() => app.classList.remove("vswap-in")));
    }, 280);
  });
  addEventListener("hashchange", route);
  let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { const s = location.hash.replace(/^#\/?/, ""); if (!s && !root.classList.contains("view-list") && !!app.querySelector(".deck") !== deckOK()) render(); }, 200); });

  // custom cursor: thin cross that grows over links; caption trails it over the deck
  if (fine) {
    const c = document.createElement("div"); c.className = "cur"; c.innerHTML = '<i class="xh"></i>';
    document.body.append(c, cap); root.classList.add("has-cur");
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0, capLoop = 0;
    const draw = () => { raf = 0; c.style.transform = `translate3d(${x - 12.5}px,${y - 13.5}px,0)`; };
    const trail = () => { cx += (x - cx) * .12; cy += (y - cy) * .12; cap.style.transform = `translate3d(${cx}px,${cy + 26}px,0) translateX(-50%)`; capLoop = Math.abs(x - cx) + Math.abs(y - cy) > .3 ? requestAnimationFrame(trail) : 0; };
    addEventListener("mousemove", e => {
      x = e.clientX; y = e.clientY; c.classList.add("on");
      c.classList.toggle("link", !!e.target.closest("a,button"));
      requestAnimationFrame(() => {
        if (deckHot) { cap.textContent = deckHot.dataset.cap; cap.classList.add("on"); c.classList.remove("link"); } else cap.classList.remove("on");
      });
      if (!capLoop) capLoop = requestAnimationFrame(trail);
      if (!raf) raf = requestAnimationFrame(draw);
    }, { passive: true });
    document.addEventListener("mouseleave", () => { c.classList.remove("on"); cap.classList.remove("on"); });
  }

  render();
})();
