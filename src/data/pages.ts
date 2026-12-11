// Contenido del sitio de 8 páginas (fuente: "Autorines Yacar - Copy Sitio Plan Profesional.md").
// Los precios no se muestran: el cliente aún no aprueba publicarlos (pendiente 1 del copy).
import type { ImageMetadata } from "astro";
import type { GalleryCategory } from "./content";

import heroRestauracion from "../assets/fotos/hero-restauracion-real.jpg";
import heroCalipers from "../assets/ia/hero-calipers-proceso.jpg";
import heroReparacion from "../assets/ia/hero-reparacion.jpg";
import heroAlineacion from "../assets/ia/hero-alineacion.jpg";
import cardRestauracion from "../assets/fotos/servicio-restauracion.jpg";
import cardCalipers from "../assets/fotos/servicio-calipers.jpg";
import cardReparacion from "../assets/fotos/servicio-reparacion.jpg";
import cardAlineacion from "../assets/fotos/servicio-alineacion.jpg";

export type Step = { title: string; text: string };
export type Faq = { q: string; a: string };
export type Fact = { label: string; value: string };
export type Feature = { title: string; text: string };

export type ServicePage = {
  slug: string;
  name: string; // nombre corto para menús y tarjetas
  seo: { title: string; description: string };
  wa: string; // mensaje precargado de WhatsApp
  hero: {
    label: string;
    h1: string;
    text: string;
    primary: string;
    secondary?: { label: string; href: string };
    image: ImageMetadata;
    imageAlt: string;
    shade?: boolean;
    mobilePos?: string;
  };
  card: { text: string; cta: string; image: ImageMetadata; imageAlt: string; tone: "featured" | "light" | "dark" };
  facts: Fact[];
  whatIs: { title: string; paragraphs: string[] };
  when: { title: string; items: string[] };
  steps: { eyebrow: string; lines: [string, string]; items: Step[]; close?: string };
  extras?: { eyebrow: string; title: string; text: string; cta?: string; ctaMessage?: string }[];
  equipment?: { title: string; items: string[]; materials?: string[] };
  tech?: Feature[];
  experience: Feature[];
  gallery?: { title: string; categories: GalleryCategory[] };
  faqs: Faq[];
  closing: { title: string; text: string; cta: string };
};

