/* =========================================================
   VIRAL 404 · BUSINESS CITY — la ciudad isométrica (SVG)
   Dibuja edificios en perspectiva isométrica sin librerías.
   ========================================================= */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const C30 = 0.866, S30 = 0.5;

  /* Distritos: orden del recorrido, color y textos de la etiqueta */
  const DISTRICTS = [
    { id: "inmo", n: "01", name: "Inmobiliario", sub: "el protagonista", c: "#E040FB" },
    { id: "arq",  n: "02", name: "Arquitectura", sub: "diseño y espacio", c: "#9D8CFF" },
    { id: "crea", n: "03", name: "Creativo",     sub: "marca y contenido", c: "#FF4FA8" },
    { id: "tech", n: "04", name: "Tecnológico",  sub: "cripto, datos y sistemas", c: "#3DE3FF" },
    { id: "neg",  n: "05", name: "Negocios",     sub: "restaurantes y marcas", c: "#FFB86B" },
    { id: "proy", n: "06", name: "Portafolio",   sub: "todo el trabajo", c: "#7C6BFF" },
    { id: "oro",  n: "07", name: "Oro Paisa",    sub: "emprendimiento propio", c: "#F9B12B" },
    { id: "hub",  n: "◎",  name: "Viral 404",    sub: "el centro del ecosistema", c: "#F4F0FA" }
  ];

  /* Anillo del ecosistema: cada distrito alimenta al siguiente */
  const RING = ["inmo", "crea", "neg", "oro", "proy", "tech", "arq", "inmo"];

  /* Dos trazados: vertical (celular, cabe en una pantalla) y horizontal (computador) */
  const LAYOUTS = {
    portrait: { vb: [0, 0, 400, 672], U: 5, Ub: 6, compact: true, pos: {
      inmo: [200, 168], arq: [88, 300], crea: [312, 302], hub: [200, 425],
      tech: [88, 458], neg: [312, 460], proy: [104, 604], oro: [298, 604] } },
    landscape: { vb: [0, 0, 1400, 700], U: 8, Ub: 9.4, compact: false, pos: {
      inmo: [575, 270], arq: [860, 185], crea: [1150, 250], hub: [870, 405],
      tech: [1210, 470], neg: [1010, 600], proy: [720, 600], oro: [470, 500] } }
  };
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const pts = (arr) => arr.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");

  /* Constructor isométrico para un distrito centrado en (cx, cy) */
  function Iso(g, cx, cy, U, color) {
    const P = (gx, gy, z = 0) => [cx + (gx - gy) * U * C30, cy + (gx + gy) * U * S30 - z * U];
    const api = {
      P,
      pad(r, op = 0.14) {
        el("polygon", { class: "pad", points: pts([P(-r, -r), P(r, -r), P(r, r), P(-r, r)]),
          fill: color, "fill-opacity": op, stroke: color, "stroke-opacity": 0.55, "stroke-width": 1 }, g);
        for (let i = -r + 2; i < r; i += 2) {
          el("line", { x1: P(i, -r)[0], y1: P(i, -r)[1], x2: P(i, r)[0], y2: P(i, r)[1], stroke: color, "stroke-opacity": 0.09 }, g);
          el("line", { x1: P(-r, i)[0], y1: P(-r, i)[1], x2: P(r, i)[0], y2: P(r, i)[1], stroke: color, "stroke-opacity": 0.09 }, g);
        }
      },
      block(gx, gy, w, d, h, o = {}) {
        const z = o.z || 0, col = o.c || color, top = z + h;
        const sw = o.sw || 0.9;
        el("polygon", { points: pts([P(gx, gy + d, z), P(gx + w, gy + d, z), P(gx + w, gy + d, top), P(gx, gy + d, top)]),
          fill: o.fl || "#1C0E2C", stroke: col, "stroke-opacity": 0.6, "stroke-width": sw }, g);
        el("polygon", { points: pts([P(gx + w, gy, z), P(gx + w, gy + d, z), P(gx + w, gy + d, top), P(gx + w, gy, top)]),
          fill: o.fr || "#0F0619", stroke: col, "stroke-opacity": 0.6, "stroke-width": sw }, g);
        el("polygon", { points: pts([P(gx, gy, top), P(gx + w, gy, top), P(gx + w, gy + d, top), P(gx, gy + d, top)]),
          fill: o.ft || "#2C1640", stroke: col, "stroke-opacity": 0.85, "stroke-width": sw }, g);
        if (o.win !== false && h > 2) {
          for (let k = z + 1; k < top - 0.4; k += 1.1) {
            el("line", { x1: P(gx + 0.35, gy + d, k)[0], y1: P(gx + 0.35, gy + d, k)[1], x2: P(gx + w - 0.35, gy + d, k)[0], y2: P(gx + w - 0.35, gy + d, k)[1],
              stroke: col, "stroke-opacity": 0.22, "stroke-width": 0.8 }, g);
            if (Math.random() < 0.35) {
              const t = 0.2 + Math.random() * 0.6;
              const a = P(gx + w, gy + d * t, k), b = P(gx + w, gy + d * t + 0.35, k);
              el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: col, "stroke-width": 2.2,
                "stroke-opacity": 0.85, class: Math.random() < 0.3 ? "blink" : "" , style: "animation-delay:" + (Math.random() * 2).toFixed(2) + "s" }, g);
            }
          }
        }
        return api;
      },
      house(gx, gy, w, d, h, r, o = {}) {
        api.block(gx, gy, w, d, h, { ...o, win: false });
        const col = o.c || color;
        el("polygon", { points: pts([P(gx, gy, h), P(gx + w, gy, h), P(gx + w, gy + d / 2, h + r), P(gx, gy + d / 2, h + r)]),
          fill: "#341A4C", stroke: col, "stroke-opacity": 0.8, "stroke-width": 0.9 }, g);
        el("polygon", { points: pts([P(gx, gy + d, h), P(gx + w, gy + d, h), P(gx + w, gy + d / 2, h + r), P(gx, gy + d / 2, h + r)]),
          fill: "#22102F", stroke: col, "stroke-opacity": 0.8, "stroke-width": 0.9 }, g);
        el("polygon", { points: pts([P(gx + w, gy, h), P(gx + w, gy + d, h), P(gx + w, gy + d / 2, h + r)]),
          fill: "#12071C", stroke: col, "stroke-opacity": 0.8, "stroke-width": 0.9 }, g);
        const dA = P(gx + w * 0.4, gy + d, 0), dB = P(gx + w * 0.4, gy + d, 1.3);
        el("line", { x1: dA[0], y1: dA[1], x2: dB[0], y2: dB[1], stroke: col, "stroke-width": 3, "stroke-opacity": 0.9 }, g);
        return api;
      },
      lot(gx, gy, w, d) {
        el("polygon", { points: pts([P(gx, gy), P(gx + w, gy), P(gx + w, gy + d), P(gx, gy + d)]),
          fill: "none", stroke: color, "stroke-dasharray": "3 3", "stroke-opacity": 0.8 }, g);
        const s = P(gx + w / 2, gy + d / 2, 0), t = P(gx + w / 2, gy + d / 2, 2.2);
        el("line", { x1: s[0], y1: s[1], x2: t[0], y2: t[1], stroke: color, "stroke-width": 1.2 }, g);
        el("polygon", { points: pts([t, [t[0] + 9, t[1] + 3], [t[0], t[1] + 6]]), fill: color }, g);
        return api;
      }
    };
    return api;
  }

  /* ---------- edificios de cada distrito ---------- */
  const BUILD = {
    inmo(iso, g, c) {
      iso.pad(7.5, 0.12);
      iso.block(-6, -6, 3, 3, 13).block(-2.2, -6.5, 3, 3, 9).block(2, -6, 3.2, 3.2, 18);
      // grúa sobre la torre alta
      const b = iso.P(3.6, -4.4, 18), t = iso.P(3.6, -4.4, 22), arm = iso.P(3.6, -9, 22), hook = iso.P(3.6, -8, 19.5);
      el("line", { x1: b[0], y1: b[1], x2: t[0], y2: t[1], stroke: c, "stroke-width": 1.4 }, g);
      el("line", { x1: iso.P(3.6, 0, 22)[0], y1: iso.P(3.6, 0, 22)[1], x2: arm[0], y2: arm[1], stroke: c, "stroke-width": 1.4 }, g);
      el("line", { x1: iso.P(3.6, -8, 22)[0], y1: iso.P(3.6, -8, 22)[1], x2: hook[0], y2: hook[1], stroke: c, "stroke-width": 0.8, class: "float" }, g);
      iso.block(-6.5, -1.5, 3.4, 2.6, 6, { win: true }).house(-2.2, -1.2, 3, 2.6, 2.4, 1.8).lot(2, -1.5, 4.5, 3.5);
      iso.house(-6.3, 2.6, 2.8, 2.4, 2.2, 1.6).house(-2.5, 2.8, 2.8, 2.4, 2.2, 1.6).house(1.6, 3, 3.6, 2.8, 3, 1.4);
    },
    arq(iso, g, c) {
      iso.pad(6, 0.1);
      // plano en el piso
      for (let i = 0; i < 4; i++) {
        const a = iso.P(-5 + i, 1.5, 0), b = iso.P(-5 + i, 5, 0);
        el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: c, "stroke-opacity": 0.5 }, g);
      }
      el("polygon", { points: pts([iso.P(-5, 1.5), iso.P(-1.5, 1.5), iso.P(-1.5, 5), iso.P(-5, 5)]), fill: "none", stroke: c, "stroke-opacity": 0.9 }, g);
      // torre paramétrica: losas que giran
      for (let i = 0; i < 14; i++) {
        const ox = Math.sin(i / 2.2) * 0.9, oy = Math.cos(i / 2.2) * 0.9;
        iso.block(-1.8 + ox, -2.8 + oy, 3.4, 3.4, 0.55, { z: i * 1.05, win: false, ft: i === 13 ? "#4B3AA8" : "#241A52", sw: 0.7 });
      }
      // pabellón con columnas
      const top = 3.2;
      for (const [x, y] of [[2.5, 1.2], [5, 1.2], [2.5, 4.5], [5, 4.5]]) {
        const a = iso.P(x, y, 0), b = iso.P(x, y, top);
        el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: c, "stroke-width": 1.6 }, g);
      }
      iso.block(2, 0.7, 3.6, 4.4, 0.45, { z: top, win: false, ft: "#4B3AA8" });
    },
    crea(iso, g, c) {
      iso.pad(6, 0.1);
      iso.block(-5, -4.5, 6, 4.2, 4.5).block(2, -5, 3, 3, 8);
      // cámara sobre el estudio
      iso.block(-3.6, -3.6, 3.2, 2.2, 1.8, { z: 4.5, win: false, ft: "#3A1640" });
      const lens = iso.P(-2, -1.4, 5.4);
      el("ellipse", { cx: lens[0], cy: lens[1], rx: 6, ry: 6, fill: "#06060A", stroke: c, "stroke-width": 1.6 }, g);
      el("circle", { cx: lens[0], cy: lens[1], r: 2.4, fill: c, class: "blink" }, g);
      // marcos flotantes
      const f = el("g", { class: "float" }, g);
      const fa = iso.P(1, 2, 6);
      el("rect", { x: fa[0] - 10, y: fa[1] - 26, width: 22, height: 28, rx: 2, fill: "rgba(255,79,168,.14)", stroke: c, transform: `skewY(-18 ) translate(0,${(fa[0] * 0.325).toFixed(1)})` }, f);
      const fb = iso.P(-4.5, 3, 5);
      const f2 = el("g", { class: "float", style: "animation-delay:-2s" }, g);
      el("rect", { x: fb[0] - 9, y: fb[1] - 22, width: 18, height: 22, rx: 2, fill: "rgba(224,64,251,.16)", stroke: "#E040FB", transform: `skewY(18) translate(0,${(-fb[0] * 0.325).toFixed(1)})` }, f2);
      iso.block(-1, 1.5, 3, 3, 2.2, { win: false });
    },
    tech(iso, g, c) {
      iso.pad(6, 0.1);
      iso.block(-5, -5, 2.4, 2.4, 9).block(-2, -5.2, 2.4, 2.4, 12).block(1.2, -5, 2.4, 2.4, 7);
      const an = iso.P(-0.8, -4, 12), at = iso.P(-0.8, -4, 16);
      el("line", { x1: an[0], y1: an[1], x2: at[0], y2: at[1], stroke: c, "stroke-width": 1.3 }, g);
      el("circle", { cx: at[0], cy: at[1], r: 3, fill: c }, g);
      el("circle", { cx: at[0], cy: at[1], r: 10, fill: "none", stroke: c, class: "pulse" }, g);
      iso.block(-5, 0, 4.5, 3, 3).block(1.5, 0.5, 3.5, 3.5, 2.5);
      // panel de dashboard flotante
      const d = el("g", { class: "float", style: "animation-delay:-1s" }, g);
      const o = iso.P(3, 4.4, 6.5);
      el("rect", { x: o[0] - 30, y: o[1] - 26, width: 52, height: 34, rx: 3, fill: "rgba(61,227,255,.14)", stroke: c }, d);
      [10, 18, 13, 24, 20].forEach((h, i) => el("rect", { x: o[0] - 24 + i * 8, y: o[1] + 4 - h, width: 5, height: h, fill: i === 3 ? "#E040FB" : c, "fill-opacity": 0.85 }, d));
      el("polyline", { points: `${o[0] - 26},${o[1] - 12} ${o[0] - 14},${o[1] - 18} ${o[0] - 2},${o[1] - 14} ${o[0] + 16},${o[1] - 22}`, fill: "none", stroke: "#FF4FA8", "stroke-width": 1.3 }, d);
    },
    neg(iso, g, c) {
      iso.pad(6, 0.08);
      const shops = [[-5.2, -5, "#FF8A3D"], [-1, -5.4, "#3DE3FF"], [3, -5, "#FF4FA8"], [-5, 0, "#9D8CFF"], [-0.6, 0.4, "#FFB86B"]];
      shops.forEach(([x, y, col]) => {
        iso.block(x, y, 3, 3, 3.4, { c: col, win: false });
        // toldo
        el("polygon", { points: pts([iso.P(x, y + 3, 2.6), iso.P(x + 3, y + 3, 2.6), iso.P(x + 3, y + 3.9, 1.9), iso.P(x, y + 3.9, 1.9)]), fill: col, "fill-opacity": 0.75 }, g);
        const s = iso.P(x + 1.5, y + 1.5, 3.4), s2 = iso.P(x + 1.5, y + 1.5, 4.6);
        el("line", { x1: s[0], y1: s[1], x2: s2[0], y2: s2[1], stroke: col }, g);
        el("circle", { cx: s2[0], cy: s2[1] - 2, r: 2.6, fill: col, class: "blink", style: `animation-delay:${(Math.random() * 2).toFixed(2)}s` }, g);
      });
      iso.block(3.4, 0.5, 2.4, 2.4, 6, { c: "#FFB86B" });
    },
    proy(iso, g, c) {
      iso.pad(6, 0.1);
      const cols = ["#3DE3FF", "#FF4FA8", "#E040FB", "#9D8CFF", "#F9B12B"];
      for (let i = 0; i < 5; i++) {
        const x = -5 + i * 2.2;
        iso.block(x, -4.5, 1.6, 0.35, 4.6, { c: cols[i], win: false, fl: cols[i] + "33" });
      }
      for (let i = 0; i < 3; i++) iso.block(-4.6 + i * 3.2, 0.6, 2.2, 0.35, 3.4, { c: cols[(i + 2) % 5], win: false, fl: cols[(i + 2) % 5] + "2A" });
      iso.block(-1.2, 3.2, 2.6, 2.6, 1, { win: false });
      const s = iso.P(0.1, 4.5, 1), t = iso.P(0.1, 4.5, 4.2);
      el("line", { x1: s[0], y1: s[1], x2: t[0], y2: t[1], stroke: c }, g);
      el("polygon", { points: `${t[0]},${t[1] - 7} ${t[0] + 6},${t[1]} ${t[0]},${t[1] + 7} ${t[0] - 6},${t[1]}`, fill: c, class: "spin" }, g);
    },
    oro(iso, g, c) {
      iso.pad(6, 0.12);
      // edificio clásico (tradición)
      iso.block(-5, -4.5, 7, 4.2, 0.7, { win: false, c, ft: "#003017", fl: "#002410", fr: "#00170A" });
      for (let i = 0; i < 5; i++) {
        const a = iso.P(-4.4 + i * 1.5, -0.6, 0.7), b = iso.P(-4.4 + i * 1.5, -0.6, 5);
        el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: c, "stroke-width": 2.2 }, g);
      }
      iso.block(-5.2, -4.7, 7.4, 4.6, 0.8, { z: 5, win: false, c, ft: "#003017", fl: "#002410", fr: "#00170A" });
      const L = iso.P(-5.2, -0.1, 5.8), R = iso.P(2.2, -0.1, 5.8), T = iso.P(-1.5, -0.1, 8);
      el("polygon", { points: pts([L, R, T]), fill: "#003017", stroke: c, "stroke-width": 1 }, g);
      // lingotes
      iso.block(2.6, 1.2, 2.2, 1, 0.8, { win: false, c, ft: "#C99634", fl: "#8A6420", fr: "#5C4214" });
      iso.block(3, 2.4, 2.2, 1, 0.8, { win: false, c, ft: "#E8B84A", fl: "#8A6420", fr: "#5C4214" });
      iso.block(2.8, 1.8, 2.2, 1, 0.8, { z: 0.8, win: false, c, ft: "#FFE7A3", fl: "#A87A26", fr: "#6E5018" });
      // moneda que gira (tecnología + tradición)
      const m = iso.P(-1.5, 3, 7);
      const coin = el("g", { class: "float" }, g);
      el("ellipse", { cx: m[0], cy: m[1], rx: 11, ry: 11, fill: "url(#gold)", stroke: "#FFE7A3", class: "spin" }, coin);
      el("text", { x: m[0], y: m[1] + 4, "text-anchor": "middle", "font-size": 10, "font-family": "Space Mono, monospace", fill: "#003017", "font-weight": 700 }, coin).textContent = "OP";
    },
    hub(iso, g, c) {
      iso.pad(5, 0.08);
      iso.block(-2, -2, 4, 4, 2.2, { win: false, ft: "#2C1640" });
      iso.block(-1.2, -1.2, 2.4, 2.4, 13, { c: "#F4F3FA" });
      const top = iso.P(0, 0, 13), sky = iso.P(0, 0, 17);
      el("line", { x1: top[0], y1: top[1], x2: sky[0], y2: sky[1], stroke: "#E040FB", "stroke-width": 1.4 }, g);
      el("circle", { cx: sky[0], cy: sky[1], r: 3.4, fill: "#E040FB" }, g);
      el("circle", { cx: sky[0], cy: sky[1], r: 14, fill: "none", stroke: "#E040FB", class: "pulse" }, g);
      for (let i = 0; i < 3; i++) {
        const r = iso.P(0, 0, 4 + i * 3.4);
        el("ellipse", { cx: r[0], cy: r[1], rx: 22 + i * 3, ry: 8 + i, fill: "none", stroke: ["#3DE3FF", "#9D8CFF", "#FF4FA8"][i], "stroke-opacity": 0.7, "stroke-dasharray": "2 4" }, g);
      }
    }
  };

  /* ---------- dibujo completo ---------- */
  function render(svg, onPick, visited) {
    svg.innerHTML = "";
    const box = svg.parentElement;
    const wide = box.clientWidth >= 760 && box.clientWidth / Math.max(box.clientHeight, 1) > 1.15;
    const L = wide ? LAYOUTS.landscape : LAYOUTS.portrait;
    svg.setAttribute("viewBox", L.vb.join(" "));
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    svg.dataset.layout = wide ? "landscape" : "portrait";

    const defs = el("defs", {}, svg);
    const gr = el("linearGradient", { id: "gold", x1: 0, y1: 0, x2: 1, y2: 1 }, defs);
    [["0", "#FEEED0"], [".45", "#F9B12B"], ["1", "#B87512"]].forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, gr));
    const glow = el("filter", { id: "glow", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
    el("feGaussianBlur", { stdDeviation: 4, result: "b" }, glow);
    const m = el("feMerge", {}, glow); el("feMergeNode", { in: "b" }, m); el("feMergeNode", { in: "SourceGraphic" }, m);

    // piso: cuadrícula en perspectiva, como en la identidad de Viral 404
    const floor = el("g", { class: "floor" }, svg);
    const [vx, vy, vw, vh] = L.vb;
    for (let k = -vh; k < vw + vh; k += L.compact ? 34 : 54) {
      el("line", { x1: vx + k, y1: vy, x2: vx + k - vh * 1.73, y2: vy + vh, stroke: "#B36BFF", "stroke-opacity": 0.07 }, floor);
      el("line", { x1: vx + k - vh * 1.73, y1: vy, x2: vx + k, y2: vy + vh, stroke: "#B36BFF", "stroke-opacity": 0.07 }, floor);
    }

    const roads = el("g", { id: "roads" }, svg);
    const hub = L.pos.hub;
    const col = (id) => DISTRICTS.find((d) => d.id === id).c;

    // anillo del ecosistema: distritos vecinos conectados entre sí
    for (let i = 0; i < RING.length - 1; i++) {
      const a = L.pos[RING[i]], b = L.pos[RING[i + 1]];
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const bend = (mx - hub[0]) * 0.18, bendY = (my - hub[1]) * 0.18;
      const path = `M${a[0]},${a[1]} Q${mx + bend},${my + bendY} ${b[0]},${b[1]}`;
      el("path", { d: path, id: `ring-${i}`, fill: "none", stroke: col(RING[i]), "stroke-opacity": 0.28, "stroke-width": 1, "stroke-dasharray": "2 6", class: "flow", style: "animation-duration:3s" }, roads);
      const p = el("circle", { r: L.compact ? 1.6 : 2.2, fill: col(RING[i + 1]) }, roads);
      const am = el("animateMotion", { dur: (7 + i) + "s", repeatCount: "indefinite", begin: -i + "s" }, p);
      el("mpath", { href: `#ring-${i}` }, am);
    }

    // avenidas: cada distrito conectado con el centro (Viral 404)
    DISTRICTS.filter((d) => d.id !== "hub").forEach((d, i) => {
      const [x, y] = L.pos[d.id];
      const mx = (x + hub[0]) / 2, my = Math.min(y, hub[1]) + Math.abs(y - hub[1]) * 0.5;
      const path = `M${x},${y} Q${mx + (x < hub[0] ? -30 : 30) * (L.compact ? 0.5 : 1)},${my} ${hub[0]},${hub[1]}`;
      el("path", { d: path, fill: "none", stroke: "#22102F", "stroke-width": L.compact ? 7 : 10, "stroke-linecap": "round" }, roads);
      el("path", { d: path, id: "rd-" + d.id, fill: "none", stroke: d.c, "stroke-opacity": 0.55, "stroke-width": 1.3, class: "flow", style: `animation-duration:${1.2 + i * 0.15}s` }, roads);
      // personitas que caminan entre distritos
      const s = L.compact ? 0.75 : 1;
      for (let k = 0; k < 2; k++) {
        const p = el("g", {}, roads);
        const inner = el("g", { transform: `scale(${s})` }, p);
        el("circle", { r: 1.9, cy: -3.4, fill: "#F4F0FA" }, inner);
        el("rect", { x: -1.5, y: -1.6, width: 3, height: 4.2, rx: 1.4, fill: k ? d.c : "#F4F0FA" }, inner);
        const am = el("animateMotion", { dur: (9 + i + k * 4) + "s", repeatCount: "indefinite", begin: (-k * 4 - i) + "s", keyPoints: k ? "1;0" : "0;1", keyTimes: "0;1", calcMode: "linear" }, p);
        el("mpath", { href: "#rd-" + d.id }, am);
      }
    });

    // distritos en orden de profundidad (de atrás hacia adelante)
    const order = [...DISTRICTS].sort((a, b) => L.pos[a.id][1] - L.pos[b.id][1]);
    const layer = el("g", {}, svg);
    const tags = el("g", {}, svg);
    order.forEach((d) => {
      const [cx, cy] = L.pos[d.id];
      const U = d.id === "inmo" ? L.Ub : L.U;
      const g = el("g", { class: "district" + (visited.has(d.id) ? " visited" : ""), tabindex: 0, role: "button",
        "aria-label": "Entrar al distrito " + d.name, "data-id": d.id, style: "--c:" + d.c }, layer);
      const bld = el("g", { class: "bld" }, g);
      BUILD[d.id](Iso(bld, cx, cy, U, d.c), bld, d.c);
      // zona táctil generosa
      el("ellipse", { cx, cy: cy - 6 * U, rx: 11 * U, ry: 11 * U, fill: "transparent" }, g);

      // etiqueta debajo del distrito
      const r = (d.id === "inmo" ? 7.5 : d.id === "hub" ? 5 : 6) * U;
      const tg = el("g", { class: "tag" + (L.compact ? " compact" : "") }, tags);
      if (L.compact) {
        const ty = cy + r + 10;
        const label = (d.id === "hub" ? "" : d.n + " ") + d.name;
        const w = label.length * 6.6 + 30;
        el("rect", { x: cx - w / 2, y: ty - 10, width: w, height: 21, rx: 10.5, fill: "rgba(14,4,22,.88)", stroke: "#3A2050" }, tg);
        el("circle", { cx: cx - w / 2 + 12, cy: ty + 0.5, r: 3.2, fill: d.c }, tg);
        if (!visited.has(d.id)) el("circle", { cx: cx - w / 2 + 12, cy: ty + 0.5, r: 7, fill: "none", stroke: d.c, class: "pulse" }, tg);
        const t1 = el("text", { x: cx - w / 2 + 21, y: ty + 4 }, tg); t1.textContent = label;
      } else {
        const ty = cy + r + 16;
        const w = Math.max(d.name.length, d.sub.length) * 7.4 + 44;
        el("rect", { x: cx - w / 2, y: ty - 13, width: w, height: 34, rx: 17, fill: "rgba(14,4,22,.85)", stroke: "#3A2050" }, tg);
        el("circle", { cx: cx - w / 2 + 17, cy: ty + 4, r: 4, fill: d.c }, tg);
        if (!visited.has(d.id)) el("circle", { cx: cx - w / 2 + 17, cy: ty + 4, r: 9, fill: "none", stroke: d.c, class: "pulse" }, tg);
        const t1 = el("text", { x: cx - w / 2 + 30, y: ty + 2 }, tg); t1.textContent = d.n + " · " + d.name;
        const t2 = el("text", { x: cx - w / 2 + 30, y: ty + 14, class: "sub" }, tg); t2.textContent = d.sub;
      }
      tg.style.cursor = "pointer";

      const go = () => onPick(d.id);
      g.addEventListener("click", go);
      tg.addEventListener("click", go);
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
      g.addEventListener("pointerenter", () => tg.setAttribute("filter", "url(#glow)"));
      g.addEventListener("pointerleave", () => tg.removeAttribute("filter"));
    });
    return wide;
  }

  window.City = { DISTRICTS, render };
})();