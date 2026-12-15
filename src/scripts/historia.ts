// Página Nosotros. Historia: un progreso p (0 → 1) sigue el scroll y de él salen el odómetro del año,
// el barrido de las fotos, el relevo de textos y la línea de años. Equipo: paneles y fachada.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const inOut = gsap.parseEase("power2.inOut");
const roll = gsap.parseEase("power3.inOut");
const out = gsap.parseEase("power2.out");

/** Tramos de p en que se pasa de una etapa a la siguiente; entre ellos, reposo para leer. */
const TRANSITIONS: [number, number][] = [
  [0.14, 0.3],
  [0.42, 0.58],
  [0.7, 0.86],
];
const STAGE_AT = [0.02, 0.36, 0.64, 0.95];
/** Cada foto tiene más color que la anterior: del blanco y negro de 2003 al color de hoy. */
const GRAY = [1, 0.85, 0.45, 0];

export function initHistoria() {
  const root = document.querySelector<HTMLElement>("[data-historia]");
  if (!root) return;
  const track = root.querySelector<HTMLElement>(".hist-track")!;
  const stage = root.querySelector<HTMLElement>(".hist-stage")!;
  const layers = Array.from(root.querySelectorAll<HTMLElement>(".hist-layer"));
  const imgs = layers.map((l) => l.querySelector("img")!);
  const steps = Array.from(root.querySelectorAll<HTMLElement>(".hist-step"));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>(".hist-dot"));
  const nav = root.querySelector<HTMLElement>(".hist-nav")!;
  const header = document.querySelector<HTMLElement>("[data-header]");
  const n = steps.length;
  const headerH = () => header?.offsetHeight ?? 73;

  imgs.forEach((img, i) => (img.style.filter = `grayscale(${GRAY[i]})`));

  /* Odómetro: el ancho de cada columna sigue al carácter visible, para que "HOY" no quede espaciado */
  const cols = Array.from(root.querySelectorAll<HTMLElement>(".hist-col")).map((el) => {
    const chars = Array.from(el.querySelectorAll<HTMLElement>(".hist-ch"));
    return { el, strip: el.querySelector<HTMLElement>(".hist-strip")!, chars, same: chars.map((c, i) => i > 0 && c.textContent === chars[i - 1].textContent), w: [] as number[] };
  });
  const measure = () => {
    const fs = parseFloat(getComputedStyle(cols[0].el).fontSize);
    cols.forEach((c) => (c.w = c.chars.map((ch) => (ch.textContent ? ch.offsetWidth / fs : 0))));
  };

  let active = -1;
  const tr = (k: number, p: number) => clamp01((p - TRANSITIONS[k][0]) / (TRANSITIONS[k][1] - TRANSITIONS[k][0]));

  function render(p: number) {
    const ts = TRANSITIONS.map((_, k) => tr(k, p));

    /* Fotos: la nueva entra con el barrido circular sobre la anterior, acercándose un poco */
    layers.forEach((layer, i) => {
      const t = i === 0 ? 1 : ts[i - 1];
      const covered = i < n - 1 && ts[i] >= 1;
      layer.style.visibility = t > 0 && !covered ? "visible" : "hidden";
      const sweeping = t > 0 && t < 1;
      layer.classList.toggle("is-sweeping", sweeping);
      if (sweeping) layer.style.setProperty("--a", `${(-6 + 366 * inOut(t)).toFixed(2)}deg`);
      imgs[i].style.transform = `scale(${(1.14 - 0.14 * out(t)).toFixed(4)})`;
    });

    /* Año: las columnas ruedan de derecha a izquierda, como un cuentakilómetros */
    cols.forEach((c, ci) => {
      let pos = 0;
      let w = c.w[0];
      const lag = (cols.length - 1 - ci) * 0.12;
      ts.forEach((t, k) => {
        const e = roll(clamp01((t - lag) / (1 - 0.36)));
        // Un carácter repetido no rueda: la columna salta a la copia idéntica sin que se note
        pos += c.same[k + 1] ? (t > 0 ? 1 : 0) : e;
        w += (c.w[k + 1] - c.w[k]) * e;
      });
      c.strip.style.transform = `translate3d(0, ${-pos}em, 0)`;
      c.el.style.width = `${w}em`;
    });

    /* Textos: sale uno hacia arriba y entra el otro desde abajo, sin encimarse */
    steps.forEach((step, i) => {
      const tIn = i === 0 ? 1 : clamp01((ts[i - 1] - 0.55) / 0.45);
      const tOut = i < n - 1 ? clamp01(ts[i] / 0.45) : 0;
      const o = out(tIn) * (1 - inOut(tOut));
      step.style.opacity = o.toFixed(3);
      step.style.transform = `translateY(${(28 * (1 - out(tIn)) - 28 * inOut(tOut)).toFixed(1)}px)`;
    });

    nav.style.setProperty("--p", (ts.reduce((a, t) => a + inOut(t), 0) / (n - 1)).toFixed(4));

    const now = ts.filter((t) => t >= 0.5).length;
    if (now !== active) {
      active = now;
      steps.forEach((s, i) => (i === now ? s.removeAttribute("aria-hidden") : s.setAttribute("aria-hidden", "true")));
      layers.forEach((l, i) => (i === now ? l.removeAttribute("aria-hidden") : l.setAttribute("aria-hidden", "true")));
      dots.forEach((d, i) => {
        d.classList.toggle("is-on", i <= now);
        if (i === now) d.setAttribute("aria-current", "step");
        else d.removeAttribute("aria-current");
      });
    }
  }

  const state = { p: 0 };
  const redraw = () => {
    measure();
    render(state.p);
  };
  redraw();
  document.fonts?.ready.then(redraw);
  window.addEventListener("resize", redraw);

  gsap.to(state, {
    p: 1,
    ease: "none",
    onUpdate: () => render(state.p),
    scrollTrigger: {
      trigger: track,
      start: () => `top ${headerH()}px`,
      end: "bottom bottom",
      scrub: 0.5,
      invalidateOnRefresh: true,
    },
  });

  dots.forEach((dot, i) =>
    dot.addEventListener("click", () => {
      const top = track.getBoundingClientRect().top + window.scrollY - headerH();
      window.scrollTo({ top: top + (track.offsetHeight - stage.offsetHeight) * STAGE_AT[i], behavior: "smooth" });
    })
  );
}