export const servicePages: ServicePage[] = [
  {
    slug: "restauracion-de-rines",
    name: "Restauración y personalización",
    seo: {
      title: "Restauración de Rines en Bogotá | Autorines Yacar",
      description:
        'Restauramos y personalizamos rines de aluminio de 13" a 22" en Bogotá. Rectificación, soldadura TIG, diamantado CNC y pintura. Garantía de 1 año.',
    },
    wa: "Hola, quiero cotizar la restauración de mis rines.",
    hero: {
      label: "Servicio principal",
      h1: "Restauración y personalización de rines",
      text: "Diagnosticamos su rin y lo llevamos por cada etapa de reparación, preparación y acabado hasta recuperar su estética y su funcionalidad. O lo dejamos como usted lo imagina.",
      primary: "Cotizar restauración",
      secondary: { label: "Ver antes y después", href: "#trabajos" },
      image: heroRestauracion,
      imageAlt: "Rines Mercedes-Benz AMG pintados en negro brillante con contorno verde, en el taller",
      shade: true,
    },
    card: {
      text: "Recuperamos la estética y la función de su rin, o lo dejamos a su gusto: colores, bitono y diamantado.",
      cta: "Ver restauración",
      image: cardRestauracion,
      imageAlt: "Rin Audi restaurado en bitono negro y diamantado, con caliper amarillo",
      tone: "featured",
    },
    facts: [
      { label: "Entrega", value: "2 días" },
      { label: "Garantía", value: "1 año por desprendimiento" },
      { label: "Para", value: 'Aluminio de 13" a 22" · carros y camionetas' },
    ],
    whatIs: {
      title: "Qué es la restauración",
      paragraphs: [
        "La restauración es el proceso completo con el que un rin vuelve a verse y funcionar como nuevo. No es solo pintura. Primero revisamos el estado del rin, lo reparamos y lo rectificamos, y solo después lo preparamos, lo pintamos y lo protegemos.",
        "Sirve para rines con golpes, pestañas dobladas, rayones, deformaciones y daños en el acabado. También para quien quiere cambiar el aspecto de sus rines con un color nuevo, un acabado bitono o un diseño propio.",
      ],
    },
    when: {
      title: "¿Cuándo necesita restaurar sus rines?",
      items: [
        "El rin tiene golpes o rayones de andenes, huecos o roces.",
        "La pestaña está doblada o el rin está deformado.",
        "La pintura está gastada, descascarada o sin brillo.",
        "Quiere cambiar el color o darle un acabado personalizado.",
        "Quiere conservar sus rines originales en lugar de comprar un juego nuevo.",
      ],
    },
    steps: {
      eyebrow: "Cómo lo hacemos",
      lines: ["Así recuperamos", "su rin, paso a paso"],
      items: [
        { title: "Desmontaje", text: "Retiramos la llanta y los accesorios del rin." },
        { title: "Reparación y rectificación hidráulica", text: "Evaluamos el tipo de deformación y, con presión hidráulica controlada, recuperamos poco a poco las medidas originales." },
        { title: "Limpieza y preparación", text: "Limpiamos y alistamos la superficie con preparación abrasiva para que la pintura agarre bien." },
        { title: "Fondo", text: "Aplicamos el fondo que sirve de base para la pintura." },
        { title: "Pintura", text: "Aplicamos pintura líquida de poliuretano en cabinas selladas, para lograr un acabado uniforme." },
        { title: "Diamantado CNC (cuando aplica)", text: "Con el torno CNC devolvemos el acabado brillante de fábrica, conocido como diamantado o bitono." },
        { title: "Barniz", text: "Aplicamos barniz de alto sólido para proteger el acabado." },
        { title: "Curado en horno", text: "El rin se seca y se cura en horno con lámparas infrarrojas." },
        { title: "Montaje y balanceo", text: "Montamos la llanta y balanceamos el conjunto. Su rin vuelve listo para rodar." },
      ],
      close: "Usted recibe un rin reparado por dentro y por fuera, no solo pintado.",
    },
    extras: [
      {
        eyebrow: "Acabados",
        title: "Diamantado, bitono y diseños a la medida",
        text: "Con nuestros dos tornos CNC logramos el acabado de fábrica que se ve en rines originales: la cara del rin brillante, con las líneas del torno a la vista. También personalizamos colores y diseños. Pregúntenos por el acabado que tiene en mente.",
        cta: "Ver trabajos personalizados",
      },
      {
        eyebrow: "Color",
        title: "El color queda como debe",
        text: "Nuestro colorista tiene más de 20 años de experiencia preparando y ajustando colores. Trabaja para lograr la mayor fidelidad posible al tono original.",
      },
    ],
    equipment: {
      title: "Equipos y materiales",
      items: [
        "Rectificadora hidráulica",
        "Torno manual",
        "2 tornos CNC",
        "Soldadura TIG de alta frecuencia",
        "Limpieza abrasiva",
        "Cabinas selladas",
        "Hornos y lámparas infrarrojas",
      ],
      materials: ["Fondo", "Pintura de poliuretano", "Barniz de alto sólido"],
    },
    experience: [
      { title: "Rines de préstamo", text: "Le prestamos rines con llanta mientras trabajamos en los suyos." },
      { title: "Servicio a domicilio", text: "Recogemos y entregamos sus rines en Bogotá y alrededores." },
      { title: "Tiempo", text: "2 días para una restauración." },
      { title: "Garantía", text: "1 año por desprendimiento." },
    ],
    gallery: { title: "Rines restaurados en nuestro taller", categories: ["restauracion", "diamantado"] },
    faqs: [
      { q: "¿Qué rines pueden restaurar?", a: 'Rines de aluminio de 13" a 22", de carros y camionetas. No trabajamos rines de moto.' },
      { q: "¿Cómo es la rectificación?", a: "Primero evaluamos el estado y el tipo de deformación del rin. Luego, con una rectificadora hidráulica y presión controlada, recuperamos poco a poco sus medidas originales." },
      { q: "¿Cómo pintan los rines?", a: "Preparamos la superficie, aplicamos fondo y pintura líquida de poliuretano. Todo se hace en cabinas selladas para lograr un acabado uniforme." },
      { q: "¿Cómo se seca la pintura?", a: "Los rines pasan por un proceso de secado y curado con hornos y lámparas infrarrojas." },
      { q: "¿El color queda igual al original?", a: "Nuestro colorista trabaja para lograr la mayor fidelidad posible al tono original." },
      { q: "¿Qué cubre la garantía?", a: "Un año por desprendimiento de la pintura." },
      { q: "¿Cuánto cuesta?", a: "El valor depende del estado del rin y del acabado. Envíenos una foto por WhatsApp y le cotizamos." },
    ],
    closing: { title: "¿Listo para recuperar sus rines?", text: "Envíenos una foto por WhatsApp y le decimos qué se puede hacer.", cta: "Cotizar restauración" },
  },
  {
    slug: "pintura-de-calipers",
    name: "Pintura de calipers",
    seo: {
      title: "Pintura de Calipers en Bogotá | Autorines Yacar",
      description:
        "Pintura y personalización de calipers de freno en Bogotá. Colores llamativos o sobrios, con garantía de 1 año. Cotice por WhatsApp.",
    },
    wa: "Hola, quiero cotizar la pintura de calipers de mi vehículo.",
    hero: {
      label: "Personalización",
      h1: "Pintura y personalización de calipers",
      text: "Dele a su vehículo un toque más deportivo. Pintamos sus calipers en el color que quiera para que los frenos se vean, o para que se vean limpios y discretos.",
      primary: "Cotizar calipers",
      secondary: { label: "Ver trabajos", href: "#trabajos" },
      image: heroCalipers,
      imageAlt: "Técnico pintando de rojo un caliper con pistola, con el disco enmascarado y el rin desmontado",
      shade: true,
      mobilePos: "38% center",
    },
    card: {
      text: "Un toque deportivo para sus frenos, con colores llamativos o sobrios.",
      cta: "Ver calipers",
      image: cardCalipers,
      imageAlt: "Rin Mercedes-Benz AMG con caliper pintado en verde",
      tone: "light",
    },
    facts: [
      { label: "Entrega", value: "2 días" },
      { label: "Garantía", value: "1 año por desprendimiento" },
      { label: "Para", value: "Carros y camionetas" },
    ],
    whatIs: {
      title: "Qué son los calipers",
      paragraphs: [
        "Los calipers, también llamados mordazas, son las piezas que sujetan las pastillas del freno. Se ven a través del rin. Pintarlos cambia por completo el aspecto de las ruedas: un color llamativo hace que el freno resalte, y un color sobrio lo deja ordenado y limpio.",
        "No hay que desmontarlos. Pintamos los calipers directamente en el vehículo, protegiendo todo lo que está alrededor.",
      ],
    },
    when: {
      title: "¿Para quién es?",
      items: [
        "Para quien quiere darle un aire deportivo a su vehículo.",
        "Para quien acaba de restaurar o cambiar sus rines y quiere que todo combine.",
        "Para quien tiene los calipers oxidados, rayados o con la pintura gastada.",
      ],
    },
    steps: {
      eyebrow: "Cómo lo hacemos",
      lines: ["Así pintamos", "sus calipers"],
      items: [
        { title: "Alistamiento y limpieza", text: "Limpiamos y preparamos la superficie del caliper, sin desmontarlo del vehículo." },
        { title: "Protección de las partes externas", text: "Cubrimos lo que no se debe pintar." },
        { title: "Base", text: "Aplicamos la base que sirve de fondo al color." },
        { title: "Color", text: "Aplicamos el color que usted escogió." },
        { title: "Personalización de emblemas", text: "Si lo desea, personalizamos los emblemas." },
        { title: "Barniz", text: "Aplicamos barniz de alto sólido para proteger el acabado." },
        { title: "Curado", text: "Dejamos secar y curar la pintura." },
      ],
    },
    extras: [
      {
        eyebrow: "Color",
        title: "El color que usted imagine",
        text: "Hacemos cualquier color que usted necesite, llamativo o sobrio. Uno de nuestros coloristas profesionales, expertos en el tema, prepara y ajusta el color.",
        cta: "Cotizar mi color",
        ctaMessage: "Hola, quiero pintar los calipers de mi vehículo. El color que tengo en mente es: ",
      },
    ],
    equipment: { title: "Materiales", items: ["Fondo", "Pintura de poliuretano", "Barniz de alto sólido"] },
    experience: [
      { title: "En su vehículo", text: "Pintamos los calipers directamente en el vehículo, sin desmontarlos." },
      { title: "Tiempo", text: "2 días." },
      { title: "Garantía", text: "1 año por desprendimiento." },
      { title: "Combínelo con sus rines", text: "Si restaura sus rines con nosotros, podemos coordinar los dos servicios en la misma visita." },
    ],
    gallery: { title: "Calipers que hemos pintado", categories: ["calipers"] },
    faqs: [
      { q: "¿Tienen que desmontar los calipers?", a: "No. Los pintamos directamente en el vehículo." },
      { q: "¿Qué colores puedo escoger?", a: "Cualquier color que necesite. Uno de nuestros coloristas profesionales lo prepara. Cuéntenos cuál tiene en mente." },
      { q: "¿Pueden personalizar los emblemas?", a: "Sí. Es parte del proceso." },
      { q: "¿Cuánto se demora?", a: "Alrededor de 2 días." },
      { q: "¿Tiene garantía?", a: "Sí, 1 año por desprendimiento." },
      { q: "¿Cuánto cuesta?", a: "Depende del vehículo y del color. Escríbanos por WhatsApp y le cotizamos." },
      { q: "¿Sirve para carros y camionetas?", a: "Sí. No trabajamos motos." },
    ],
    closing: { title: "¿Qué color quiere para sus calipers?", text: "Cuéntenos el color y el modelo de su vehículo por WhatsApp y le cotizamos.", cta: "Cotizar calipers" },
  },
  {
    slug: "reparacion-de-rines",
    name: "Reparación y reconstrucción",
    seo: {
      title: "Reparación de Rines Golpeados en Bogotá | Autorines Yacar",
      description:
        "Reparamos y reconstruimos rines golpeados o fisurados en Bogotá, con soldadura TIG y rectificación hidráulica. Garantía de 1 año.",
    },
    wa: "Hola, quiero cotizar la reparación de un rin golpeado.",
    hero: {
      label: "Para rines después de un choque",
      h1: "Reparación y reconstrucción de rines",
      text: "Cuando un choque o un accidente compromete seriamente el rin, usamos toda nuestra maquinaria para salvarlo y devolverle su funcionalidad. Antes de darlo por perdido, déjenos revisarlo.",
      primary: "Enviar fotos de mi rin",
      secondary: { label: "Ver reparaciones", href: "#trabajos" },
      image: heroReparacion,
      imageAlt: "",
    },
    card: {
      text: "Rines golpeados o con fisuras después de un choque. Usamos toda la maquinaria para salvarlos.",
      cta: "Ver reparación",
      image: cardReparacion,
      imageAlt: "Tornos CNC del taller Autorines Yacar",
      tone: "dark",
    },
    facts: [
      { label: "Entrega", value: "Hasta 5 días, según el daño" },
      { label: "Garantía", value: "1 año" },
      { label: "Para", value: "Carros y camionetas" },
    ],
    whatIs: {
      title: "Qué es la reconstrucción",
      paragraphs: [
        "La reconstrucción es para rines cuya integridad quedó bastante comprometida por un choque, un hueco fuerte o un accidente: fisuras, deformaciones severas, material faltante. Aquí no basta con pintar. Hay que reparar el rin por dentro antes de pensar en el acabado.",
        "Por eso es el servicio que más maquinaria exige del taller. Muchos rines que parecen perdidos se pueden recuperar. Le decimos con claridad qué se puede hacer.",
      ],
    },
    when: {
      title: "¿Cuándo necesita este servicio?",
      items: [
        "El rin tiene una fisura visible.",
        "Quedó deformado después de un choque o un hueco.",
        "Pierde aire por una fisura o por una deformación.",
        "Un taller le dijo que el rin no tiene arreglo.",
      ],
    },
    steps: {
      eyebrow: "Cómo lo hacemos",
      lines: ["Así salvamos", "su rin, paso a paso"],
      items: [
        { title: "Evaluación", text: "Revisamos el estado del rin y el tipo de daño o de deformación." },
        { title: "Rectificación hidráulica", text: "Con presión hidráulica controlada, recuperamos progresivamente las dimensiones del rin y los parámetros de fábrica." },
        { title: "Soldadura TIG", text: "Reparamos las fisuras y aportamos material con soldadura TIG de alta frecuencia, especializada para aluminio." },
        { title: "Acabado", text: "Cuando el rin está sano, lo preparamos y lo dejamos con su acabado, como en una restauración." },
      ],
    },
    tech: [
      { title: "Rectificadora hidráulica", text: "Devuelve al rin los parámetros con los que sale de fábrica." },
      { title: "Soldadura TIG de alta frecuencia", text: "Penetra y rellena el rin con el mismo material del que está hecho, con la misma calidad y resistencia." },
      { title: "Torno CNC", text: "Permite ofrecer el acabado de fábrica, conocido como diamantado o bitono." },
      { title: "Máquina de abrasivos", text: "Limpia y alista el rin para aplicar la base." },
    ],
    experience: [
      { title: "Rines de préstamo", text: "Mientras reconstruimos su rin, le prestamos uno con llanta." },
      { title: "Servicio a domicilio", text: "Recogemos y entregamos en Bogotá y alrededores." },
      { title: "Tiempo", text: "Puede tardar hasta 5 días, según el daño." },
      { title: "Garantía", text: "1 año." },
    ],
    gallery: { title: "Rines que se salvaron", categories: ["restauracion"] },
    faqs: [
      { q: "¿Qué tipo de soldadura usan?", a: "Soldadura TIG de alta frecuencia, especializada para aluminio. Con ella reparamos fisuras y aportamos material cuando el rin lo necesita." },
      { q: "¿Cómo es la rectificación?", a: "Evaluamos el estado y el tipo de deformación, y con una rectificadora hidráulica y presión controlada recuperamos las medidas del rin poco a poco." },
      { q: "¿Cuánto cuesta?", a: "Depende del daño de cada rin. Envíenos fotos y le damos un valor." },
      { q: "¿Cuánto se demora?", a: "Una reconstrucción puede tardar hasta 5 días." },
      { q: "¿La reparación queda tan resistente como el rin original?", a: "La soldadura TIG rellena el rin con el mismo material del que está hecho, con la misma calidad y resistencia." },
      { q: "¿Tiene garantía?", a: "Sí, de 1 año." },
    ],
    closing: { title: "¿Su rin quedó golpeado?", text: "Envíenos fotos por WhatsApp. Lo revisamos y le decimos si se puede salvar y cuánto cuesta.", cta: "Enviar fotos de mi rin" },
  },
  {
    slug: "alineacion-y-balanceo",
    name: "Alineación y balanceo",
    seo: {
      title: "Alineación y Balanceo en Bogotá | Autorines Yacar",
      description:
        "Alineación y balanceo con equipo HUNTER en Bogotá. Su carro estable y sin vibraciones a alta velocidad. Dura de 40 minutos a 1 hora.",
    },
    wa: "Hola, quiero agendar alineación y balanceo.",
    hero: {
      label: "Manejo seguro y cómodo",
      h1: "Alineación y balanceo",
      text: "Ajustamos las medidas de su vehículo para que ande lo más estable posible, y balanceamos rines y llantas para evitar vibraciones a alta velocidad.",
      primary: "Agendar por WhatsApp",
      image: heroAlineacion,
      imageAlt: "",
    },
    card: {
      text: "Un manejo estable y sin vibraciones, con equipo HUNTER.",
      cta: "Ver alineación",
      image: cardAlineacion,
      imageAlt: "Interior del taller con la pared de rines y vehículos",
      tone: "light",
    },
    facts: [
      { label: "Tiempo", value: "De 40 minutos a 1 hora" },
      { label: "Equipo", value: "Alineadora HUNTER" },
      { label: "Para", value: "Carros y camionetas" },
    ],
    whatIs: {
      title: "Qué es alinear y balancear",
      paragraphs: [
        "La alineación ajusta las medidas del vehículo, internas y externas, para que ande estable y la conducción sea más cómoda. El balanceo reparte el peso entre el rin y la llanta para que no haya vibraciones a alta velocidad.",
        "Son dos servicios distintos que se complementan. Se hacen en el mismo lugar y en una sola visita.",
      ],
    },
    when: {
      title: "¿Cuándo hacerlo?",
      items: [
        "Después de restaurar o cambiar sus rines.",
        "Si siente vibraciones a alta velocidad.",
        "Si siente que el vehículo no anda estable.",
      ],
    },
    steps: {
      eyebrow: "Cómo lo hacemos",
      lines: ["Así alineamos", "y balanceamos"],
      items: [
        { title: "Diagnosticar", text: "Revisamos cómo está el vehículo." },
        { title: "Revisar medidas", text: "Medimos con el equipo HUNTER las medidas internas y externas." },
        { title: "Ajustar", text: "Corregimos lo que está fuera de medida." },
        { title: "Alinear", text: "Dejamos el vehículo alineado." },
        { title: "Calibrar", text: "Verificamos el resultado y calibramos." },
        { title: "Balancear", text: "Balanceamos el peso del rin y la llanta." },
      ],
    },
    experience: [
      { title: "Tiempo", text: "De 40 minutos a 1 hora aproximadamente." },
      { title: "Precio", text: "Depende del vehículo. Escríbanos y le decimos el valor." },
      { title: "Con sus rines", text: "Si restaura sus rines con nosotros, el montaje y el balanceo ya hacen parte del proceso." },
    ],
    faqs: [
      { q: "¿Cuánto dura?", a: "De 40 minutos a 1 hora aproximadamente." },
      { q: "¿Cuánto cuesta?", a: "Depende del vehículo. Escríbanos por WhatsApp y le decimos el valor." },
      { q: "¿Qué equipo usan?", a: "Equipo de alineación HUNTER." },
      { q: "¿Atienden camionetas?", a: "Sí. Atendemos carros y camionetas." },
      { q: "¿Es lo mismo alinear que balancear?", a: "No. Alinear ajusta las medidas del vehículo. Balancear reparte el peso del rin y la llanta." },
    ],
    closing: { title: "¿Su carro vibra a alta velocidad?", text: "Escríbanos por WhatsApp y agende su alineación y balanceo.", cta: "Agendar por WhatsApp" },
  },
];

