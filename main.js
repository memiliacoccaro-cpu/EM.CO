/* Mónaco · interacciones: selector de medidas, cálculo "¿entra?", corte animado, barra */
(() => {
  const M = window.MONACO_MODELS;
  const WA = "5491123008341";
  const fmt = (n, d = 2) => n.toFixed(d).replace(".", ",");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- selector de medidas ---------- */
  const plan = document.querySelector('[data-water="plan"]');
  const picks = [...document.querySelectorAll("[data-pick]")];
  const spec = (k) => document.querySelector(`[data-spec="${k}"]`);
  let cur = 370;
  const tweenNum = (el, from, to, dec) => {
    if (reduce) { el.textContent = fmt(to, dec); return; }
    const t0 = performance.now();
    const step = (t) => { const k = Math.min(1, (t - t0) / 650), e = 1 - Math.pow(2, -10 * k);
      el.textContent = fmt(from + (to - from) * e, dec); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const choose = (n) => {
    if (n === cur) return;
    const a = M[cur], b = M[n];
    picks.forEach((p) => p.setAttribute("aria-checked", String(+p.dataset.pick === n)));
    spec("n").textContent = n;
    tweenNum(spec("L"), a.L, b.L, 2);
    tweenNum(spec("W"), a.W, b.W, 2);
    spec("I").textContent = b.I;
    tweenNum(spec("D"), a.D, b.D, 0);
    plan?._water?.setModel(n);
    cur = n;
  };
  picks.forEach((p) => p.addEventListener("click", () => choose(+p.dataset.pick)));
  document.querySelector(".switch")?.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const ord = [270, 370, 470], i = ord.indexOf(cur);
    const n = ord[(i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : 2)) % 3];
    choose(n); picks.find((p) => +p.dataset.pick === n)?.focus();
  });
  // tabindex itinerante del radiogroup
  const syncTab = () => picks.forEach((p) => (p.tabIndex = p.getAttribute("aria-checked") === "true" ? 0 : -1));
  syncTab(); picks.forEach((p) => p.addEventListener("click", syncTab));
  document.querySelector(".switch")?.addEventListener("keyup", syncTab);

  /* ---------- ¿entra en tu espacio? ---------- */
  const inA = document.querySelector('[data-in="a"]'), inB = document.querySelector('[data-in="b"]');
  const msg = document.querySelector(".calc__msg"), g = document.querySelector("[data-patio]");
  const svg = document.querySelector(".patio"), waBtn = document.querySelector("[data-calc-wa]");
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, attrs, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent.appendChild(n); return n; };
  const CIRC = 0.5;

  const calc = () => {
    let a = parseFloat(String(inA.value).replace(",", ".")), b = parseFloat(String(inB.value).replace(",", "."));
    const off = (v) => !(v >= 1 && v <= 30);
    inA.setAttribute("aria-invalid", String(off(a))); inB.setAttribute("aria-invalid", String(off(b)));
    if (off(a) || off(b)) {
      msg.textContent = "Cargá el largo y el ancho en metros, entre 1 y 30."; msg.dataset.state = "error";
      waBtn.href = `https://wa.me/${WA}?text=${encodeURIComponent("Hola! Vi la web de Mónaco y quiero saber qué minipiscina entra en mi espacio.")}`;
      return;
    }
    const long = Math.max(a, b), short = Math.min(a, b);
    const fits = [270, 370, 470].filter((n) => M[n].L + CIRC * 2 <= long && M[n].W + CIRC * 2 <= short);
    const best = fits[fits.length - 1];
    const next = best ? [270, 370, 470].find((n) => n > best) : 270;

    // dibujo a escala (unidades = cm)
    g.replaceChildren();
    const P = long * 100, Q = short * 100, pad = Math.max(P, Q) * 0.14;
    svg.setAttribute("viewBox", `${-pad} ${-pad} ${P + pad * 2} ${Q + pad * 2}`);
    const fs = Math.max(P, Q) * 0.042;
    svg.querySelector("#baldosa").setAttribute("width", 50); svg.querySelector("#baldosa").setAttribute("height", 50);
    svg.querySelector("#baldosa path").setAttribute("d", "M50 0H0V50");
    el("rect", { x: 0, y: 0, width: P, height: Q, class: "patio__floor" }, g);
    el("rect", { x: 0, y: 0, width: P, height: Q, fill: "url(#baldosa)" }, g);
    el("rect", { x: 0, y: 0, width: P, height: Q, class: "patio__edge", "vector-effect": "non-scaling-stroke" }, g);
    const drawPool = (n, ghost) => {
      const m = M[n], w = m.L * 100, h = m.W * 100, x = (P - w) / 2, y = (Q - h) / 2;
      const grp = el("g", { class: ghost ? "patio__ghost" : "patio__pool" }, g);
      if (ghost) { el("rect", { x, y, width: w, height: h, rx: 20, "vector-effect": "non-scaling-stroke" }, grp); }
      else {
        el("rect", { x: x - 2, y: y + 8, width: w + 4, height: h + 4, rx: 22, class: "patio__shadow" }, grp);
        el("rect", { x, y, width: w, height: h, rx: 20, class: "patio__rim" }, grp);
        el("rect", { x: x + 12, y: y + 12, width: w - 24, height: h - 24, rx: 12, fill: "url(#agua)" }, grp);
        const t = el("text", { x: P / 2, y: Q / 2 + fs * 0.35, "text-anchor": "middle", class: "patio__name", "font-size": fs * 1.05 }, grp);
        t.textContent = "Mónaco " + n;
      }
    };
    if (next && next !== best) drawPool(next, true);
    if (best) drawPool(best, false);
    const tl = el("text", { x: P / 2, y: -fs * 0.7, "text-anchor": "middle", class: "patio__cota", "font-size": fs }, g);
    tl.textContent = fmt(long, 2) + " m";
    const tw = el("text", { x: P + fs * 0.6, y: Q / 2, "dominant-baseline": "middle", class: "patio__cota", "font-size": fs, transform: `rotate(90 ${P + fs * 0.6} ${Q / 2})`, "text-anchor": "middle" }, g);
    tw.textContent = fmt(short, 2) + " m";

    let text, ask;
    if (best) {
      const extra = next && next !== best ? ` La ${next} no entra: le faltan ${fmt(Math.max(M[next].L + 1 - long, M[next].W + 1 - short), 2)} m.` : " Es la más grande que hacemos.";
      text = `En ${fmt(long, 1)} × ${fmt(short, 1)} m entra la Mónaco ${best}, con lugar para circular.${extra}`;
      ask = `Hola! Vi la web de Mónaco. Tengo un espacio de ${fmt(long, 1)} x ${fmt(short, 1)} m, ¿me recomiendan la Mónaco ${best}?`;
      msg.dataset.state = "ok";
    } else {
      text = `Con ${fmt(long, 1)} × ${fmt(short, 1)} m queda justo: la 270 pide unos 3,70 × 3,06 m con circulación. Escribinos igual y lo vemos con fotos del lugar.`;
      ask = `Hola! Vi la web de Mónaco. Tengo un espacio de ${fmt(long, 1)} x ${fmt(short, 1)} m, ¿hay alguna opción para mí?`;
      msg.dataset.state = "tight";
    }
    msg.textContent = text;
    waBtn.href = `https://wa.me/${WA}?text=${encodeURIComponent(ask)}`;
  };
  if (inA && inB) { [inA, inB].forEach((i) => i.addEventListener("input", calc)); calc(); }

  /* ---------- corte: cae, se apoya, se llena (una vez) ---------- */
  const corte = document.querySelector(".corte");
  if (corte) {
    if (reduce) corte.classList.add("is-in");
    else new IntersectionObserver(([en], ob) => { if (en.isIntersecting) { corte.classList.add("is-in"); ob.disconnect(); } }, { threshold: 0.45 }).observe(corte.querySelector(".corte__fig"));
  }

  /* ---------- barra y botón flotante ---------- */
  const bar = document.querySelector(".bar"), fl = document.querySelector(".wa-float"), hero = document.querySelector(".cover");
  new IntersectionObserver(([en]) => { bar.classList.toggle("is-stuck", !en.isIntersecting); fl.classList.toggle("is-on", !en.isIntersecting); }, { rootMargin: "-40% 0px 0px 0px" }).observe(hero);
})();
