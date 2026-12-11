/* =========================================================
   VIRAL 404 · BUSINESS CITY — CONFIGURACIÓN EDITABLE
   Todo lo que cambia (nombre, enlaces, contacto, Oro Paisa)
   vive aquí. No hace falta tocar el resto del código.
   Un campo vacío ("") oculta su botón.
   ========================================================= */
window.V404 = {
  brand: "VIRAL 404",
  slogan: "¡Rompe las reglas, marca el futuro!",
  tagline: "ESTRATEGIA · CREATIVIDAD · TECNOLOGÍA",
  claim: "Si no te ven, no existes. Conectamos estrategia, creatividad y tecnología para que los negocios crezcan.",

  person: {
    name: "Ana Tovar",
    role: "Directora creativa · Estrategia, diseño y arquitectura",
    city: "Medellín, Colombia"
  },

  links: {
    portfolio: "https://www.behance.net/gallery/223611613/Graphic-Designer-Portfolio-2025",
    linktree:  "https://linktr.ee/anatovartq",
    linkedin:  "https://www.linkedin.com/in/ana-tovar-b9785a345/",
    instagramAgency: "https://www.instagram.com/viral404agency",
    instagramStudio: "https://www.instagram.com/tovartstudio_",
    instagramArq:    "https://www.instagram.com/tovarq_/",
    instagramArt:    "https://www.instagram.com/tovarte_/",
    website:   "http://viral404agency.com",
    tiktok:    "https://www.tiktok.com/@viral404agency",
    whatsapp:  "https://wa.me/573229581634",     // WhatsApp de Ana (+57 322 958 1634)
    email:     "anatovardm@gmail.com",
    phone:     "+573229581634"
  },

  /* Vórtice — sitio y proyectos (enlaces de promotoravortice.com) */
  vortice: {
    url: "https://promotoravortice.com/",
    projects: [
      ["Shalom Villas Campestres", "Pereira, Risaralda", "https://promotoravortice.com/shalom-villas-campestres-pereira-risaralda/"],
      ["Bermellón Village Apartasuites", "Armenia, Quindío", "https://promotoravortice.com/bermellon-village-apartasuites-armenia/"],
      ["Santa Elena Luxury Homes", "Circasia, Quindío", "https://promotoravortice.com/santa-elena-luxury-homes-circasia/"],
      ["Apartasuites Senderos de Bremen", "Circasia, Quindío", "https://promotoravortice.com/apartasuites-senderos-de-bremen/"],
      ["Conjunto Senderos de Bremen", "Circasia, Quindío", "https://promotoravortice.com/conjunto_senderos_de_bremen/"],
      ["Terracota Unidad Residencial", "Girardota, Antioquia", "https://promotoravortice.com/terracota-unidad-residencial/"],
      ["Reserva Sauce", "Marinilla, Antioquia", "https://promotoravortice.com/reserva-sauce-marinilla/"],
      ["Lagos de Malabar", "Cerritos, Pereira", "https://promotoravortice.com/lagos-de-malabar-cerritos-pereira/"]
    ]
  },

  /* ORO PAISA PARA PAISAS — emprendimiento propio, marca independiente.
     Completa la rifa cuando esté confirmada. Vacío = no se muestra. */
  oroPaisa: {
    url: "https://www.instagram.com/oropaisaparapaisas/",
    slogan: "DE MI MONTAÑA PA' MI PAÍS.",
    /* Rifa (flyer del 11 de diciembre de 2026) */
    raffle: {
      partner: "Omega Gold",
      title: "¡Gran Rifa!",
      line: "Arranca el 2027 con oro en la muñeca",
      price: "$20.000",
      prize: "Manilla de oro 18K nacional",
      prizeRule: "Últimas 2 cifras del premio mayor de la Lotería de Medellín",
      second: "Manilla de plata ley 925",
      secondRule: "Las mismas 2 cifras invertidas (ej.: sale 92 y tienes el 29)",
      date: "2 de enero de 2027",
      whatsapp: "573012750922",
      instagram: "https://www.instagram.com/orotriplep/",
      instagramHandle: "@orotriplep",
      // números ya apartados según el flyer; actualizar a medida que se vendan
      taken: ["05","06","11","17","18","19","25","29","30","32","38","43","44","48","53","55","57","63","67","71","74","77","78","83","84","89","92","94"]
    }
  }
};
