// Sección "Antes y después" del Inicio: el mismo rin pasa por tres etapas al hacer scroll.
// Todos los textos de la sección viven aquí. Las tres fotos comparten encuadre y centro;
// si se cambian, deben seguir alineadas entre sí (mismo recorte, mismo tamaño).
import type { ImageMetadata } from "astro";
import { whatsappUrl } from "./site";

import rinGolpeado from "../assets/proceso/rin-1-golpeado.webp";
import rinRestaurado from "../assets/proceso/rin-2-restaurado.webp";
import rinPersonalizado from "../assets/proceso/rin-3-personalizado.webp";

export type RimStage = {
  title: string;
  text: string;
  chips: string[];
  image: ImageMetadata;
  alt: string;
};

export const procesoRines = {
  eyebrow: "Antes y después",
  title: "Un mismo rin, tres etapas",
  // Mensaje con el que se abre WhatsApp desde el botón final (usa el número del taller de site.ts)
  cta: {
    label: "Cotiza tu restauración",
    href: whatsappUrl("Hola, quiero cotizar la restauración de mis rines."),
  },
  stages: [
    {
      title: "Así llega",
      text: "Golpes, corrosión y pintura levantada. Aquí empieza el diagnóstico de cada rin.",
      chips: ["Diagnóstico", "Limpieza láser"],
      image: rinGolpeado,
      alt: "Rin con golpes y corrosión antes de la restauración",
    },
    {
      title: "Restauración",
      text: "Enderezado, soldadura TIG y diamantado en torno CNC devuelven la forma y el acabado.",
      chips: ["Soldadura TIG", "Torno CNC", "Diamantado"],
      image: rinRestaurado,
      alt: "El mismo rin restaurado, plateado con acabado diamantado y borde pulido",
    },
    {
      title: "Personalización",
      text: "Tu rin con el acabado que elijas, con borde diamantado a contraste.",
      chips: ["Color a tu medida", "Acabado brillante", "Borde diamantado"],
      image: rinPersonalizado,
      alt: "El mismo rin personalizado en negro brillante con borde diamantado a contraste",
    },
  ] satisfies RimStage[],
};
