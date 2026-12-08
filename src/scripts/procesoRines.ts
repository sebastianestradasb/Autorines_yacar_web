// "Antes y después" del Inicio: un único progreso p (0 → 1) sigue el scroll de la sección alta
// y de él sale todo: giro y barrido del rin, relevo de textos, indicador, sombra y botón final.
// Solo se animan transform, opacity, filter y la variable --a de la máscara (nada que mueva el layout).
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const inOut = gsap.parseEase("power2.inOut");
const out = gsap.parseEase("power2.out");

/** Tramos de p en que el rin cambia de etapa: 1 → 2 y 2 → 3. Fuera de ellos, reposo. */
const TRANSITIONS: [number, number][] = [
  [0.25, 0.4],
  [0.6, 0.75],
];
/** Un quinto de vuelta: con 5 birlos (y 15 rayos) el rin queda idéntico a sí mismo. */
const TURN = 72;
/** Borde suavizado del barrido cónico; el barrido arranca antes de 0° para empezar oculto. */
const EDGE = 8;
/** Desfase del texto respecto al giro (≈ 100 ms de scroll). */
const TEXT_LAG = 0.02;
/** El texto saliente sale en el primer 40 % del tramo y el entrante entra desde el 35 %: relevo limpio, sin textos encimados. */
const TEXT_OUT = 0.4;
const TEXT_IN = 0.35;
/** El botón final aparece alrededor de p ≈ 0.88. */
const CTA_FROM = 0.84;
const CTA_SPAN = 0.08;
/** Punto de reposo de cada etapa, para los botones del indicador. */
const STAGE_AT = [0.12, 0.5, 0.92];

