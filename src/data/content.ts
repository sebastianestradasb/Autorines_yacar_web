// Contenido de la landing (fuente: Autorines Yacar - Copy Landing Page.md)
import type { ImageMetadata } from "astro";

import audiAntes from "../assets/fotos/cmp-audi-antes.jpg";
import audiDespues from "../assets/fotos/cmp-audi-despues.jpg";
import mazdaAntes from "../assets/fotos/cmp-mazda-antes.jpg";
import mazdaDespues from "../assets/fotos/cmp-mazda-despues.jpg";
import mustangAntes from "../assets/fotos/cmp-mustang-antes3.jpg";
import mustangDespues from "../assets/fotos/cmp-mustang-despues2.jpg";
import bmwAntes from "../assets/fotos/cmp-bmw2-antes.jpg";
import bmwDespues from "../assets/fotos/cmp-bmw2-despues.jpg";

import caliperAudi from "../assets/fotos/caliper-amarillo-audi.jpg";
import caliperTurquesa from "../assets/fotos/caliper-turquesa-mercedes.jpg";
import caliperRojo from "../assets/fotos/caliper-rojo-zoom.jpg";
import caliperVerde from "../assets/fotos/caliper-verde-amg.jpg";
import caliperRojoRinNegro from "../assets/fotos/caliper-rojo-rin-negro.jpg";
import diamNegro from "../assets/fotos/diamantado-negro.jpg";
import diamBitono from "../assets/fotos/diamantado-bitono.jpg";
import diamPlata from "../assets/fotos/diamantado-plata.jpg";
import diamMercedes from "../assets/fotos/diamantado-mercedes.jpg";
import diamMate from "../assets/fotos/diamantado-mate.jpg";
import pinVerdeLote from "../assets/fotos/pintura-filo-verde-lote.jpg";
import pinVerdeBrillante from "../assets/fotos/pintura-filo-verde-amg-brillante.jpg";
import diamSatinado from "../assets/fotos/diamantado-negro-mate-satinado.jpg";
import pinVerde from "../assets/fotos/pintura-verde-amg.jpg";
import pinFiloRojo from "../assets/fotos/pintura-filo-rojo.jpg";
import pinNegroBronce from "../assets/fotos/pintura-negro-bronce.jpg";
import pinBronce from "../assets/fotos/pintura-bronce-porsche.jpg";
import pinCupra from "../assets/fotos/pintura-negro-cupra.jpg";
import pinBmw from "../assets/fotos/pintura-negro-bmw.jpg";
import resPlata from "../assets/fotos/restauracion-plata.jpg";
import resBmwMate from "../assets/fotos/restauracion-bmw-mate.jpg";

export type ComparePair = { id: string; label: string; before: ImageMetadata; after: ImageMetadata; alt: string };

// Pares antes/después identificados en la carpeta del cliente (confirmar con el taller)
export const comparePairs: ComparePair[] = [
  { id: "audi", label: "Audi", before: audiAntes, after: audiDespues, alt: "Rin Audi" },
  { id: "mazda", label: "Mazda", before: mazdaAntes, after: mazdaDespues, alt: "Rin Mazda" },
  { id: "bmw", label: "BMW", before: bmwAntes, after: bmwDespues, alt: "Rin BMW con borde corroído, restaurado en negro mate" },
];

// Casos de reparación (antes y después lado a lado)
export const repairPairs: ComparePair[] = [
  { id: "bmw", label: "BMW", before: bmwAntes, after: bmwDespues, alt: "Rin BMW con el borde corroído, restaurado en negro mate" },
  { id: "mustang", label: "Ford Mustang", before: mustangAntes, after: mustangDespues, alt: "Rin Ford Mustang con golpes y sin pintura, repintado en negro brillante con caliper rojo" },
];

export const trust = [
  { value: "+20 años", text: "Restaurando rines desde 2003" },
  { value: "+200 rines", text: "De préstamo: siga usando su vehículo mientras trabajamos" },
  { value: "A domicilio", text: "Recogemos y entregamos en Bogotá y alrededores" },
  { value: "1 año", text: "De garantía en restauración, pintura y reconstrucción" },
];

export type Service = {
  id: string;
  title: string;
  text: string;
  includes?: string[];
  specs: { label: string; value: string }[];
  cta: string;
  message: string;
  tone: "featured" | "light" | "dark";
};