export const serviceHref = (slug: string) => `/${slug}`;

/* ---------- Inicio ---------- */
export const howItWorks: Step[] = [
  { title: "Nos escribe", text: "Envíe fotos de su rin por WhatsApp o llene el formulario." },
  { title: "Diagnosticamos", text: "Revisamos el estado del rin y le decimos qué se puede hacer y cuánto cuesta." },
  { title: "Le prestamos rines o recogemos los suyos", text: "Usted elige: nos visita o coordinamos el servicio a domicilio." },
  { title: "Trabajamos su rin", text: "Lo reparamos, lo pintamos y lo curamos en horno." },
  { title: "Lo recibe con garantía", text: "Su rin vuelve listo para rodar, montado y balanceado." },
];

export const homeFaqs: Faq[] = [
  { q: "¿Puedo seguir usando mi carro mientras reparan los rines?", a: "Sí. Tenemos más de 200 rines con llanta para prestarle mientras trabajamos en los suyos." },
  { q: "¿Recogen los rines?", a: "Sí. Recogemos y entregamos en Bogotá y sus alrededores." },
  { q: "¿Cuánto se demoran?", a: "Una restauración toma alrededor de 2 días. Una reconstrucción puede tardar hasta 5." },
  { q: "¿Tienen garantía?", a: "Sí. Revise la garantía de cada servicio en su página." },
];

