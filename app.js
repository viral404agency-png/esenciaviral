/* =========================================================
   VIRAL 404 · BUSINESS CITY — paneles, recorrido y contacto
   ========================================================= */
(function () {
  const C = window.V404, L = C.links;
  const $ = (s, r = document) => r.querySelector(s);
  const IMG = (n) => "assets/img/" + n + ".webp";
  const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const ext = (href, label, cls = "") => href ? `<a class="btn ${cls}" href="${esc(href)}" target="_blank" rel="noopener">${label} ↗</a>` : "";
  const D = window.City.DISTRICTS;
  const dc = (id) => D.find((d) => d.id === id);

  const TOUR = D.filter((d) => d.id !== "hub").map((d) => d.id);
  const store = { get() { try { return JSON.parse(sessionStorage.getItem("v404-visited") || "[]"); } catch (_) { return []; } }, set(v) { try { sessionStorage.setItem("v404-visited", JSON.stringify(v)); } catch (_) {} } };
  const visited = new Set(store.get());
  const framed = (() => { try { return window.self !== window.top; } catch (_) { return true; } })();

  /* ---------- piezas reutilizables ---------- */
  const gal = (items) => `<div class="gal">${items.map(([img, cap, wide]) =>
    `<button class="${wide ? "wide" : ""}" data-lb="${img}" data-cap="${esc(cap)}"><img loading="lazy" src="${IMG(img + "-s")}" alt="${esc(cap)}"><span>${esc(cap)}</span></button>`).join("")}</div>`;
  const tabs = (items) => `<div class="tabs" role="tablist">${items.map(([k, l], i) => `<button role="tab" data-tab="${k}" class="${i ? "" : "on"}" aria-selected="${!i}">${esc(l)}</button>`).join("")}</div>`;
  const chips = (arr, c) => `<div class="chips">${arr.map((x) => `<span class="chip${c ? " c" : ""}"${c ? ` style="--c:${c}"` : ""}>${esc(x)}</span>`).join("")}</div>`;
  const flow = (arr, c) => `<div class="flowrow" style="--c:${c}">${arr.map((x, i, a) => `<div class="nd"><b>${String(i + 1).padStart(2, "0")}</b>${esc(x)}</div>${i < a.length - 1 ? '<i class="ar"></i>' : ""}`).join("")}</div>`;
  /* puntos de color: qué distritos conecta cada caso (el ecosistema) */
  const links = (ids) => `<div class="eco" aria-label="Distritos que conecta">${ids.map((id) => `<button data-go="${id}" style="--c:${dc(id).c}" title="${esc(dc(id).name)}"><i></i>${esc(dc(id).name)}</button>`).join("")}</div>`;

  /* ---------- casos reales (solo información verificable) ---------- */
  const CASES = {
    vortice: { t: "Vórtice", k: "Promotora y comercializadora inmobiliaria", img: "vortice-logo", contain: true, tags: ["Inmobiliario", "Tecnología"], d: ["inmo", "crea", "tech", "arq"],
      p: "Comercializa proyectos de vivienda, villas y lotes en el Eje Cafetero y Antioquia, como aliada de constructoras y compradores. Para cada proyecto: comprador, concepto, pauta en Meta, calificación de leads, CRM y reportes.",
      url: C.vortice.url },
    accesspark: { t: "accesspark", k: "Tecnología para parqueaderos", img: "ap-hero", tags: ["Tecnología"], d: ["tech", "crea"],
      p: "Ecosistema inteligente de estacionamiento: lectura de placas (LPR), autopago, software en la nube y monitoreo. Llevamos el discurso técnico a lenguaje de negocio.",
      url: "" },
    zuba: { t: "ZUBA", k: "Desarrolladora inmobiliaria · Paraguay", img: "zuba-torre", tags: ["Inmobiliario"], d: ["inmo", "crea"],
      p: "Desarrolladora urbana con edificios residenciales en Asunción y Luque. Comunicación de su respaldo institucional (calificación de Fitch y auditoría) para inversionistas.",
      url: "https://www.zuba.com.py/" },
    delav: { t: "Delav Capital", k: "Inversión inmobiliaria · Paraguay", img: "delav-logo", contain: true, tags: ["Inmobiliario", "Tecnología"], d: ["inmo", "tech", "crea"],
      p: "Embudo para personas interesadas en invertir, con un canal en español para Colombia y otro en inglés para Europa: anuncio, WhatsApp con CRM Kommo, comunidad privada, workshop y llamada 1:1." },
    food: { t: "Food City", k: "Restaurante", img: "fc-burger", tags: ["Negocios", "Diseño"], d: ["neg", "crea", "arq"],
      p: "Restaurante retro con discos de vinilo: fotografía de producto, menú «Clásicos retro», diseño de fachada y piezas para domicilios en Rappi y DiDi Food." },
    nomada: { t: "Nómada Playa Salguero", k: "Restaurante · Santa Marta", img: "nomada-pizza", tags: ["Negocios", "Diseño"], d: ["neg", "crea", "tech"],
      p: "Restaurante en Playa Salguero, Santa Marta, con su línea Fant Asia. Piezas de menú, contenido, promociones y un recorrido que termina en WhatsApp, domicilios y reservas." },
    osteria: { t: "La Ostería", k: "Taberna casual · Villa de Leyva", img: "ost-muro", tags: ["Negocios", "Diseño"], d: ["crea", "neg", "arq"],
      p: "Sesiones de fotografía del espacio, la música en vivo, la comida y los cócteles, para contenido y pauta." },
    alma: { t: "Alma Pilates", k: "Estudio de pilates · Medellín", img: "alma-sign", tags: ["Negocios", "Diseño"], d: ["neg", "crea", "arq"],
      p: "Identidad de marca: logotipo, paleta, aplicaciones y señalética del estudio." },
    metaless: { t: "MetaLess", k: "Stablecoin · branding 360", img: "cr-metaless-coin", tags: ["Cripto", "Diseño"], d: ["tech", "crea"],
      p: "Identidad para una stablecoin: isologo que une la M y la L, la mascota lobo, la moneda, banners para X y memes para la comunidad." },
    magallaneer: { t: "Magallaneer", k: "Token · comunidad Web3", img: "cr-magallaneer-logo", tags: ["Cripto", "Diseño"], d: ["tech", "crea"],
      p: "«Navigate the Web3 sea»: logo con los Shiba piratas, banners, posts y memes para la comunidad cripto." },
    dimenfy: { t: "Dimenfy", k: "Marketing para proyectos cripto", img: "cr-dimenfy-web", tags: ["Cripto", "Tecnología"], d: ["tech", "crea"],
      p: "Piezas para sus servicios: desarrollo de sitios web cripto, verificación y crecimiento en X, y segmentación de traders e inversionistas." },
    yafa: { t: "$YAFA", k: "Criptomoneda", img: "cr-yafa-feed", tags: ["Cripto", "Diseño"], d: ["tech", "crea"],
      p: "Moneda y contenido para redes: «más que una criptomoneda», del minimalismo a las propuestas más atrevidas." },
    tektor: { t: "Tektor", k: "Identidad de marca", img: "br-tektor-gorra", tags: ["Diseño"], d: ["crea"],
      p: "Logo, manual de marca, tipografías, colores y aplicaciones como gorras y tarjetas." },
    hidro: { t: "Hidrogarcía", k: "Planta de agua · branding", img: "br-hidro-agua", tags: ["Negocios", "Diseño"], d: ["crea", "neg"],
      p: "Marca, botellones, uniformes y piezas de domicilio para una planta purificadora de agua." },
    sotavento: { t: "Sotavento", k: "Chocolate · empaque", img: "br-sotavento", tags: ["Negocios", "Diseño"], d: ["crea", "neg"],
      p: "Marca y empaque para una barra de chocolate." },
    agrogarpe: { t: "Agrogarpe", k: "Agropecuaria · redes", img: "br-agrogarpe-banner", tags: ["Negocios", "Diseño"], d: ["crea", "neg"],
      p: "Logo y piezas de producto para insumos agrícolas y alimento animal." },
    globaliado: { t: "Globaliado", k: "Registro de empresas en EE. UU.", img: "br-globaliado2", tags: ["Negocios", "Diseño"], d: ["crea", "neg"],
      p: "Anuncios e historias para explicar el registro de una LLC y la cuenta bancaria en Estados Unidos." },
    duelista: { t: "El Rincón del Duelista", k: "Cartas coleccionables · Medellín", img: "br-duelista-post", tags: ["Negocios", "Diseño"], d: ["crea", "neg"],
      p: "Logo, personaje de marca, estrategia y contenido para una tienda de cartas coleccionables." },
    cale: { t: "Calé", k: "Café y repostería · fotografía", img: "cale-cheese", tags: ["Negocios", "Diseño"], d: ["crea", "neg"],
      p: "Fotografía de producto para carta y redes: cheesecake de frutos rojos, galletas red velvet, fudge y clásicas." },
    casona: { t: "Casona Piazetta", k: "Villa boutique · San Juan, Puerto Rico", img: "ph-casona-fachada", tags: ["Negocios", "Diseño"], d: ["crea", "neg", "arq"],
      p: "Video y fotografía del espacio: fachada, terraza, salones y cocina, para reservas y anuncios." },
    dmi: { t: "Dimension Marketing", k: "Marca, interiores y web", img: "web-dmi", tags: ["Diseño", "Tecnología"], d: ["crea", "arq", "tech"],
      p: "Logo asimétrico, uniformes, carnés, interiores del espacio de trabajo y sitio web." },
    scaley: { t: "Scaley", k: "Diseño web · UI", img: "web-scaley", tags: ["Tecnología", "Diseño"], d: ["tech", "crea"],
      p: "Sitio web y UI, del minimalismo al maximalismo." },
    pack: { t: "Marcas de consumo", k: "Branding y packaging", img: "branding-packaging", tags: ["Diseño"], d: ["crea", "neg"],
      p: "Empaques y marca para negocios: agua, chocolates, repostería y más." }
  };

  function caseCard(id) {
    const c = CASES[id];
    return `<article class="case" data-tags="${c.tags.join(",")}">
      <button class="img${c.contain ? " contain" : ""}" data-lb="${c.img}" data-cap="${esc(c.t)}"><img loading="lazy" src="${IMG(c.img + "-s")}" alt="${esc(c.t)}"></button>
      <div class="in"><div class="k">${esc(c.k)}</div><h3>${esc(c.t)}</h3><p>${esc(c.p)}</p>
      ${links(c.d)}${c.url ? `<div class="row">${ext(c.url, "Sitio web")}</div>` : ""}</div></article>`;
  }

  /* ---------- contenido de cada distrito ---------- */
  const STEPS = [
    ["Estudio del proyecto", "arquitectura · ubicación · producto", "Entendemos qué se vende: el diseño, el entorno, los atributos y el contexto del proyecto."],
    ["Investigación", "mercado · competencia", "Miramos el mercado, la competencia y dónde está la oportunidad real."],
    ["Comprador", "públicos · motivaciones", "Definimos quién compra y por qué: un comprador para cada proyecto, no uno para todos."],
    ["Estrategia", "propuesta de valor · mensaje", "Construimos la propuesta de valor, el posicionamiento y lo que se va a comunicar."],
    ["Herramientas", "landing · CRM · automatización", "Preparamos formularios, landing pages, CRM e integraciones antes de invertir un peso."],
    ["Comercialización", "contenido · pauta · captación", "Fotografía, video, piezas y pauta para atraer a las personas correctas."],
    ["Optimización", "seguimiento · resultados", "Medimos lead a lead, hasta la visita y la venta, y ajustamos lo que no funciona."]
  ];

  /* piezas reales para la cámara del distrito creativo */
  const SHOTS = [
    ["ost-coctel", "La Ostería · cócteles"],
    ["fc-hand", "Food City · producto"],
    ["arq-pel-1", "Peluquería · render del espacio"],
    ["cale-fudge", "Calé · galleta fudge"],
    ["ph-casona-terraza", "Casona Piazetta · el espacio"],
    ["ost-patio", "La Ostería · el patio"],
    ["fc-malteadas", "Food City · malteadas"],
    ["cale-redvelvet", "Calé · red velvet"],
    ["ost-musica", "La Ostería · música en vivo"],
    ["ph-retro-costilla", "Food City · costillas"],
    ["ph-casona-sala", "Casona Piazetta · salón"],
    ["cale-clasicas", "Calé · galletas clásicas"],
    ["ost-plato", "La Ostería · comida"],
    ["alma-studio", "Alma Pilates · estudio"]
  ];

  const CONTENT = {
    inmo: () => `
      <div class="eyebrow">Distrito 01 · Inmobiliario</div>
      <h2>Vender un proyecto empieza antes de la pauta</h2>
      <p class="lead">Así acompañamos la comercialización de un proyecto inmobiliario. Toca cada paso.</p>
      <div class="steps">${STEPS.map(([t, tg, p], i) => `
        <button class="step${i === 0 ? " open" : ""}"><span class="n">${i + 1}</span>
          <span><h4>${t}</h4><span class="tagline">${tg}</span><p>${p}</p></span></button>`).join("")}</div>
      <p class="big">Comercializar un proyecto empieza mucho antes de activar una campaña.</p>
      <div class="eyebrow" style="margin-top:22px">Del anuncio a la venta</div>
      ${flow(["Creatividad", "Pauta", "Lead", "CRM", "Asesor", "Visita", "Venta"], "var(--c)")}

      <div class="eyebrow" style="margin-top:8px">Caso · Vórtice</div>
      <div class="cases">${caseCard("vortice")}</div>
      <div class="eyebrow">Proyectos de Vórtice · toca para visitarlos</div>
      <div class="plist">${C.vortice.projects.map(([n, city, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener"><b>${esc(n)}</b><small>${esc(city)}</small><i>↗</i></a>`).join("")}</div>
      ${gal([["vortice-bva166", "Pieza de pauta para apartasuites · diciembre 2026", 0], ["vortice-dash", "Panel de contenido orgánico de Vórtice", 0]])}

      <h3 class="sub">Dashboard de análisis de anuncios</h3>
      <p class="lead">Cada anuncio se mide por lo que vende, no por lo barato que sale el lead: primero ventas, luego negociación y citas agendadas. El costo por lead queda como referencia.</p>
      <div class="dash" id="dash">
        <div class="dtop"><b>Meta Ads · proyecto inmobiliario</b><div class="dseg" id="dseg"><button class="on" data-r="ventas">Ventas</button><button data-r="neg">Negociación</button><button data-r="cpl">CPL</button></div></div>
        <div class="kpis">${[["$18,4 M", "inversión"], ["642", "leads"], ["311", "calificados"], ["38", "visitas"], ["6", "ventas"]].map(([n, t]) => `<div><b>${n}</b><small>${t}</small></div>`).join("")}</div>
        <div class="drows" id="drows"></div>
        <p class="dnote">Datos de ejemplo para mostrar cómo funciona. El tablero real se conecta a Meta en solo lectura y cruza cada anuncio con el CRM.</p>
      </div>

      <h3 class="sub">Agentes y herramientas para la inmobiliaria</h3>
      <p class="lead">Un ecosistema inmobiliario donde cada pieza le pasa información a la siguiente, del anuncio a la escritura.</p>
      <div class="agents">${[
        ["◎", "Agente de atención por WhatsApp", "Responde al instante, pregunta lo justo y pasa el contacto al asesor cuando hay interés real."],
        ["★", "Calificador de leads", "Ordena a cada persona según su perfil y su momento de compra, para que el equipo llame primero a quien está listo."],
        ["▲", "Calificador de creativos", "Le pone nota a un anuncio antes de pautarlo y la compara después con lo que pasó en la vida real."],
        ["▦", "Dashboard de Meta Ads", "Inversión, leads, calificados, visitas y ventas por proyecto, en un solo lugar."],
        ["⇄", "CRM y seguimiento", "Cada lead con su historial: quién respondió, quién agendó y quién compró."],
        ["✎", "Informes automáticos", "Informes de pauta por proyecto, listos para presentar a la constructora."]
      ].map(([i, t, p]) => `<div class="ag"><i>${i}</i><div><b>${t}</b><p>${p}</p></div></div>`).join("")}</div>
      ${flow(["Anuncio", "Agente WhatsApp", "Calificador", "CRM", "Asesor", "Visita", "Venta", "Dashboard"], "var(--c)")}
      ${gal([["tool-calificador", "Calificador de creativos · herramienta propia", 1]])}

      <div class="eyebrow" style="margin-top:8px">Inversión inmobiliaria · Paraguay</div>
      <div class="cases two">${caseCard("zuba")}${caseCard("delav")}</div>`,

    arq: () => `
      <div class="eyebrow">Distrito 02 · Arquitectura y diseño</div>
      <h2>Entendemos los espacios antes de comunicarlos</h2>
      <p class="lead">Formación en arquitectura aplicada a la estrategia: un proyecto se explica mejor cuando se entiende cómo está pensado. Por eso este distrito está al lado del inmobiliario.</p>
      ${chips(["Diseño interior", "Mobiliario", "Planimetría", "Modelado 3D", "Diseño paramétrico", "Recorridos en realidad virtual", "Renders"])}
      ${tabs([["loc", "Locales"], ["fach", "Fachadas"], ["int", "Oficina y cocina"]])}
      <section class="tabp" data-p="loc">
        <div class="case"><div class="in"><div class="k">Diseño de local · antes y después</div><h3>Peluquería</h3><p>Un local vacío de 12 metros convertido en salón: puestos con espejos en arco, lavacabezas, zona de tratamientos, sala de espera y baño.</p></div></div>
        <div class="ba"><button data-lb="arq-pel-antes" data-cap="Peluquería · el local antes"><img loading="lazy" src="${IMG("arq-pel-antes-s")}" alt="El local antes"><span>Antes</span></button><button data-lb="arq-pel-1" data-cap="Peluquería · render"><img loading="lazy" src="${IMG("arq-pel-1-s")}" alt="Render del salón"><span>Después · render</span></button></div>
        ${gal([["arq-pel-2", "Peluquería · puestos con espejos en arco", 1], ["arq-pel-3", "Peluquería · sala de espera", 0], ["arq-pel-4", "Peluquería · zona de tratamientos", 0]])}
      </section>
      <section class="tabp" data-p="fach" hidden>
        <p class="lead">Fachadas pensadas para que el negocio se vea y se recuerde desde la calle.</p>
        ${gal([["arq-fc-1", "Food City · fachada", 1], ["arq-fc-2", "Food City · entrada", 0], ["arq-agro", "Agrogarpe · fachada", 0], ["arq-pan-1", "Panadería San Francisco · fachada", 1], ["arq-pan-2", "Panadería San Francisco · esquina", 1]])}
      </section>
      <section class="tabp" data-p="int" hidden>
        ${gal([["arq-oficina", "Oficina · Dimension Marketing", 1], ["arq-oficina-plan", "Oficina · planta en 3D", 0], ["dimension-interiores", "Oficina · marca en el espacio", 0], ["arq-cocina-1", "Cocina · villa", 1], ["arq-cocina-2", "Cocina · villa, otra vista", 0], ["alma-studio", "Espacio · Alma Pilates", 0], ["arquitectura", "Interiores, planimetría y VR", 1]])}
      </section>
      <div class="case"><div class="in"><div class="k">Reconocimiento</div><h3>Best Architectural Design Award 2023</h3><p>Facultad de Arquitectura y Urbanismo, Universidad Central de Venezuela.</p></div></div>
      <p class="big">Lo que se ve, lo que se siente y lo que vale: la arquitectura ayuda a contar las tres cosas.</p>
      <div class="row">${ext(L.instagramArq, "Instagram de arquitectura")}</div>`,

    crea: () => `
      <div class="eyebrow">Distrito 03 · Creativo</div>
      <h2>Rompe las reglas, dispara la idea</h2>
      <p class="lead">Elige qué quieres ver: las marcas que creamos o la fotografía de negocio.</p>
      ${tabs([["brand", "Branding"], ["foto", "Fotografía"]])}
      <section class="tabp" data-p="brand">
        <div class="logos">${[["br-tektor-logo", "Tektor"], ["br-duelista-logo", "El Rincón del Duelista"], ["br-agrogarpe-logo", "Agrogarpe"], ["br-vzla", "Venezuela es Voz"], ["nomada-logo", "Nómada"], ["food-logo", "Food City"], ["alma-brand", "Alma Pilates"], ["cr-ml-icon", "MetaLess"]].map(([i, n]) => `<button data-lb="${i}" data-cap="${esc(n)}"><img loading="lazy" src="${IMG(i + "-s")}" alt="${esc(n)}"></button>`).join("")}</div>
        <div class="cases two">${caseCard("tektor")}${caseCard("hidro")}${caseCard("duelista")}${caseCard("agrogarpe")}${caseCard("sotavento")}${caseCard("globaliado")}</div>
        ${gal([["br-hidro-delivery", "Hidrogarcía · domicilio", 0], ["br-tripvalor", "Tripvalor · viajes", 0], ["branding-packaging", "Packaging y uniformes", 1]])}
        <div class="case home"><div class="in"><div class="k">Nuestra casa</div><h3>Viral 404</h3><p>Nuestra propia marca: el personaje Vyra, el sitio web, las tarjetas y el contenido.</p></div></div>
        ${gal([["vx-cards", "Viral 404 · tarjetas", 1], ["vx-vyra", "Viral 404 · Vyra"], ["vx-404", "Viral 404 · redes"]])}
      </section>
      <section class="tabp" data-p="foto" hidden>
        <div class="cam" id="cam">
          <div class="vf"><img id="camImg" src="${IMG(SHOTS[0][0] + "-s")}" alt="${esc(SHOTS[0][1])}"><span class="c1"></span><span class="c2"></span><span class="c3"></span><span class="c4"></span>
            <div class="rec"><i></i>REC</div><div class="cnt" id="camCnt">01/${String(SHOTS.length).padStart(2, "0")}</div><div class="flash" id="flash"></div></div>
          <div class="camBar"><span id="camCap">${esc(SHOTS[0][1])}</span><button class="shutter" id="shutter" aria-label="Disparar: ver la siguiente foto"></button></div>
        </div>
        <p class="note">Presiona el obturador para ver la siguiente foto.</p>
        <div class="cases two">${caseCard("osteria")}${caseCard("casona")}${caseCard("food")}${caseCard("cale")}</div>
      </section>
      <div class="row">${ext(L.portfolio, "Portafolio en Behance")}${ext(L.instagramStudio, "Instagram TovartStudio")}</div>`,
    tech: () => `
      <div class="eyebrow">Distrito 04 · Tecnológico</div>
      <h2>Tecnología que se explica en lenguaje de negocio</h2>
      <p class="lead">Elige qué quieres ver.</p>
      ${tabs([["cripto", "Cripto y Web3"], ["herr", "Herramientas digitales"], ["soft", "Software"]])}
      <section class="tabp" data-p="cripto">
        <div class="crypto">
          <div class="tick" aria-hidden="true"><div>${Array(2).fill("<span>MetaLess</span><span>$YAFA</span><span>Magallaneer</span><span>Dimenfy</span><span>Web3</span><span>Stablecoins</span><span>Tokens</span>").join("")}</div></div>
          <h3>Marcas para proyectos cripto</h3>
          <p>Identidad para stablecoins y tokens, mascotas, monedas en 3D, banners para X, memes para la comunidad, sitios web y estrategias para llegar a traders e inversionistas.</p>
          <div class="cases">${caseCard("metaless")}</div>
          ${gal([["cr-ml-360", "MetaLess · branding 360", 1], ["cr-ml-b1", "MetaLess · «When the market is lost, MetaLess finds the way»", 1], ["cr-ml-coin2", "MetaLess · moneda", 0], ["cr-ml-icon", "MetaLess · ícono de la app", 0], ["cr-ml-b2", "MetaLess · «Uncertainty is temporary»", 1], ["cr-metaless-coin", "MetaLess · mascota", 0], ["cr-metaless-hold", "MetaLess · meme «Hold / Buy»", 0]])}
          <div class="cases">${caseCard("yafa")}</div>
          ${gal([["cr-yafa", "$YAFA · moneda", 0], ["cr-dimenfy-feed", "Contenido cripto para redes", 0]])}
          <div class="cases two">${caseCard("magallaneer")}${caseCard("dimenfy")}</div>
          ${gal([["cr-magallaneer-banner", "Magallaneer · «Navigate the Web3 sea»", 1], ["cr-dimenfy-bb", "Dimenfy · segmentación de traders", 1]])}
        </div>
      </section>
      <section class="tabp" data-p="herr" hidden>
        <p class="lead">Herramientas que construimos para que cada peso de pauta se pueda seguir hasta la venta.</p>
        ${flow(["Anuncio", "Formulario", "CRM", "Agente IA", "Asesor", "Reporte"], "var(--c)")}
        <div class="agents">${[
          ["▦", "Dashboards", "Meta Ads por proyecto, con alertas y ranking de anuncios por ventas."],
          ["◎", "Agentes de IA", "Atención por WhatsApp, calificación de leads y respuestas sin inventar precios."],
          ["▲", "Calificador de creativos", "Nota antes de pautar y comparación con el resultado real."],
          ["⇄", "CRM e integraciones", "Formularios de Meta, WhatsApp y correo conectados al CRM."]
        ].map(([i, t, p]) => `<div class="ag"><i>${i}</i><div><b>${t}</b><p>${p}</p></div></div>`).join("")}</div>
        ${gal([["tool-calificador", "Calificador de creativos", 1], ["vortice-dash", "Panel orgánico · Vórtice", 0], ["web-scaley", "Diseño web · Scaley", 0], ["web-dmi", "Sitio web · Dimension Marketing", 1]])}
      </section>
      <section class="tabp" data-p="soft" hidden>
        <p class="lead">Caso accesspark: una empresa colombiana de tecnología para parqueaderos, con 18 años en el mercado.</p>
        <div class="lpr" id="lpr" aria-label="Así funciona AccessLess">
          <div class="road"><div class="car"><span>ABC 123</span></div><div class="cam2"></div><div class="beam"></div><div class="gate"></div></div>
          <div class="lsteps">${["La cámara LPR lee la placa", "La barrera se abre", "Se paga con la placa", "Se lee otra vez", "Sale sin ticket"].map((x, i) => `<div><b>${i + 1}</b>${x}</div>`).join("")}</div>
        </div>
        <div class="stats">${[["194+", "parqueaderos"], ["23+", "ciudades"], ["70M+", "controles al año"], ["95+", "clientes activos"]].map(([n, t]) => `<div><b>${n}</b><small>${t}</small></div>`).join("")}</div>
        <p class="note">Cifras de la información pública de accesspark.</p>
        ${chips(["AccessLess", "Gaston Web · software en la nube", "Pitty Monitor · anticipa fallos", "TriAna · agente de IA", "AccessPay"], "var(--c)")}
        <div class="case"><div class="in"><div class="k">Feria ESS+ 2026 · Corferias</div><h3>Avanzamos Distinto</h3><p>Estrategia antes, durante y después de la feria, la revelación de TriAna y el seguimiento a los contactos para llevarlos a una conversación comercial.</p></div></div>
        ${gal([["ap-hero", "accesspark · Avanzamos Distinto", 1], ["ap-post", "Pieza: software a la medida"], ["ap-grid", "Grilla de contenido"]])}
      </section>`,

    neg: () => `
      <div class="eyebrow">Distrito 05 · Negocios</div>
      <h2>La calle comercial de la ciudad</h2>
      <p class="lead">Restaurantes, cafés, estudios y marcas locales. Cada negocio usa el creativo y el tecnológico a su medida.</p>
      <div class="cases">${caseCard("food")}</div>
      ${gal([["fc-hand", "Food City · hamburguesa", 0], ["fc-malteadas", "Food City · malteadas", 0], ["fc-didi", "Food City · pieza para DiDi Food", 0], ["fc-rappi", "Food City · pieza para Rappi", 0], ["fc-fachada", "Food City · el local", 1]])}
      <div class="case"><div class="in"><div class="k">Domicilios</div><h3>Auditorías de restaurantes para Rappi y DiDi</h3><p>También hemos desarrollado auditorías de restaurantes para Rappi y DiDi: cómo se ve y cómo vende cada negocio dentro de las apps de domicilios.</p></div></div>
      <div class="cases two">${caseCard("nomada")}${caseCard("cale")}</div>
      ${gal([["cale-fudge", "Calé · galleta fudge", 0], ["cale-redvelvet", "Calé · red velvet", 0], ["nomada-fant1", "Nómada · Fant Asia", 0], ["nomada-fant2", "Nómada · Fant Asia", 0]])}
      <div class="cases two">${caseCard("osteria")}${caseCard("alma")}</div>
      ${chips(["Menú visual", "Fotografía de producto", "Auditorías Rappi y DiDi", "Pauta local", "Ventas por WhatsApp", "Temporadas"])}`,
    proy: () => `
      <div class="eyebrow">Distrito 06 · Portafolio</div>
      <h2>Todo el trabajo, conectado</h2>
      <p class="lead">Trabajo real, sin cifras infladas. Los puntos de color muestran qué distritos se juntan en cada caso.</p>
      <div class="filters" id="flt">${["Todos", "Inmobiliario", "Tecnología", "Cripto", "Negocios", "Diseño"].map((f, i) => `<button class="${i ? "" : "on"}" data-f="${f}">${f}</button>`).join("")}</div>
      <div class="cases" id="plist">${Object.keys(CASES).map(caseCard).join("")}</div>
      ${ext(L.portfolio, "Ver el portafolio completo", "solid")}`,

    oro: () => {
      const o = C.oroPaisa, r = o.raffle;
      return `<div class="oro">
      <div class="sep">Emprendimiento propio · marca independiente de ${esc(C.brand)}</div>
      <img class="orologo" src="${IMG("oro-logo-s")}" alt="ORO Paisa para Paisas, con Don Guillermo dentro de la O">
      <p class="slogan">${esc(o.slogan)}</p>
      <p class="lead">Joyería en oro 18K y plata 925, con la confianza de un negocio de familia paisa. Mira la vitrina y pide por WhatsApp.</p>
      <div class="eyebrow">La vitrina · toca una joya para verla</div>
      <div class="vitrina">${[["oro-p01", "Anillos en la mano"], ["oro-p02", "Pulseras y anillos"], ["oro-p03", "Aretes"], ["oro-p07", "Anillos de corazón"], ["oro-p08", "Dije de cruz"], ["oro-p11", "Anillo de oro"], ["oro-p14", "Anillo con piedra roja"], ["oro-p15", "Anillo con piedra azul"], ["oro-p30", "Set de colibrí"], ["oro-p31", "Set con piedra azul"], ["oro-p35", "Set con piedra verde"], ["oro-p43", "Argollas con corazón"], ["oro-p46", "Pulsera"], ["oro-rubi", "Set de rubí"], ["oro-mano", "Anillos"]].map(([i, n]) => `<button data-lb="${i}" data-cap="${esc(n)}"><img loading="lazy" src="${IMG(i + "-s")}" alt="${esc(n)}"><span>${esc(n)}</span></button>`).join("")}</div>
      <div class="row">${ext("https://wa.me/" + o.raffle.whatsapp + "?text=" + encodeURIComponent("Hola, quiero ver el catálogo de Oro Paisa para Paisas."), "Pedir el catálogo por WhatsApp", "gold")}</div>
      <div class="eyebrow" style="margin-top:16px">La Gran Rifa · sorteo ${esc(r.date)}</div>
      <button class="rifaimg" data-lb="rifa-flyer" data-cap="Gran Rifa Omega Gold × Oro Paisa para Paisas"><img src="${IMG("rifa-flyer")}" alt="Flyer de la Gran Rifa Omega Gold × Oro Paisa para Paisas: número a ${esc(r.price)}, sorteo el ${esc(r.date)}"></button>
      <div class="row">${ext("https://wa.me/" + r.whatsapp + "?text=" + encodeURIComponent("Hola, quiero apartar un número de la Gran Rifa Omega Gold × Oro Paisa para Paisas."), "Apartar mi número por WhatsApp", "gold")}${ext(r.instagram, esc(r.instagramHandle))}</div>
      <div class="row">${ext(o.url, "@oropaisaparapaisas")}</div></div>`;
    },

    hub: () => {
      const n = TOUR.filter((t) => visited.has(t)).length;
      const rows = ["vortice", "accesspark", "zuba", "delav", "osteria", "nomada", "food", "alma"];
      const cols = ["inmo", "arq", "crea", "tech", "neg"];
      return `
      <div class="eyebrow">El centro · Viral 404</div>
      <h2>Ningún distrito funciona solo</h2>
      <p class="lead">Recorriste ${n} de ${TOUR.length} distritos. Viral 404 es nuestro negocio y el centro de la ciudad: aquí se cruzan la estrategia, la creatividad y la tecnología de cada cliente.</p>
      <div class="matrix" style="--n:${cols.length}">
        <span></span>${cols.map((c) => `<span class="h" style="--c:${dc(c).c}" title="${esc(dc(c).name)}">${esc(dc(c).name.slice(0, 4))}</span>`).join("")}
        ${rows.map((r) => `<span class="r">${esc(CASES[r].t)}</span>${cols.map((c) => `<span class="dot${CASES[r].d.includes(c) ? " on" : ""}" style="--c:${dc(c).c}"></span>`).join("")}`).join("")}
      </div>
      <p class="note">Qué distritos se unen en cada cliente.</p>
      <div class="card">
        <img class="logo glitch" src="${IMG("vx-logo-t")}" alt="VIRAL 404 Marketing Agency">
        <div class="tl">${esc(C.slogan)}</div>
        <p style="margin:0 0 16px;font-size:16px;line-height:1.4;max-width:30ch">${esc(C.claim)}</p>
        <div class="who">${esc(C.person.name)}<small>${esc(C.person.role)} · ${esc(C.person.city)}</small></div>
      </div>
      <div class="grid2">
        ${ext(L.whatsapp, "WhatsApp", "solid")}
        ${L.email ? `<a class="btn" href="mailto:${esc(L.email)}">Correo</a>` : ""}
        ${ext(L.instagramAgency, "Instagram")}
        ${ext(L.website, "Sitio web")}
        ${ext(L.portfolio, "Portafolio")}
        ${ext(L.linkedin, "LinkedIn")}
        ${ext(L.tiktok, "TikTok")}
        ${ext(L.linktree, "Linktree")}
      </div>
      <p class="note" style="text-align:center">+57 322 958 1634${L.email ? " · " + esc(L.email) : ""}</p>
      <div class="grid2">${framed ? "" : `<button class="btn" id="vcard">Guardar contacto</button>`}<button class="btn" id="share" style="${framed ? "grid-column:1/-1" : ""}">Copiar enlace</button></div>
      <button class="btn" id="restart" style="width:100%;justify-content:center;margin-top:4px">Volver a recorrer la ciudad</button>`;
    }
  };

  /* ---------- panel ---------- */
  const panel = $("#panel"), scrim = $("#scrim"), pbody = $("#pbody");
  let current = null;

  function open(id) {
    const d = dc(id);
    current = id;
    pbody.innerHTML = CONTENT[id]();
    panel.style.setProperty("--c", d.c);
    $("#pnum").textContent = id === "hub" ? "el centro" : `${d.n} / 0${TOUR.length}`;
    panel.scrollTop = 0;
    panel.classList.add("on"); scrim.classList.add("on");
    panel.setAttribute("aria-hidden", "false");
    document.querySelectorAll(".district").forEach((g) => g.classList.toggle("active", g.dataset.id === id));
    if (id !== "hub") { visited.add(id); store.set([...visited]); }
    updateProgress();
    wire(id);
    $("#backBtn").focus({ preventScroll: true });
  }
  function close() {
    panel.classList.remove("on"); scrim.classList.remove("on");
    panel.setAttribute("aria-hidden", "true");
    document.querySelectorAll(".district").forEach((g) => g.classList.remove("active"));
    current = null;
    draw();
  }

  function nextLabel() {
    const next = TOUR.find((t) => !visited.has(t));
    return next ? dc(next) : null;
  }

  const TT = [
    [0, "Don Guillermo, arriero y dueño de finca, es la voz de la marca: historias, consejos y trato de familia."],
    [34, "Piezas reales de oro 18K y plata 925, con el material, el peso y la garantía dichos claro."],
    [67, "Catálogo digital, atención por WhatsApp e inteligencia artificial que responde sin inventar precios."],
    [100, "La tradición paisa, lista para comprarse desde el celular."]
  ];

  function wire(id) {
    // pestañas
    pbody.querySelectorAll(".tabs").forEach((tb) => tb.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-tab]"); if (!b) return;
      tb.querySelectorAll("button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
      tb.parentElement.querySelectorAll(":scope > .tabp").forEach((p) => { p.hidden = p.dataset.p !== b.dataset.tab; });
    }));
    // dashboard de ejemplo: ranking de anuncios
    const dr = $("#drows", pbody);
    if (dr) {
      const ADS = [["Video recorrido · casa modelo", 3, 9, 14, 61000], ["Carrusel · precios y plan de pagos", 2, 7, 11, 38000], ["Imagen · vista del lote", 1, 5, 9, 24000], ["Reel · testimonio de comprador", 0, 6, 12, 52000], ["Imagen · oferta de lanzamiento", 0, 2, 4, 19000]];
      const draw = (mode) => {
        const key = mode === "ventas" ? (a) => a[1] * 1000 + a[2] * 10 + a[3] : mode === "neg" ? (a) => a[2] * 100 + a[3] : (a) => -a[4];
        const rows = ADS.slice().sort((x, y) => key(y) - key(x));
        const max = Math.max(...rows.map((a) => mode === "cpl" ? a[4] : mode === "neg" ? a[2] : a[1])) || 1;
        dr.innerHTML = rows.map((a, i) => { const v = mode === "cpl" ? a[4] : mode === "neg" ? a[2] : a[1];
          return `<div class="dr"><span class="pos">${i + 1}</span><div class="nm"><b>${esc(a[0])}</b><small>${a[1]} ventas · ${a[2]} en negociación · ${a[3]} citas · CPL $${a[4].toLocaleString("es-CO")}</small><div class="bar"><i style="width:${Math.max(4, (v / max) * 100)}%"></i></div></div></div>`; }).join("");
      };
      draw("ventas");
      $("#dseg", pbody).addEventListener("click", (e) => { const b = e.target.closest("button[data-r]"); if (!b) return;
        $("#dseg", pbody).querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); draw(b.dataset.r); });
    }
    // acordeones
    pbody.querySelectorAll(".steps").forEach((wrap) =>
      wrap.querySelectorAll(".step").forEach((b) => b.addEventListener("click", () => {
        wrap.querySelectorAll(".step").forEach((x) => x.classList.toggle("open", x === b));
      })));
    // cámara creativa
    const sh = $("#shutter", pbody);
    if (sh) {
      let k = 0;
      const shoot = () => {
        k = (k + 1) % SHOTS.length;
        const [img, cap] = SHOTS[k];
        const f = $("#flash", pbody), im = $("#camImg", pbody);
        f.classList.remove("go"); void f.offsetWidth; f.classList.add("go");
        im.classList.remove("glx"); void im.offsetWidth; im.classList.add("glx");
        setTimeout(() => { im.src = IMG(img + "-s"); im.alt = cap; }, 120);
        $("#camCap", pbody).textContent = cap;
        $("#camCnt", pbody).textContent = String(k + 1).padStart(2, "0") + "/" + String(SHOTS.length).padStart(2, "0");
      };
      sh.addEventListener("click", shoot);
      $("#camImg", pbody).addEventListener("click", () => { const [img, cap] = SHOTS[k]; openLb(img, cap); });
    }
    // dashboard LPR
    const lpr = $("#lpr", pbody);
    if (lpr) requestAnimationFrame(() => setTimeout(() => lpr.classList.add("run"), 150));
    // tradición ↔ tecnología
    const r = $("#ttR", pbody);
    if (r) {
      const set = () => {
        const v = +r.value; $("#tt2", pbody).style.setProperty("--v", v / 100);
        const t = TT.reduce((a, b) => (Math.abs(b[0] - v) < Math.abs(a[0] - v) ? b : a));
        $("#ttTx", pbody).textContent = t[1];
      };
      r.addEventListener("input", set); set();
    }
    // rifa: elegir número y apartarlo por WhatsApp
    const g = $("#g100", pbody);
    if (g) g.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-n]"); if (!b || b.disabled) return;
      g.querySelectorAll("button").forEach((x) => x.classList.toggle("sel", x === b));
      const r = C.oroPaisa.raffle, n = b.dataset.n, inv = n[1] + n[0];
      $("#pickTx", pbody).innerHTML = `Tu número: <b>${n}</b>${inv !== n ? ` · invertido ${inv}` : ""}`;
      const a = $("#pickBtn", pbody);
      a.href = "https://wa.me/" + r.whatsapp + "?text=" + encodeURIComponent(`Hola, quiero apartar el número ${n} de la Gran Rifa Omega Gold × Oro Paisa para Paisas (sorteo del ${r.date}).`);
      a.removeAttribute("aria-disabled");
    });
    // filtros
    const flt = $("#flt", pbody);
    if (flt) flt.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      flt.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
      pbody.querySelectorAll("#plist .case").forEach((c) => {
        c.style.display = b.dataset.f === "Todos" || c.dataset.tags.includes(b.dataset.f) ? "" : "none";
      });
    });
    // final
    const vc = $("#vcard", pbody); if (vc) vc.addEventListener("click", saveVCard);
    const sb = $("#share", pbody); if (sb) sb.addEventListener("click", share);
    const rs = $("#restart", pbody); if (rs) rs.addEventListener("click", () => { visited.clear(); store.set([]); close(); });

    // siguiente distrito sugerido
    if (id !== "hub") {
      const n = nextLabel();
      const nx = document.createElement("div");
      nx.style.cssText = "display:flex;gap:8px;margin-top:22px";
      nx.innerHTML = n
        ? `<button class="btn solid" style="flex:1;justify-content:center" data-go="${n.id}">Siguiente: ${n.name} →</button>`
        : `<button class="btn solid" style="flex:1;justify-content:center" data-go="hub">Ver cómo se conecta todo →</button>`;
      pbody.appendChild(nx);
    }
    pbody.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); open(b.dataset.go); }));
  }

  /* ---------- lightbox ---------- */
  const lb = $("#lb");
  function openLb(img, cap) {
    $("#lbImg").src = IMG(img);
    $("#lbImg").alt = cap;
    $("#lbCap").innerHTML = `<span class="btn" style="pointer-events:none">${esc(cap)}</span>`;
    lb.classList.add("on");
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-lb]");
    if (!t || e.target.closest("a")) return;
    openLb(t.dataset.lb, t.dataset.cap);
  });
  const closeLb = () => { lb.classList.remove("on"); $("#lbImg").removeAttribute("src"); };
  $("#lbX").addEventListener("click", closeLb);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });

  /* ---------- contacto ---------- */
  function saveVCard() {
    const v = ["BEGIN:VCARD", "VERSION:3.0", `FN:${C.person.name}`, `ORG:${C.brand}`, `TITLE:${C.person.role}`,
      L.phone ? `TEL;TYPE=CELL:${L.phone}` : "", L.email ? `EMAIL:${L.email}` : "", L.website ? `URL:${L.website}` : "",
      `NOTE:${C.slogan}`, "END:VCARD"].filter(Boolean).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([v], { type: "text/vcard" }));
    a.download = "viral-404-ana-tovar.vcf";
    document.body.appendChild(a); a.click(); a.remove();
  }
  async function share() {
    const data = { title: C.brand + " · Business City", text: C.slogan, url: location.href };
    try { if (navigator.share && !framed) await navigator.share(data); else { await navigator.clipboard.writeText(location.href); $("#share").textContent = "Enlace copiado"; } } catch (_) { $("#share").textContent = "Copia el enlace de la barra"; }
  }

  /* ---------- progreso, menú y ciudad ---------- */
  function updateProgress() {
    const n = TOUR.filter((t) => visited.has(t)).length;
    $("#dots").innerHTML = TOUR.map((t) => `<i class="${visited.has(t) ? "on" : ""}" style="--c:${dc(t).c}"></i>`).join("") + `<span>${n}/${TOUR.length}</span>`;
    document.querySelectorAll("nav.dock button").forEach((b) => b.classList.toggle("visited", visited.has(b.dataset.id)));
  }
  function buildDock() {
    $("#dock").innerHTML = D.map((d) => `<button data-id="${d.id}" style="--c:${d.c}"><i></i>${d.name}</button>`).join("");
    $("#dock").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) open(b.dataset.id); });
  }
  const svg = $("#city");
  let lastWide = null;
  const draw = () => { lastWide = window.City.render(svg, open, visited); };

  $("#backBtn").addEventListener("click", close);
  scrim.addEventListener("click", close);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { if (lb.classList.contains("on")) closeLb(); else if (current) close(); } });

  let rz;
  window.addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      const b = svg.parentElement;
      const w = b.clientWidth >= 760 && b.clientWidth / Math.max(b.clientHeight, 1) > 1.15;
      if (w !== lastWide) draw();
    }, 150);
  });

  $("#slogan").textContent = C.slogan;
  $("#concept").textContent = "Inmobiliario, arquitectura, creatividad, tecnología y negocios: cada distrito alimenta al otro y todos pasan por Viral 404.";
  document.title = C.brand + " · Business City";

  buildDock();
  draw();
  updateProgress();
  setTimeout(() => $("#intro").classList.add("gone"), 1100);
})();