export const services: Service[] = [
  {
    id: "restauracion",
    title: "Restauración y personalización",
    text:
      "Diagnosticamos el rin y lo llevamos por cada etapa de reparación, preparación y acabado hasta recuperar su estética y su funcionalidad. Corregimos golpes, pestañas dobladas, rayones, deformaciones y daños en la pintura. Si lo quiere diferente, lo personalizamos: colores, bitono o diamantado de fábrica.",
    includes: [
      "Rectificación hidráulica",
      "Soldadura TIG en aluminio",
      "Diamantado CNC (cuando aplica)",
      "Pintura en poliuretano y barniz de alto sólido",
      "Curado en horno, montaje y balanceo",
    ],
    specs: [
      { label: "Para", value: 'Aluminio 13" a 22"' },
      { label: "Entrega", value: "2 días" },
      { label: "Garantía", value: "1 año" },
    ],
    cta: "Cotizar restauración",
    message: "Hola, quiero cotizar la restauración de mis rines.",
    tone: "featured",
  },
  {
    id: "calipers",
    title: "Pintura de calipers",
    text:
      "Dele a su vehículo un toque deportivo. Pintamos los calipers de freno en colores llamativos o sobrios, según lo que busque, y personalizamos los emblemas.",
    specs: [
      { label: "Entrega", value: "2 días" },
      { label: "Garantía", value: "1 año" },
    ],
    cta: "Cotizar calipers",
    message: "Hola, quiero cotizar la pintura de los calipers de mi vehículo.",
    tone: "light",
  },
  {
    id: "reconstruccion",
    title: "Reparación y reconstrucción",
    text:
      "Cuando un choque o un accidente compromete seriamente el rin, usamos toda nuestra maquinaria para salvarlo y devolverle su funcionalidad. Antes de darlo por perdido, déjenos revisarlo.",
    specs: [
      { label: "Entrega", value: "Hasta 5 días" },
      { label: "Garantía", value: "1 año" },
    ],
    cta: "Enviar fotos de mi rin",
    message: "Hola, mi rin tiene un daño fuerte. Les envío fotos para que lo revisen.",
    tone: "dark",
  },
  {
    id: "alineacion",
    title: "Alineación y balanceo",
    text:
      "Ajustamos las medidas de su vehículo para que ande estable y cómodo, y balanceamos rin y llanta para evitar vibraciones a alta velocidad. Trabajamos con equipo de alineación HUNTER.",
    specs: [{ label: "Tiempo", value: "40 min a 1 h" }],
    cta: "Agendar por WhatsApp",
    message: "Hola, quiero agendar alineación y balanceo.",
    tone: "light",
  },
];

export const reasons = [
  { title: "Rines de préstamo", text: "Tenemos más de 200 rines con llanta listos para prestarle. Usted sigue usando su vehículo mientras restauramos los suyos." },
  { title: "Servicio a domicilio", text: "Tres vehículos recogen y entregan sus rines en Bogotá y alrededores. Usted no tiene que desplazarse." },
  { title: "Maquinaria especializada", text: "Rectificadora hidráulica, soldadura TIG de alta frecuencia, dos tornos CNC, limpieza abrasiva y láser, cabinas selladas y hornos de curado." },
  { title: "Garantía", text: "Respaldamos nuestros procesos con 1 año de garantía." },
  { title: "El color exacto", text: "Nuestro colorista tiene más de 20 años de experiencia ajustando tonos para acercarse lo más posible al color original." },
  { title: "Rapidez", text: "La mayoría de restauraciones se entregan en 2 días." },
];

export const steps = [
  { title: "Desmontaje", text: "Retiramos la llanta y los accesorios." },
  { title: "Reparación y rectificación", text: "Con presión hidráulica controlada le devolvemos al rin sus medidas de fábrica." },
  { title: "Limpieza y preparación", text: "Dejamos la superficie lista con preparación abrasiva." },
  { title: "Fondo", text: "Aplicamos la base que garantiza la adherencia." },
  { title: "Pintura", text: "Pintura líquida de poliuretano aplicada en cabina sellada." },
  { title: "Diamantado CNC", text: "El acabado de fábrica brillante o bitono, cuando el rin lo lleva." },
  { title: "Barniz", text: "Barniz de alto sólido para proteger el acabado." },
  { title: "Curado en horno", text: "Secado con horno y lámparas infrarrojas." },
  { title: "Montaje y balanceo", text: "Su rin vuelve listo para rodar." },
];