/* ---------- Contacto ---------- */
export const contactFaqs: Faq[] = [
  { q: "¿Tienen rines de préstamo?", a: "Sí, más de 200 rines con llanta." },
  { q: "¿Atienden concesionarios y talleres?", a: "Sí. Trabajamos con particulares, concesionarios, talleres automotrices y empresas del sector automotor." },
  { q: "¿Trabajan rines de moto?", a: 'No. Trabajamos rines de aluminio de carros y camionetas, de 13" a 22".' },
  { q: "¿Cómo cotizo?", a: "Envíe fotos por WhatsApp o llene el formulario. Le respondemos en horario de atención." },
];

/* ---------- Nosotros ---------- */
export const aboutHistory = [
  "Autorines Yacar nació en 2003 por iniciativa de Fredy Chávez, quien a sus 24 años empezó con un pequeño negocio de llantas de segunda.",
  "En 2002 había empezado una amistad y un aprendizaje con una de las primeras empresas en Colombia dedicadas a la reparación y el diamantado de rines. Ese acercamiento despertó el interés por este oficio, que poco a poco fuimos implementando en el taller.",
  "En los primeros años, los rines se reparaban con maquinaria y herramientas muy básicas. La experiencia y el aprendizaje en el taller nos permitieron crecer y especializarnos.",
  "Hoy, Autorines Yacar es el resultado de más de dos décadas de trabajo, aprendizaje e innovación: un taller especializado en reparación, restauración y personalización de rines.",
];

