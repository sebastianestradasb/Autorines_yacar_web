// Movimiento de toda la página. Si el visitante pidió reducir el movimiento, no se anima nada
// y todo el contenido queda visible desde el inicio.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initProcesoRines } from "./procesoRines";

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
(window as unknown as { __motionReady: boolean }).__motionReady = true;

const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel)) as T[];

/** Parte un titular en palabras, cada una dentro de una "ventana" para que suba desde abajo. */
function splitWords(el: HTMLElement): HTMLElement[] {
  if (el.dataset.split) return $$(".w-i", el);
  el.dataset.split = "1";
  const text = (el.textContent || "").replace(/\s+/g, " ").trim();
  el.setAttribute("aria-label", text);
  el.textContent = "";
  const inners: HTMLElement[] = [];
  text.split(" ").forEach((word, i, arr) => {
    const outer = document.createElement("span");
    outer.className = "w";
    outer.setAttribute("aria-hidden", "true");
    const inner = document.createElement("span");
    inner.className = "w-i";
    inner.textContent = word;
    outer.append(inner);
    el.append(outer);
    if (i < arr.length - 1) el.append(" ");
    inners.push(inner);
  });
  return inners;
}

if (!reduce) {
  /* ---------- HERO: entrada orquestada ---------- */
  const hero = document.querySelector<HTMLElement>(".hero");
  if (hero) {
    const copy = hero.querySelector<HTMLElement>(".hero-copy")!;
    gsap.set(copy, { opacity: 1 });

    // El texto entra deslizándose desde fuera de la pantalla, de izquierda a derecha (sin fundido)
    const lines = $$(".eyebrow, .h1, .lead, .hero-actions", hero);
    gsap.from(lines, {
      x: (_, el: HTMLElement) => -(el.getBoundingClientRect().right + 40),
      duration: 1.1,
      stagger: 0.14,
      delay: 0.15,
      ease: "power3.out",
      clearProps: "transform",
    });

    /* Torno en movimiento: cada cuadro del video se dibuja según el scroll.
       Al entrar gira solo unos 2 s y se detiene; después avanza con el scroll,
       con el hero fijo hasta que termina. */
    const canvas = hero.querySelector<HTMLCanvasElement>(".hero-frames");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (canvas && !saveData) {
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const pattern = (mobile ? canvas.dataset.framesMobile : canvas.dataset.framesDesktop) || "";
      const count = Number(canvas.dataset.count || 0);
      const frames: HTMLImageElement[] = [];
      const ctx = canvas.getContext("2d")!;
      const track = hero.parentElement!;
      track.classList.add("is-pinned");
      let top = 0; // altura a la que queda fijo el hero
      let target = 0;
      let shown = -1;
      let current = 0;
      let progress = 0; // avance del scroll, de 0 a 1
      const INTRO = 20; // cuadros que se reproducen solos al entrar
      const INTRO_MS = 2000;
      let introStart = 0;

      const sizeCanvas = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(canvas.clientWidth * dpr);
        canvas.height = Math.round(canvas.clientHeight * dpr);
        ctx.imageSmoothingQuality = "high";
        shown = -1;
        const header = document.querySelector<HTMLElement>("header")?.offsetHeight || 0;
        // Si el hero es más alto que la pantalla, se fija cuando ya se ve completo
        top = Math.min(header, window.innerHeight - hero.offsetHeight);
        hero.style.top = `${top}px`;
      };
      // Dibuja el cuadro cubriendo el hero (como object-fit: cover), anclado a la derecha o arriba
      const draw = (i: number) => {
        const img = frames[i];
        if (!img || !img.complete || !img.naturalWidth) return false;
        const cw = canvas.width, ch = canvas.height;
        const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
        const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
        const x = mobile ? (cw - w) / 2 : cw - w;
        const y = mobile ? 0 : (ch - h) / 2;
        ctx.drawImage(img, x, y, w, h);
        return true;
      };
      const tick = (now: number) => {
        const t = introStart ? Math.min(1, (now - introStart) / INTRO_MS) : 0;
        const base = INTRO * (1 - (1 - t) * (1 - t)); // arranca ágil y frena al final
        target = base + progress * (count - 1 - base);
        current += (target - current) * 0.18;
        const i = Math.round(current);
        if (i !== shown && draw(i)) shown = i;
        requestAnimationFrame(tick);
      };

      const load = (i: number) =>
        new Promise<void>((res) => {
          const img = new Image();
          img.decoding = "async";
          img.onload = img.onerror = () => res();
          img.src = pattern.replace("{n}", String(i + 1).padStart(3, "0"));
          frames[i] = img;
        });

      sizeCanvas();
      window.addEventListener("resize", sizeCanvas);
      // Primero los cuadros de la entrada; el resto en segundo plano cuando la página ya cargó
      load(0).then(() => {
        if (draw(0)) {
          shown = 0;
          canvas.classList.add("is-ready"); // la foto inicial es este mismo cuadro: no hay salto
        }
        requestAnimationFrame(tick);
        Promise.all(Array.from({ length: INTRO }, (_, i) => load(i + 1))).then(() => {
          introStart = performance.now();
          const rest = () => {
            for (let i = INTRO + 1; i < count; i++) load(i);
          };
          document.readyState === "complete" ? rest() : window.addEventListener("load", rest, { once: true });
        });
      });

      const onScroll = () => {
        const distance = track.offsetHeight - hero.offsetHeight;
        const p = distance > 0 ? (top - track.getBoundingClientRect().top) / distance : 0;
        // El último 10 % del recorrido sostiene el cuadro final antes de soltar
        progress = Math.min(1, Math.max(0, p / 0.9));
        hero.classList.toggle("is-scrolled", progress > 0.85); // el aviso ya cumplió
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      onScroll();
    }
  }

  /* ---------- Titulares de sección: palabra por palabra ---------- */
  $$("main .h2:not(#hero-title):not(#proceso-title)").forEach((h) => {
    const words = splitWords(h);
    gsap.from(words, {
      yPercent: 115,
      duration: 0.9,
      ease: "power4.out",
      stagger: 0.05,
      scrollTrigger: { trigger: h, start: "top 86%", once: true },
    });
  });

  // Etiquetas sobre los títulos y párrafos de apertura
  $$("main .eyebrow:not(.hero .eyebrow):not(.proceso-eyebrow)").forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      x: -16,
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });
  $$("main .lead:not(.hero .lead), .contacto-lead, .historia-copy > p:not(.eyebrow):not(.values)").forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 24,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });

  /* ---------- Servicios: tarjetas que se apilan (scroll stacking cards) ---------- */
  const cards = $$(".svc-card");
  cards.forEach((card, i) => {
    // Entrada: sube inclinada hacia el visitante y desenfocada; se aplana y enfoca al llegar
    gsap.fromTo(
      card,
      { rotationX: -14, y: 60, filter: "blur(6px)", transformPerspective: 1200 },
      {
        rotationX: 0,
        y: 0,
        filter: "blur(0px)",
        ease: "none",
        scrollTrigger: { trigger: card, start: "top bottom", end: "top 30%", scrub: 0.4 },
      }
    );
    // Cuando llega la siguiente, esta se hunde hacia atrás y se oscurece (asoma arriba como un mazo)
    const next = cards[i + 1];
    if (!next) return;
    gsap.to(card, {
      scale: 0.92,
      "--dim": 0.5,
      ease: "none",
      scrollTrigger: { trigger: next, start: "top bottom", end: "top 25%", scrub: 0.4 },
    });
  });

  /* ---------- Bloques que aparecen en cascada ---------- */
  const groups = [
    ".reason",
    ".machines li",
    ".audiences li",
    ".faq-item",
    ".contact-data > div",
    ".values span",
    ".acabados-tags li",
    ".acabados-copy .btn",
    ".cta-copy .btn",
    ".svc-note",
    ".trabajos-cta",
    ".proceso-close",
    ".contacto-card",
    ".tl",
    ".footer-inner > *",
  ];
  groups.forEach((sel) => {
    const els = $$(sel);
    if (!els.length) return;
    gsap.set(els, { opacity: 0, y: 36 });
    const show = (batch: Element[]) =>
      gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.09, overwrite: true });
    // onLeave / onEnterBack cubren los saltos directos desde el menú (no queda nada oculto)
    ScrollTrigger.batch(els, { start: "top 90%", once: true, onEnter: show, onLeave: show, onEnterBack: show });
  });

  // Fotos de la galería: suben en cascada al entrar
  const tiles = $$("#trabajos .tile");
  gsap.set(tiles, { opacity: 0, y: 40, scale: 0.96 });
  const showTiles = (batch: Element[]) =>
    gsap.to(batch, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out", stagger: 0.07, overwrite: true });
  ScrollTrigger.batch(tiles, { start: "top 92%", once: true, onEnter: showTiles, onLeave: showTiles, onEnterBack: showTiles });

  /* ---------- Imágenes que se descubren con una cortina ---------- */
  $$(".maq-video, .maq-thumbs img, .historia-photos img, .trabajos-cmp .cmp-stage").forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: "inset(100% 0% 0% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.2,
        ease: "power4.inOut",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      }
    );
  });

  /* ---------- Imágenes grandes: zoom lento + paralaje mientras se recorren ---------- */
  [
    [".acabados", ".acabados-img"],
    [".cta-banner", ".cta-bg"],
  ].forEach(([sectionSel, imgSel]) => {
    const sec = document.querySelector(sectionSel);
    const img = sec?.querySelector(imgSel);
    if (!sec || !img) return;
    gsap.fromTo(
      img,
      { scale: 1.2, yPercent: -6 },
      { scale: 1, yPercent: 6, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: true } }
    );
  });

  // Paralaje suave en las fotos de la historia
  const second = document.querySelector(".historia-photos picture:nth-child(2)");
  if (second) {
    gsap.fromTo(
      second,
      { y: 40 },
      { y: -40, ease: "none", scrollTrigger: { trigger: ".historia-photos", start: "top bottom", end: "bottom top", scrub: true } }
    );
  }

  /* ---------- Cifras que cuentan ---------- */
  $$(".trust-cell").forEach((cell, i) => {
    gsap.from(cell, {
      opacity: 0,
      y: 24,
      duration: 0.7,
      delay: i * 0.08,
      ease: "power3.out",
      scrollTrigger: { trigger: ".trust", start: "top 92%", once: true },
    });
  });
  $$(".trust-value").forEach((el) => {
    const original = el.textContent || "";
    const match = original.match(/\d+/);
    if (!match) return;
    const target = Number(match[0]);
    const counter = { n: 0 };
    el.textContent = original.replace(match[0], "0");
    gsap.to(counter, {
      n: target,
      duration: target > 50 ? 1.8 : 1.2,
      ease: "power2.out",
      scrollTrigger: { trigger: ".trust", start: "top 92%", once: true },
      onUpdate: () => (el.textContent = original.replace(match[0], String(Math.round(counter.n)))),
    });
  });

  /* ---------- Línea de tiempo que se llena ---------- */
  const timeline = document.querySelector<HTMLElement>(".timeline");
  if (timeline) {
    const points = $$(".tl", timeline);
    ScrollTrigger.create({
      trigger: timeline,
      start: "top 70%",
      end: "bottom 55%",
      scrub: 0.3,
      onUpdate: (self) => {
        timeline.style.setProperty("--p", self.progress.toFixed(3));
        points.forEach((p, i) => p.classList.toggle("is-on", self.progress >= i / Math.max(points.length - 1, 1) - 0.02));
      },
    });
  }

  /* ---------- Cinta de marcas: acelera con la velocidad del scroll ---------- */
  const track = document.querySelector<HTMLElement>(".marquee-track");
  if (track) {
    const loop = gsap.to(track, { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
    let dir = 1;
    ScrollTrigger.create({
      trigger: ".marcas",
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        dir = self.direction;
        const boost = Math.min(Math.abs(self.getVelocity()) / 250, 6);
        gsap.to(loop, { timeScale: dir * (1 + boost), duration: 0.2, overwrite: true });
        gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, overwrite: false });
      },
    });
    track.addEventListener("pointerenter", () => gsap.to(loop, { timeScale: 0.2, duration: 0.6, overwrite: true }));
    track.addEventListener("pointerleave", () => gsap.to(loop, { timeScale: dir, duration: 0.6, overwrite: true }));
  }

  /* ---------- Preguntas: abren y cierran con suavidad (una a la vez) ---------- */
  const items = $$<HTMLDetailsElement>(".faq-item");
  const closeItem = (d: HTMLDetailsElement) => {
    const a = d.querySelector<HTMLElement>(".faq-answer")!;
    gsap.to(a, {
      height: 0,
      opacity: 0,
      duration: 0.35,
      ease: "power2.inOut",
      onComplete: () => {
        d.open = false;
        gsap.set(a, { clearProps: "height,opacity" });
      },
    });
  };
  items.forEach((d) => {
    const summary = d.querySelector("summary")!;
    const answer = d.querySelector<HTMLElement>(".faq-answer")!;
    summary.addEventListener("click", (e) => {
      e.preventDefault();
      if (d.open) return closeItem(d);
      items.filter((o) => o !== d && o.open).forEach(closeItem);
      d.open = true;
      gsap.fromTo(
        answer,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.45, ease: "power2.out", clearProps: "height,opacity" }
      );
    });
  });

  /* ---------- Botones principales "magnéticos" (solo con mouse) ---------- */
  if (canHover) {
    $$(".hero-actions .btn, .contacto-copy .btn, .trabajos-cta .btn").forEach((btn) => {
      const x = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3.out" });
      const y = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3.out" });
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        x((e.clientX - (r.left + r.width / 2)) * 0.22);
        y((e.clientY - (r.top + r.height / 2)) * 0.35);
      });
      btn.addEventListener("pointerleave", () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
      });
    });
  }

  /* ---------- Antes y después: el rin que se transforma con el scroll ---------- */
  initProcesoRines();

  // Recalcular posiciones cuando terminan de cargar fotos y fuentes
  window.addEventListener("load", () => ScrollTrigger.refresh());
}