/** La fachada empieza como una ventana y se abre a todo el ancho mientras se recorre. */
export function initFachada() {
  const win = document.querySelector<HTMLElement>(".fachada-window");
  if (!win) return;
  const scrollTrigger = { trigger: win, start: "top 95%", end: "top 25%", scrub: 0.4 };
  gsap.fromTo(win, { clipPath: "inset(12% 16% 0% 16%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger });
  gsap.fromTo(win.querySelector("img"), { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { ...scrollTrigger, end: "bottom 60%" } });
}

/**
 * Oficios del equipo. Escritorio: paneles que se abren con el mouse, un clic o el teclado (también con
 * movimiento reducido). Celular y tablet: cada foto crece sola con el scroll hasta verse completa.
 */
export function initOficios(canHover: boolean, reduce: boolean) {
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-oficios] .oficio"));
  if (!items.length) return;
  const mm = gsap.matchMedia();

  mm.add("(min-width: 900px)", () => {
    const ctl = new AbortController();
    const on = { signal: ctl.signal };
    const open = (item: HTMLElement) =>
      items.forEach((el) => {
        el.classList.toggle("is-active", el === item);
        el.setAttribute("aria-expanded", String(el === item));
      });
    items.forEach((item) => {
      item.tabIndex = 0;
      item.setAttribute("role", "button");
      item.addEventListener("click", () => open(item), on);
      item.addEventListener("focus", () => item.matches(":focus-visible") && open(item), on);
      if (canHover) item.addEventListener("pointerenter", () => open(item), on);
    });
    open(items[0]);
    return () => {
      ctl.abort();
      items.forEach((item) => ["tabindex", "role", "aria-expanded"].forEach((a) => item.removeAttribute(a)));
    };
  });

  if (reduce) return;
  mm.add("(max-width: 899px)", () => {
    items.forEach((item) => {
      item.classList.remove("is-active");
      gsap
        .timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: item,
            start: "top 92%",
            // Termina de abrirse cuando la foto llega al centro de la pantalla
            end: "center 58%",
            scrub: 0.4,
          },
          // El color y el texto llegan cuando la foto está casi abierta
          onUpdate() {
            item.classList.toggle("is-active", this.progress() > 0.72);
          },
        })
        .fromTo(item, { clipPath: "inset(34% 14% 34% 14%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, 0)
        .fromTo(item.querySelector("img"), { scale: 1.3 }, { scale: 1 }, 0);
    });
  });
}