export const aboutMachines: Feature[] = [
  { title: "Rectificadora hidráulica", text: "Devuelve al rin los parámetros con los que salió de fábrica." },
  { title: "Soldadura TIG de alta frecuencia", text: "Repara fisuras con el mismo material del rin, con la misma calidad y resistencia." },
  { title: "Tornos CNC (2)", text: "Logran el acabado de fábrica conocido como diamantado o bitono." },
  { title: "Preparación abrasiva y limpieza láser", text: "Limpian y alistan el rin antes de aplicar la base." },
  { title: "Cabinas selladas y hornos de curado", text: "Acabados uniformes, secado con horno y lámparas infrarrojas." },
  { title: "Alineadora HUNTER", text: "Alineación precisa para un manejo estable." },
];

/* ---------- Galería: bloques por servicio ---------- */
export const galleryGroups: { id: GalleryCategory; title: string; text: string; link: { label: string; href: string } }[] = [
  { id: "restauracion", title: "Rines como nuevos", text: "Golpes, rayones y pintura gastada, corregidos de principio a fin.", link: { label: "Ver el servicio de restauración", href: "/restauracion-de-rines" } },
  { id: "diamantado", title: "Acabado de fábrica", text: "El brillo del torno CNC en la cara del rin.", link: { label: "Ver cómo se hace", href: "/restauracion-de-rines#acabados" } },
  { id: "pintura", title: "Diseños a la medida", text: "Colores y diseños personalizados que hemos entregado.", link: { label: "Ver personalización", href: "/restauracion-de-rines#acabados" } },
  { id: "calipers", title: "Frenos que se ven", text: "Calipers pintados directamente en el vehículo.", link: { label: "Ver calipers", href: "/pintura-de-calipers" } },
];