export const machines = [
  { title: "Rectificadora hidráulica", text: "Le devuelve al rin los parámetros con los que salió de fábrica." },
  { title: "Soldadura TIG de alta frecuencia", text: "Repara fisuras rellenando el rin con el mismo material del que está hecho, con la misma calidad y resistencia." },
  { title: "Tornos CNC", text: "Logran el acabado de fábrica conocido como diamantado o bitono." },
  { title: "Preparación abrasiva y limpieza láser", text: "Limpian y alistan el rin antes de aplicar la base." },
  { title: "Alineadora HUNTER", text: "Alineación precisa para un manejo estable y cómodo." },
];

export type GalleryCategory = "restauracion" | "diamantado" | "pintura" | "calipers";

export const galleryFilters: { id: GalleryCategory | "todos"; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "restauracion", label: "Restauración" },
  { id: "diamantado", label: "Diamantado y bitono" },
  { id: "pintura", label: "Pintura y personalización" },
  { id: "calipers", label: "Calipers" },
];

export const gallery: { src: ImageMetadata; alt: string; title: string; category: GalleryCategory; soloGaleria?: boolean }[] = [
  { src: diamBitono, alt: "Rin bitono negro con caras diamantadas", title: "Diamantado negro y plata", category: "diamantado" },
  { src: pinVerdeLote, alt: "Rines AMG negros con contorno verde pintados en el taller", title: "Contorno verde en rines AMG", category: "pintura" },
  { src: caliperVerde, alt: "Rin Mercedes-Benz AMG negro con caliper y contorno verde", title: "Calipers verdes en AMG", category: "calipers", soloGaleria: true },
  { src: pinBronce, alt: "Porsche Macan con rines pintados en bronce frente al taller", title: "Rines bronce en Porsche", category: "pintura" },
  { src: pinVerdeBrillante, alt: "Rin AMG negro brillante con contorno verde y emblema pintado", title: "Negro brillante y contorno verde", category: "pintura" },
  { src: diamMercedes, alt: "Vehículo blanco con rines diamantados en negro y plata", title: "Diamantado ya montado", category: "diamantado" },
  { src: diamSatinado, alt: "Rin de seis radios en negro mate con caras diamantadas", title: "Negro mate y plata diamantada", category: "diamantado" },
  { src: caliperTurquesa, alt: "Rin Mercedes-Benz AMG negro con contorno y caliper turquesa", title: "Calipers turquesa en AMG", category: "calipers" },
  { src: caliperRojo, alt: "Rin negro con caliper rojo montado en el vehículo", title: "Calipers rojos, rin negro", category: "calipers" },
  { src: caliperAudi, alt: "Rin Audi diamantado en negro con caliper amarillo", title: "Calipers amarillos en Audi", category: "calipers" },
  { src: diamPlata, alt: "Rin con caras diamantadas en acabado espejo", title: "Diamantado acabado espejo", category: "diamantado" },
  { src: resPlata, alt: "Rin plateado restaurado en cabina", title: "Restauración en plata", category: "restauracion" },
  { src: pinFiloRojo, alt: "Rin plateado con contorno rojo en vehículo de transporte", title: "Contorno rojo en rin plateado", category: "pintura" },
  { src: caliperRojoRinNegro, alt: "Rin negro brillante con caliper rojo", title: "Rin negro con calipers rojos", category: "calipers" },
  { src: resBmwMate, alt: "Rin BMW restaurado en negro mate", title: "BMW en negro mate", category: "restauracion" },
  { src: diamMate, alt: "Rin negro mate con caras diamantadas", title: "Diamantado sobre negro mate", category: "diamantado" },
  { src: pinNegroBronce, alt: "Rin negro brillante con radios en bronce", title: "Negro brillante y bronce", category: "pintura" },
  { src: pinCupra, alt: "Rin Cupra pintado en negro brillante", title: "Cupra en negro brillante", category: "pintura" },
  { src: diamNegro, alt: "Rin negro con diamantado en los radios", title: "Radios diamantados", category: "diamantado" },
  { src: pinVerde, alt: "Rin negro con contorno verde personalizado", title: "Contorno verde en rin negro", category: "pintura" },
  { src: pinBmw, alt: "BMW con rines pintados en negro", title: "BMW con rines negros", category: "pintura" },
];

export const brands = ["Mazda", "Mercedes-Benz", "BMW", "Renault", "Nissan", "Toyota", "Chevrolet", "Kia", "Hyundai", "Ford", "Audi", "Volkswagen", "Honda", "Land Rover", "Jeep", "Porsche", "Volvo", "Mitsubishi", "Suzuki", "Lexus"];

