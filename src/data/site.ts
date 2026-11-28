// Datos de contacto y negocio (fuente: Copy Landing Page.md)
export const site = {
  name: "Autorines Yacar",
  legalName: "Autorines Yacar S.A.S",
  title: "Restauración de Rines en Bogotá | Autorines Yacar",
  description:
    "Restauración, reparación, diamantado CNC y pintura de rines en Bogotá desde 2003. Rines de préstamo, servicio a domicilio y garantía de 1 año.",
  ogTitle: "Autorines Yacar · Expertos en restauración de rines",
  ogDescription: "Más de 20 años recuperando rines en Bogotá. Cotice por WhatsApp.",
  whatsappNumber: "573112665938",
  whatsappDisplay: "+57 311 266 5938",
  whatsappMessage: "Hola, quiero cotizar la restauración de mis rines.",
  email: "autorines3@gmail.com",
  address: "Calle 63 #26-28, Bogotá",
  mapsUrl: "https://share.google/UQLRe42t5mD36cxqp",
  social: {
    instagram: "https://www.instagram.com/autorines_yacar/",
    tiktok: "https://www.tiktok.com/@rines_bogota",
    facebook: "https://www.facebook.com/Autorines_Yacar",
  },
};

export const whatsappUrl = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Trabajos", href: "#trabajos" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];
