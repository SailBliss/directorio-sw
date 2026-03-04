import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BusinessProfile from "./business-profile";

export type Business = {
  slug: string;
  nombre: string;
  descripcionCorta: string;
  descripcionLarga: string[];
  categorias: string[];
  enlaces: { sitio?: string; instagram?: string; whatsapp?: string };
  ubicacion?: string;
  contacto?: { telefono?: string; email?: string };
  imagenes: { src: string; alt: string }[];
  badges?: string[];
  notas?: string[];
};

const MOCK_BUSINESSES: Business[] = [
  {
    slug: "luna-atelier",
    nombre: "Luna Atelier",
    descripcionCorta: "Estudio de diseño textil y piezas artesanales para el hogar.",
    descripcionLarga: [
      "Luna Atelier combina procesos manuales con materiales locales para crear objetos funcionales y decorativos. Cada colección explora texturas cálidas y paletas suaves.",
      "Trabajan en series pequeñas y aceptan pedidos personalizados para proyectos residenciales o comerciales.",
    ],
    categorias: ["Decoración", "Textiles", "Artesanía"],
    enlaces: {
      sitio: "https://example.com/luna-atelier",
      instagram: "https://instagram.com/luna.atelier",
      whatsapp: "https://wa.me/573001112233",
    },
    ubicacion: "Medellín · Laureles",
    contacto: { telefono: "+57 300 111 2233", email: "hola@lunatelier.com" },
    imagenes: [
      { src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511", alt: "Textiles sobre una mesa de madera" },
      { src: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4", alt: "Sala con textiles en tonos suaves" },
      { src: "https://images.unsplash.com/photo-1493666438817-866a91353ca9", alt: "Detalle de una manta tejida" },
      { src: "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f", alt: "Objetos decorativos en estantería" },
      { src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee", alt: "Espacio de trabajo con materiales" },
    ],
    badges: ["Curado por SW", "Recomendado por la comunidad"],
    notas: ["Pedidos personalizados", "Envios nacionales", "Series limitadas"],
  },
  {
    slug: "savia-bistro",
    nombre: "Savia Bistro",
    descripcionCorta: "Cocina de temporada con sabores locales y menú cambiante.",
    descripcionLarga: [
      "Savia Bistro trabaja con productores cercanos para construir platos frescos y livianos. Su propuesta destaca ingredientes de temporada y técnicas simples.",
      "Ofrecen reservas para grupos pequeños y experiencias privadas bajo solicitud.",
    ],
    categorias: ["Gastronomía", "Restaurantes", "Experiencias"],
    enlaces: {
      instagram: "https://instagram.com/savia.bistro",
      whatsapp: "https://wa.me/573105556677",
    },
    ubicacion: "Medellín · El Poblado",
    contacto: { telefono: "+57 310 555 6677" },
    imagenes: [
      { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836", alt: "Mesa servida con platos" },
      { src: "https://images.unsplash.com/photo-1543353071-873f17a7a088", alt: "Plato con vegetales frescos" },
      { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", alt: "Detalle de la vajilla" },
      { src: "https://images.unsplash.com/photo-1481931098730-318b6f776db0", alt: "Barra con bebidas" },
      { src: "https://images.unsplash.com/photo-1498579809087-ef1e558fd1da", alt: "Cocina abierta" },
    ],
    badges: ["Curado por SW"],
    notas: ["Reservas con 24h", "Menu de temporada"],
  },
  {
    slug: "norte-estudio",
    nombre: "Norte Estudio",
    descripcionCorta: "Estudio creativo para branding y contenido visual.",
    descripcionLarga: [
      "Norte Estudio acompana a marcas emergentes con identidad visual, estrategia y produccion de contenido.",
      "Su enfoque prioriza claridad, coherencia y colaboracion cercana durante cada etapa del proyecto.",
    ],
    categorias: ["Servicios creativos", "Branding", "Contenido"],
    enlaces: {
      sitio: "https://example.com/norte-estudio",
      instagram: "https://instagram.com/norte.estudio",
    },
    contacto: { email: "hola@norteestudio.com" },
    imagenes: [
      { src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d", alt: "Equipo creativo en reunion" },
      { src: "https://images.unsplash.com/photo-1487014679447-9f8336841d58", alt: "Mesa con laptop y cuaderno" },
      { src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f", alt: "Sesion de trabajo colaborativo" },
      { src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085", alt: "Pantalla con diseno" },
      { src: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5", alt: "Espacio de trabajo minimalista" },
    ],
    badges: ["Recomendado por la comunidad"],
    notas: ["Proyectos a medida", "Onboarding guiado"],
  },
];

function getBusiness(slug: string) {
  return MOCK_BUSINESSES.find((business) => business.slug === slug);
}

export function generateStaticParams() {
  return MOCK_BUSINESSES.map((business) => ({ slug: business.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const business = getBusiness(params.slug);
  if (!business) {
    return { title: "Directorio SW" };
  }

  return {
    title: `${business.nombre} | Directorio SW`,
    description: business.descripcionCorta,
  };
}

export default function BusinessPage({ params }: { params: { slug: string } }) {
  const business = getBusiness(params.slug);
  if (!business) {
    notFound();
  }

  return <BusinessProfile business={business} />;
}