export function initProcesoRines() {
  const root = document.querySelector<HTMLElement>("[data-rines]");
  if (!root) return;
  const track = root.querySelector<HTMLElement>(".rines-track")!;
  const stage = root.querySelector<HTMLElement>(".rines-stage")!;
  const layers = Array.from(root.querySelectorAll<HTMLElement>(".rines-layer"));
  const imgs = layers.map((l) => l.querySelector("img")!);
  const steps = Array.from(root.querySelectorAll<HTMLElement>(".rines-step"));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>(".rines-dot"));
  const progress = root.querySelector<HTMLElement>(".rines-progress")!;
  const count = root.querySelector<HTMLElement>("[data-rines-count]");
  const shadow = root.querySelector<HTMLElement>(".rines-shadow");
  const cta = root.querySelector<HTMLAnchorElement>(".rines-cta");
  const header = document.querySelector<HTMLElement>("[data-header]");
  const waFloat = document.querySelector<HTMLElement>(".wa-float");
  const wide = window.matchMedia("(min-width: 900px)");
  const n = layers.length;
  let active = -1;
  let ctaOn = false;

  const headerH = () => header?.offsetHeight ?? 73;
  /** Avance (0 → 1) de la transición k para un p dado. */
  const tr = (k: number, p: number, lag = 0) => {
    const [a, b] = TRANSITIONS[k];
    return clamp01((p - a - lag) / (b - a));
  };

  function render(p: number) {
    /* ---- Rin ---- */
    for (let i = 0; i < n; i++) {
      const tIn = i > 0 ? tr(i - 1, p) : 1;
      const tOut = i < n - 1 ? tr(i, p) : 0;
      let rot = 0;
      let opacity = 1;
      let sweep: number | null = null;
      let turning = 0;

      if (tIn < 1) {
        // Entrante: gira de −72° a 0° y aparece con el barrido horario
        const e = inOut(tIn);
        opacity = tIn > 0 ? 1 : 0;
        rot = -TURN * (1 - e);
        sweep = -EDGE + (360 + EDGE) * e;
        turning = tIn;
      } else if (tOut > 0) {
        // Saliente: gira de 0° a +72° y se desvanece al final del tramo
        rot = TURN * inOut(tOut);
        opacity = 1 - clamp01((tOut - 0.7) / 0.3);
        turning = tOut;
      }

      const layer = layers[i];
      layer.style.opacity = String(opacity);
      layer.classList.toggle("is-sweeping", sweep !== null);
      if (sweep !== null) layer.style.setProperty("--a", `${sweep}deg`);
      const blur = wide.matches && turning > 0 && turning < 1 ? 2 * Math.sin(Math.PI * turning) : 0;
      imgs[i].style.transform = `rotate(${rot}deg)`;
      imgs[i].style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "";
    }

    /* ---- Textos: el saliente sube y se recorta; el entrante llega desde abajo, un poco después ---- */
    for (let i = 0; i < n; i++) {
      let tIn = 1;
      if (i > 0) {
        const [a, b] = TRANSITIONS[i - 1];
        tIn = clamp01((p - (a + (b - a) * TEXT_IN + TEXT_LAG)) / ((b - a) * (1 - TEXT_IN)));
      }
      let tOut = 0;
      if (i < n - 1) {
        const [a, b] = TRANSITIONS[i];
        tOut = clamp01((p - (a + TEXT_LAG)) / ((b - a) * TEXT_OUT));
      }
      const step = steps[i];
      if (tOut > 0) {
        const e = inOut(tOut);
        step.style.opacity = String(1 - e);
        step.style.transform = `translateY(${-28 * e}px)`;
        step.style.clipPath = `inset(0 0 ${(e * 100).toFixed(1)}% 0)`;
      } else {
        const e = out(tIn);
        step.style.opacity = String(e);
        step.style.transform = `translateY(${28 * (1 - e)}px)`;
        step.style.clipPath = "";
      }
    }

    /* ---- Etapa activa: lector de pantalla, contador e indicador ---- */
    const now = TRANSITIONS.reduce((acc, [a, b]) => (p >= a + (b - a) * 0.5 + TEXT_LAG ? acc + 1 : acc), 0);
    if (now !== active) {
      active = now;
      steps.forEach((s, i) => (i === now ? s.removeAttribute("aria-hidden") : s.setAttribute("aria-hidden", "true")));
      layers.forEach((l, i) => (i === now ? l.removeAttribute("aria-hidden") : l.setAttribute("aria-hidden", "true")));
      dots.forEach((d, i) => {
        d.classList.toggle("is-on", i <= now);
        if (i === now) d.setAttribute("aria-current", "step");
        else d.removeAttribute("aria-current");
      });
      if (count) count.textContent = String(now + 1).padStart(2, "0");
    }

    // La línea se llena durante cada giro y queda justo sobre el punto de la etapa en reposo
    const filled = TRANSITIONS.reduce((acc, _, k) => acc + inOut(tr(k, p)), 0) / TRANSITIONS.length;
    progress.style.setProperty("--p", filled.toFixed(4));
    if (shadow) shadow.style.opacity = String(0.45 + 0.15 * filled * TRANSITIONS.length);

    /* ---- Botón final ---- */
    if (cta) {
      const c = clamp01((p - CTA_FROM) / CTA_SPAN);
      const e = out(c);
      cta.style.opacity = String(e);
      cta.style.transform = `translateY(${16 * (1 - e)}px)`;
      const on = c > 0.5;
      if (on !== ctaOn) {
        ctaOn = on;
        // El botón flotante de WhatsApp se aparta mientras este botón está a la vista (en móvil lo tapaba)
        waFloat?.classList.toggle("is-yielding", on);
        if (on) {
          cta.removeAttribute("tabindex");
          cta.removeAttribute("aria-hidden");
        } else {
          cta.setAttribute("tabindex", "-1");
          cta.setAttribute("aria-hidden", "true");
        }
      }
    }
  }

  // Progreso con un leve suavizado (scrub) para que la rueda del mouse no dé saltos
  const state = { p: 0 };
  render(0);
  gsap.to(state, {
    p: 1,
    ease: "none",
    onUpdate: () => render(state.p),
    scrollTrigger: {
      trigger: track,
      start: () => `top ${headerH()}px`,
      end: "bottom bottom",
      scrub: 0.4,
      invalidateOnRefresh: true,
      onToggle: (self) => {
        root.classList.toggle("is-live", self.isActive);
        if (!self.isActive) waFloat?.classList.remove("is-yielding");
        else if (ctaOn) waFloat?.classList.add("is-yielding");
      },
    },
  });

  // Puntos del indicador: scroll suave hasta el reposo de cada etapa
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      const top = track.getBoundingClientRect().top + window.scrollY - headerH();
      const distance = track.offsetHeight - stage.offsetHeight;
      window.scrollTo({ top: top + distance * STAGE_AT[i], behavior: "smooth" });
    });
  });
}