export const timeline = [
  { year: "2003", title: "Un pequeño negocio de llantas", text: "A sus 24 años, Fredy Chávez empieza vendiendo llantas de segunda. Un año antes había iniciado una amistad y un aprendizaje con una de las primeras empresas en Colombia dedicadas a reparar y diamantar rines." },
  { year: "2016", title: "El primer torno", text: "Los primeros rines se reparaban con herramientas muy básicas. La experiencia nos permitió crecer y llegó el primer torno manual para diamantado." },
  { year: "2018", title: "Restauración profesional", text: "Con la rectificadora hidráulica, la soldadura TIG y el torno CNC comienzan la restauración profesional y el trabajo con concesionarios." },
  { year: "Hoy", title: "Un taller especializado", text: "Limpieza láser, preparación abrasiva, dos tornos CNC y un equipo de 20 personas para reparar, restaurar y personalizar rines." },
];

export const audiences = [
  { title: "Particulares", text: "Para quienes quieren reparar, recuperar o mejorar la apariencia de sus rines." },
  { title: "Concesionarios", text: "Restauración especializada para los vehículos de su inventario y sus clientes." },
  { title: "Talleres automotrices", text: "Apoyo técnico en reparación y restauración de rines." },
  { title: "Empresas del sector automotor", text: "Soluciones especializadas y trabajos de calidad." },
];

export const faqs = [
  { q: "¿Cómo es la rectificación?", a: "Primero evaluamos el estado y el tipo de deformación del rin. Luego, con una rectificadora hidráulica y presión controlada, recuperamos poco a poco sus medidas originales." },
  { q: "¿Qué tipo de soldadura usan?", a: "Soldadura TIG de alta frecuencia, especializada para aluminio. Con ella reparamos fisuras y aportamos material cuando el rin lo necesita." },
  { q: "¿Cómo pintan los rines?", a: "Preparamos la superficie, aplicamos fondo y pintura líquida de poliuretano. Todo se hace en cabinas selladas para lograr un acabado uniforme." },
  { q: "¿Cómo se seca la pintura?", a: "Los rines pasan por un proceso de secado y curado con hornos y lámparas infrarrojas." },
  { q: "¿El color queda igual al original?", a: "Nuestro colorista tiene más de 20 años de experiencia preparando y ajustando colores, y trabaja para lograr la mayor fidelidad posible al tono original." },
  { q: "¿Puedo seguir usando mi carro mientras reparan los rines?", a: "Sí. Tenemos más de 200 rines con llanta para prestarle mientras trabajamos en los suyos." },
  { q: "¿Recogen los rines?", a: "Sí. Recogemos y entregamos en Bogotá y sus alrededores." },
  { q: "¿Cuánto se demoran?", a: "Una restauración toma alrededor de 2 días. Una reconstrucción puede tardar hasta 5 días. La alineación y el balanceo, de 40 minutos a 1 hora." },
  { q: "¿Tienen garantía?", a: "Sí. Restauración y pintura tienen 1 año de garantía contra desprendimiento; la reconstrucción tiene 1 año de garantía." },
  { q: "¿Trabajan rines de moto?", a: "No. Trabajamos rines de aluminio de carros y camionetas, de 13\" a 22\"." },
];

// Reseñas reales de la ficha de Google (copiadas tal cual; 5 estrellas). Cifras de la ficha al 9 dic 2026.
export const googleRating = { score: "4,5", count: 69 };
export const googleReviews: { name: string; text: string }[] = [
  { name: "José Ernesto Orjuela", text: "Buena atención, el trabajo excelente y cumplieron con la fecha y hora de entrega." },
  { name: "Samuel D'leiva Rios", text: "Muy buen servicio, y un trabajo excelente." },
  { name: "William Ruano", text: "Me pareció un muy buen trabajo. El acabado que le dieron a los rines fue perfecto. Muy recomendado." },
  { name: "Oscar Torres", text: "Fui por un rayón profundo en un rin de lujo, lo dejaron perfecto! Me prestaron otro rin con llanta para poder seguir con mis diligencias." },
  { name: "Daniel Ricardo Duarte Reyes", text: "Atención excelente y un trabajo de alta calidad. Sin duda lo recomiendo con toda seguridad!" },
  { name: "Andres Forero", text: "Excelente servicio para mantenimiento de rines." },
];
