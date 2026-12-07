/* EM.CO® — una web para todos los rubros.
   Cada rubro es una muestra de la carta de colores: al elegirla se pinta la página
   y se reescriben los textos. Link directo a un rubro: index.html?rubro=piletas */
(() => {
  const WA = "5493415773621";

  const base = {
    pains: [
      ["Tu contacto es un gmail.", "Tu trabajo se ve de alto nivel, pero tu mail y el link de tu bio no están a la misma altura.", "Dominio propio", "Una dirección con tu nombre y una web a la altura de lo que hacés."],
      ["Tu trabajo se pierde en el feed.", "Lo mejor que hiciste quedó abajo de 200 publicaciones. Nadie scrollea tanto.", "Portfolio curado", "Lo mejor primero, cada trabajo con su ficha."],
      ["Respondés lo mismo todos los días.", "“¿Cuánto sale?”, “¿Llegan a mi zona?”, “¿Cuánto tardan?”. Siempre por DM.", "Formulario que filtra", "Lo que necesitás saber, antes de que te escriban."],
    ],
    has: [
      ["Portada clara", "Quién sos, qué hacés y dónde, en cinco segundos."],
      ["Tus trabajos, ordenados", "Lo mejor primero, con fotos y una ficha corta de cada uno."],
      ["Servicios explicados", "Qué incluye cada cosa que hacés, sin repetirlo por chat."],
      ["Tu forma de trabajar", "Las etapas, paso a paso. Sale del cuestionario."],
      ["Sobre vos", "Las personas detrás, con foto, trayectoria y lo que dicen tus clientes."],
      ["Un formulario a tu medida", "Las preguntas que hoy respondés por DM, contestadas antes de que te escriban."],
      ["WhatsApp directo", "Con un mensaje ya escrito, para que la consulta llegue clara."],
      ["Rápida y en el celular", "Ahí llega casi todo el que viene de Instagram. Y lista para que Google la encuentre."],
    ],
    faq1: "Ayudan, pero no son obligatorias. Trabajo con lo que tenés y, si hace falta, te digo qué conviene fotografiar primero.",
    portfolio: "Hasta 10 trabajos con su ficha",
  };

  const R = {
    negocio: {
      chip: "Otro rubro", color: "Girasol", bg: "#f4cf4a", ink: "#141414", soft: "#e5bd33",
      tu: "tu negocio", nombre: "tu negocio",
      name: "Tu negocio", url: "tunegocio.com",
      tagline: "Lo que hacés, claro en cinco segundos.",
      sections: ["Trabajos", "Servicios", "Nosotros", "Contacto"],
      form: ["Qué necesitás", "Zona", "Presupuesto"],
      ex: ["Café del Puerto", "Lumen", "Vivero Sur"],
      lead: "Tu trabajo es bueno y tu Instagram lo muestra. Pero nadie decide algo de miles de dólares desde un mensaje directo.",
    },
    estudio: {
      chip: "Estudio", color: "Hormigón", bg: "#c9c4b8", ink: "#141414", soft: "#b6b0a2",
      tu: "tu estudio", nombre: "tu estudio",
      name: "Tu estudio", url: "tuestudio.com",
      tagline: "Arquitectura e interiorismo en Rosario.",
      sections: ["Obras", "Servicios", "Estudio", "Contacto"],
      form: ["Tipo de proyecto", "Zona", "Presupuesto"],
      ex: ["Estudio Paraná", "Casa Funes Arq.", "Ribera Estudio"],
      lead: "Tu trabajo es bueno y tu Instagram lo muestra. Pero nadie cierra un proyecto de miles de dólares desde un mensaje directo.",
      pains: [
        ["Tu contacto es un gmail.", "Tus proyectos se ven de alto nivel, pero tu mail y el link de tu bio no están a la misma altura.", "Dominio propio", "tuestudio.com y una web a la altura de tus obras."],
        ["Tus obras se pierden en el feed.", "Lo mejor que hiciste quedó abajo de 200 publicaciones. Nadie scrollea tanto.", "Portfolio curado", "Tus mejores obras primero, cada una con su ficha."],
        ["Respondés lo mismo todos los días.", "“¿Cuánto sale?”, “¿Trabajan en mi zona?”, “¿Hacen la obra también?”. Siempre por DM.", "Formulario que filtra", "Tipo de proyecto, zona y presupuesto antes de que te escriban."],
      ],
      has: { 1: ["Tus obras, ordenadas", "Con fotos, ubicación, superficie y una breve historia."], 2: ["Servicios explicados", "Proyecto, dirección de obra, interiorismo: qué incluye cada uno."] },
      portfolio: "Portfolio de hasta 10 obras",
    },
    constructora: {
      chip: "Constructora", color: "Azul obra", bg: "#2e5f8f", ink: "#ffffff", soft: "#24507a",
      tu: "tu constructora", nombre: "tu constructora",
      name: "Tu constructora", url: "tuconstructora.com",
      tagline: "Casas en steel frame, llave en mano.",
      sections: ["Modelos", "Obras", "Sistema", "Presupuesto"],
      form: ["m² aproximados", "¿Tenés lote?", "Zona"],
      ex: ["Steel Funes", "Casas Roldán", "Obra Seca Sur"],
      lead: "Construís casas de decenas de miles de dólares. Pero nadie firma una casa desde un mensaje que dice “¿precio?”.",
      pains: [
        ["Tus modelos se pierden en el feed.", "Quien quiere construir no encuentra superficies, plantas ni precios desde. Se cansa de buscar y pregunta… o se va.", "Modelos con ficha", "Cada modelo con fotos, m², planta y precio desde."],
        ["No se ven tus casas entregadas.", "Antes de confiarte sus ahorros, el cliente necesita ver casas reales, terminadas y habitadas.", "Obras entregadas", "Casas terminadas, con lugar, plazo y fotos reales."],
        ["Respondés lo mismo todos los días.", "“¿Cuánto sale el m²?”, “¿Hacen en mi lote?”, “¿Cuánto tardan?”. Siempre por DM.", "Formulario que filtra", "m², lote propio, zona y presupuesto antes de que te escriban."],
      ],
      has: { 1: ["Modelos y obras", "Cada modelo con m², planta y precio desde; obras entregadas con fotos reales."], 2: ["Sistemas explicados", "Steel frame, modular, llave en mano: qué incluye cada uno."], 4: ["Sobre la empresa", "El equipo, los años de obra y lo que dicen tus clientes."] },
      faq1: "Ayudan, pero no son obligatorias. Trabajo con lo que tenés y te digo qué casas y modelos conviene fotografiar primero.",
      portfolio: "Hasta 10 modelos u obras",
    },
    piletas: {
      chip: "Piletas", color: "Agua", bg: "#5fb8d3", ink: "#0d1a1f", soft: "#4aa6c2",
      tu: "tus piletas", nombre: "tus piletas",
      name: "Tus piletas", url: "tuspiletas.com",
      tagline: "Piletas de hormigón y fibra, listas para el verano.",
      sections: ["Piletas", "Modelos", "Cómo trabajamos", "Cotizar"],
      form: ["Medidas", "Tipo de pileta", "Fecha deseada"],
      ex: ["Piletas del Sur", "Agua Funes", "Piletas Norte"],
      lead: "Hacés piletas de miles de dólares. Pero nadie decide la de su verano desde un mensaje directo.",
      pains: [
        ["Tus piletas se pierden en el feed.", "La mejor que hiciste quedó abajo de 200 publicaciones. Nadie scrollea tanto.", "Galería de obras", "Tus mejores piletas primero, con medidas y terminaciones."],
        ["Llegás tarde a la temporada.", "La gente decide en primavera. Si no te encuentra cuando busca, contrata a otro.", "Que te encuentren a tiempo", "Una web que aparece cuando buscan piletas en tu zona."],
        ["Respondés lo mismo todos los días.", "“¿Cuánto sale una de 8×4?”, “¿Llegan a mi zona?”, “¿Cuánto tardan?”. Siempre por DM.", "Formulario que filtra", "Medidas, tipo, zona y fecha antes de que te escriban."],
      ],
      has: { 1: ["Galería de piletas", "Tus piletas con fotos, medidas, materiales y zona."], 2: ["Servicios explicados", "Hormigón, fibra, climatización, mantenimiento: qué incluye cada uno."], 4: ["Sobre la empresa", "El equipo, los años de obra y lo que dicen tus clientes."] },
      faq1: "Ayudan, pero no son obligatorias. Trabajo con lo que tenés y te digo qué piletas conviene fotografiar primero: con agua y buen sol, mejor.",
      portfolio: "Galería de hasta 10 piletas",
    },
    consultorio: {
      chip: "Consultorio", color: "Menta", bg: "#a7d7c5", ink: "#10201a", soft: "#92c8b4",
      tu: "tu consultorio", nombre: "tu consultorio",
      name: "Tu consultorio", url: "tuconsultorio.com",
      tagline: "Implantes, ortodoncia y estética dental.",
      sections: ["Tratamientos", "Equipo", "Cómo es la consulta", "Turnos"],
      form: ["Tratamiento", "Cobertura", "Disponibilidad"],
      ex: ["Consultorio Sol", "Dental Sur", "Sonrisa Centro"],
      lead: "Hacés tratamientos de miles de dólares. Pero nadie elige a quién confiarle su sonrisa desde un mensaje directo.",
      pains: [
        ["Tu contacto es un gmail.", "Tu consultorio transmite confianza, pero tu mail y el link de tu bio no están a la misma altura.", "Dominio propio", "tuconsultorio.com y una web a la altura de tu atención."],
        ["Tus tratamientos no se explican.", "Implantes, ortodoncia, carillas: el paciente no sabe qué incluye cada uno ni cómo es el proceso.", "Tratamientos explicados", "Cada tratamiento con sus etapas, tiempos y preguntas frecuentes."],
        ["Respondés lo mismo todos los días.", "“¿Cuánto sale un implante?”, “¿Atienden mi obra social?”, “¿Tienen turno?”. Siempre por DM.", "Formulario que filtra", "Tratamiento, cobertura y disponibilidad antes de que te escriban."],
      ],
      has: { 1: ["Tratamientos y casos", "Con fotos que respetan las normas de tu colegio."], 2: ["Tratamientos explicados", "Implantes, ortodoncia, estética: qué incluye cada uno."], 4: ["El equipo", "Los profesionales, con matrícula, foto y trayectoria."] },
      faq1: "Ayudan, pero no son obligatorias. Trabajo con lo que tenés. Las fotos de pacientes van siempre con su consentimiento.",
      portfolio: "Hasta 10 tratamientos o casos",
    },
    estetica: {
      chip: "Estética", color: "Rosa polvo", bg: "#e8bcb6", ink: "#241312", soft: "#dcaaa3",
      tu: "tu clínica", nombre: "tu clínica",
      name: "Tu clínica", url: "tuclinica.com",
      tagline: "Cirugía plástica y medicina estética.",
      sections: ["Procedimientos", "El profesional", "Recuperación", "Consultas"],
      form: ["Procedimiento", "Fecha estimada", "Presupuesto"],
      ex: ["Estética Norte", "Clínica Delta", "Piel Studio"],
      lead: "Hacés procedimientos de miles de dólares. Pero nadie elige a quién confiarle su cuerpo desde un mensaje directo.",
      pains: [
        ["Tu contacto es un gmail.", "Tu práctica transmite nivel, pero tu mail y el link de tu bio no están a la misma altura.", "Dominio propio", "tunombre.com y una web a la altura de tu práctica."],
        ["Tus procedimientos no se explican.", "El paciente no sabe qué incluye cada uno, cuánto dura la recuperación ni cómo es el proceso.", "Procedimientos explicados", "Cada uno con sus etapas, recuperación y preguntas frecuentes."],
        ["Respondés lo mismo todos los días.", "“¿Cuánto sale?”, “¿Cuánto es la recuperación?”, “¿Tenés turno?”. Siempre por DM.", "Formulario que filtra", "Procedimiento, fecha estimada y presupuesto antes de que te escriban."],
      ],
      has: { 1: ["Procedimientos y casos", "Con fotos que respetan las normas vigentes."], 2: ["Procedimientos explicados", "Cirugía, medicina estética, tratamientos: qué incluye cada uno."], 4: ["El profesional", "Con su equipo, matrícula, foto y trayectoria."] },
      faq1: "Ayudan, pero no son obligatorias. Trabajo con lo que tenés. Las fotos de pacientes van siempre con su consentimiento.",
      portfolio: "Hasta 10 procedimientos o casos",
    },
    taller: {
      chip: "Taller", color: "Roble", bg: "#b88857", ink: "#1b130b", soft: "#a67749",
      tu: "tu taller", nombre: "tu taller",
      name: "Tu taller", url: "tutaller.com",
      tagline: "Cocinas y placares a medida.",
      sections: ["Trabajos", "Materiales", "El taller", "Presupuesto"],
      form: ["Ambiente", "Medidas", "Material"],
      ex: ["Carpintería Alem", "Muebles Lagos", "Taller Ovidio"],
      lead: "Tu trabajo es bueno y tu Instagram lo muestra. Pero nadie encarga una cocina a medida desde un mensaje directo.",
      pains: [
        ["Tu contacto es un gmail.", "Tus muebles se ven de alto nivel, pero tu mail y el link de tu bio no están a la misma altura.", "Dominio propio", "tutaller.com y una web a la altura de tus muebles."],
        ["Tus trabajos se pierden en el feed.", "Lo mejor que hiciste quedó abajo de 200 publicaciones. Nadie scrollea tanto.", "Portfolio curado", "Tus mejores cocinas y placares primero, con materiales y medidas."],
        ["Respondés lo mismo todos los días.", "“¿Cuánto sale el metro lineal?”, “¿Hacen en madera?”, “¿Cuánto tardan?”. Siempre por DM.", "Formulario que filtra", "Ambiente, medidas, material y zona antes de que te escriban."],
      ],
      has: { 1: ["Tus trabajos, ordenados", "Con fotos, materiales y ambiente."], 2: ["Servicios explicados", "Cocinas, placares, baños, vestidores: qué incluye cada uno."], 4: ["Sobre el taller", "Las personas detrás, con foto, trayectoria y lo que dicen tus clientes."] },
      faq1: "Ayudan, pero no son obligatorias. Trabajo con lo que tenés y te digo qué trabajos conviene fotografiar primero.",
      portfolio: "Portfolio de hasta 10 trabajos",
    },
    salon: {
      chip: "Salón", color: "Noche", bg: "#22304d", ink: "#ffffff", soft: "#1b2740",
      tu: "tu salón", nombre: "tu salón",
      name: "Tu salón", url: "tusalon.com",
      tagline: "Casamientos, cumpleaños y eventos de empresa.",
      sections: ["El espacio", "Eventos", "Servicios", "Fechas"],
      form: ["Tipo de evento", "Fecha", "Invitados"],
      ex: ["Quinta Los Aromos", "Salón Ribera", "Espacio Delta"],
      lead: "Tu espacio es lindo y tu Instagram lo muestra. Pero nadie reserva su casamiento desde un mensaje directo.",
      pains: [
        ["Tu contacto es un gmail.", "Tu espacio se ve de alto nivel, pero tu mail y el link de tu bio no están a la misma altura.", "Dominio propio", "tuespacio.com y una web a la altura de tu lugar."],
        ["No se entiende qué ofrecés.", "Capacidad, ambientes, servicios, horarios: el cliente no encuentra lo básico y pregunta… o se va.", "El espacio explicado", "Capacidad, ambientes, servicios y fotos de eventos reales."],
        ["Respondés lo mismo todos los días.", "“¿Qué fechas tenés libres?”, “¿Cuánta gente entra?”, “¿Cuánto sale?”. Siempre por DM.", "Formulario que filtra", "Tipo de evento, fecha, invitados y presupuesto antes de que te escriban."],
      ],
      has: { 1: ["El espacio y sus eventos", "Fotos por ambiente y de eventos reales."], 2: ["Propuestas explicadas", "Casamientos, cumpleaños, empresas: qué incluye cada una."], 4: ["El lugar", "Su historia, quién lo atiende y lo que dicen tus clientes."] },
      faq1: "Ayudan, pero no son obligatorias. Trabajo con lo que tenés y te digo qué ambientes y eventos conviene fotografiar primero.",
      portfolio: "Galería de hasta 10 eventos o ambientes",
    },
  };
  const ORDER = ["estudio", "constructora", "piletas", "consultorio", "estetica", "taller", "salon", "negocio"];

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const root = document.documentElement;
  const nameInput = $("#name");
  let current = "negocio";
  let typed = "";

  /* muestras de la carta */
  const chips = $("#chips");
  chips.innerHTML = ORDER.map((k) => {
    const d = R[k];
    return `<button type="button" class="chip" data-k="${k}" aria-pressed="false" style="--c:${d.bg}">
      <span class="chip__swatch" aria-hidden="true"></span>
      <span class="chip__label"><span class="chip__name">${d.chip}</span><span class="chip__color">${d.color}</span></span>
    </button>`;
  }).join("");

  function slug(s) {
    return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 24);
  }

  function renderMini() {
    const d = R[current];
    const name = typed.trim() || d.name;
    const url = typed.trim() ? `${slug(typed) || "tunegocio"}.com` : d.url;
    $$("[data-t=url]").forEach((el) => (el.textContent = url));
    const nav = d.sections.map((s) => `<span>${esc(s)}</span>`).join("");
    const form = d.form.map((f) => `<span class="mini__field">${esc(f)}</span>`).join("");
    const tiles = d.sections.slice(0, 3).map((s, i) => `<span class="mini__tile"><span class="mini__tname">${esc(s)}</span><span class="mini__tline">${["Lo mejor primero, cada uno con su ficha.", "Qué incluye y cómo se trabaja.", "Quién está detrás y cómo contactar."][i]}</span></span>`).join("");
    $$("[data-mini]").forEach((el) => {
      const wide = el.dataset.mini === "wide";
      el.innerHTML = `
        <div class="mini__top"><b>${esc(name)}</b>${wide ? `<span class="mini__nav">${nav}</span>` : `<span class="mini__burger" aria-hidden="true"></span>`}</div>
        <div class="mini__hero"><img class="mini__photo" src="img/rubro-${current}.jpg" alt="" width="960" height="640" loading="lazy"><span class="mini__h">${esc(d.tagline)}</span></div>
        <div class="mini__tiles">${tiles}</div>
        <div class="mini__form"><span class="mini__ftitle">Contanos tu proyecto</span>${form}<span class="mini__wa">Consultar por WhatsApp</span></div>`;
    });
  }

  function waLink() {
    const d = R[current];
    const who = typed.trim() ? ` de ${typed.trim()}` : "";
    const rub = current === "negocio" ? "mi negocio" : d.nombre.replace(/^tus? /, "mi ");
    const msg = `Hola Emilia, me interesa una web para ${rub}${who}.`;
    return `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  }

  function apply(k, { push = false } = {}) {
    if (!R[k]) k = "negocio";
    current = k;
    const d = { ...base, ...R[k] };
    root.dataset.rubro = k;
    root.style.setProperty("--chip", d.bg);
    root.style.setProperty("--chip-ink", d.ink);
    root.style.setProperty("--chip-soft", d.soft);
    $('meta[name="theme-color"]').content = d.bg;

    $$(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.k === k)));
    $$("[data-t]").forEach((el) => {
      const v = d[el.dataset.t];
      if (typeof v === "string" && el.textContent !== v) {
        el.textContent = v;
        if (el.dataset.t === "tu") { el.classList.remove("swap"); void el.offsetWidth; el.classList.add("swap"); }
      }
    });

    $("#pains").innerHTML = d.pains.map(([s, p, ns, np]) => `
      <li class="pain">
        <div class="pain__now"><h3>${esc(s)}</h3><p>${esc(p)}</p></div>
        <div class="pain__fix"><h3>${esc(ns)}</h3><p>${esc(np)}</p></div>
      </li>`).join("");

    const has = base.has.map((row, i) => (d.has && d.has[i]) || row);
    $("#has").innerHTML = `<li class="has__row has__row--head"><h2 id="has-h">Lo que tiene tu web</h2></li>` +
      has.map(([n, t]) => `<li class="has__row"><h3 class="has__name">${esc(n)}</h3><p class="has__desc">${esc(t)}</p></li>`).join("");

    $$("[data-ex]").forEach((b, i) => (b.textContent = d.ex[i]));
    nameInput.placeholder = d.name;
    renderMini();
    $$(".js-wa").forEach((a) => (a.href = waLink()));

    if (push) {
      const url = new URL(location.href);
      if (k === "negocio") url.searchParams.delete("rubro"); else url.searchParams.set("rubro", k);
      history.replaceState(null, "", url);
    }
  }

  const heroEl = $(".hero");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  function paint(b, k) {
    if (still.matches || k === current) return;
    const hr = heroEl.getBoundingClientRect();
    const br = b.getBoundingClientRect();
    const x = br.left + br.width / 2 - hr.left;
    const y = br.top + br.height / 3 - hr.top;
    const r = Math.hypot(Math.max(x, hr.width - x), Math.max(y, hr.height - y));
    const grow = document.createElement("span");
    grow.className = "paint";
    grow.style.background = R[k].bg;
    heroEl.prepend(grow);
    const anim = grow.animate(
      [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${r}px at ${x}px ${y}px)` }],
      { duration: 820, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" }
    );
    heroEl.classList.add("is-painting");
    anim.onfinish = () => { grow.remove(); heroEl.classList.remove("is-painting"); };
  }
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    paint(b, b.dataset.k);
    apply(b.dataset.k, { push: true });
  });
  chips.addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    const list = $$(".chip");
    const i = list.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    const n = list[(i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length];
    n.focus();
  });

  nameInput.addEventListener("input", () => {
    typed = nameInput.value;
    renderMini();
    $$(".js-wa").forEach((a) => (a.href = waLink()));
  });
  $$("[data-ex]").forEach((b) => b.addEventListener("click", () => {
    nameInput.value = b.textContent;
    typed = b.textContent;
    renderMini();
    $$(".js-wa").forEach((a) => (a.href = waLink()));
  }));

  const alias = { estudios: "estudio", steel: "constructora", odontologia: "consultorio", amoblamientos: "taller", eventos: "salon", minipiscinas: "piletas" };
  const q = (new URLSearchParams(location.search).get("rubro") || "").toLowerCase();
  root.classList.add("no-trans");
  apply(alias[q] || q || "negocio");
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("no-trans")));

  /* botón flotante: aparece después de la portada */
  const float = $(".wa-float");
  const hero = $(".hero");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => float.classList.toggle("is-on", !en.isIntersecting), { threshold: 0.05 }).observe(hero);
  } else float.classList.add("is-on");
})();
