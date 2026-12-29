

import type { Metadata } from 'next';
import Image from 'next/image';
import { Product, ProductImage, Attribute, AttributeTerm } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Link from 'next/link';
import { ArrowLeft, Download, FileText, Play } from 'lucide-react';
import { SocialVideoLinks } from '@/components/social-video-links';
import { promises as fs } from 'fs';
import path from 'path';

async function getProductBySlug(slug: string) {
  const jsonDirectory = path.join(process.cwd(), 'public', 'data');
  const fileContents = await fs.readFile(path.join(jsonDirectory, 'products.json'), 'utf8');
  const products: any[] = JSON.parse(fileContents);
  return products.find((p: any) => p.slug === slug) || null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Producto no encontrado' };

  const siteUrl = 'https://www.cimbrayaccesoriosdfac.com.mx';

  const cleanDesc = (product.description || '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 155);

  const fallbackDesc = `${product.name} — venta y distribución en CDMX con entrega en 24 horas. Cotiza en línea.`;
  const description = cleanDesc || fallbackDesc;

  const ogImage = product.images?.[0]?.src
    ? `${siteUrl}${product.images[0].src}`
    : `${siteUrl}/Image/og-default.png`;

  return {
    title: product.name,
    description,
    openGraph: {
      title: `${product.name} | DFAC CDMX`,
      description,
      url: `${siteUrl}/products/${slug}`,
      siteName: 'DFAC Accesorios para Cimbra',
      images: [{ url: ogImage, width: 800, height: 800, alt: product.name }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | DFAC`,
      description,
      images: [ogImage],
    },
  };
}
import { ContactSection } from '@/components/contact-section';
import { ProductCard } from '@/components/product-card';
import { Suspense } from 'react';
import { WhatsAppButton } from './WhatsAppButton';
import { ZoomableImage } from './ImageZoom';
import { CertificacionDIN } from './CertificacionDIN';

const FICHAS_TECNICAS: Record<string, string[]> = {
  'barra-roscada-2': [
    '/archivos/fichas-tecnicas/ficha-tecnica-barra-roscada-descripcion.pdf',
  ],
  'tuerca-mariposa-con-base': [
    '/archivos/fichas-tecnicas/ficha-tecnica-tuerca-mariposa-con-base-5-8.pdf',
  ],
  'tubo-para-barra-roscada': [
    '/archivos/fichas-tecnicas/ficha-tecnica-tubo-para-barra-roscada.pdf',
  ],
  'cono-para-cimbra': [
    '/archivos/fichas-tecnicas/ficha-tecnica-cono-para-cimbra.pdf',
  ],
  'cono-para-mono-de-cimbra': [
    '/archivos/fichas-tecnicas/ficha-tecnica-cono-para-mono-de-cimbra.pdf',
  ],
  'puntal-metalico-extensible-italiano': [
    '/archivos/fichas-tecnicas/ficha-tecnica-puntal-telescopico.pdf',
  ],
  'cabezal-para-puntal': [
    '/archivos/fichas-tecnicas/ficha-tecnica-cabezal-para-puntal.pdf',
  ],
  'base-estabilizadora': [
    '/archivos/fichas-tecnicas/ficha-tecnica-base-estabilizadora.pdf',
  ],
  'tirante-tipo-mono-con-rondana': [
    '/archivos/fichas-tecnicas/ficha-tecnica-mono-con-rondana-neopreno.pdf',
  ],
  'tirante-tipo-mono': [
    '/archivos/fichas-tecnicas/ficha-tecnica-mono-para-cimbra.pdf',
  ],
  'disco-separador-para-muro-de-concreto': [
    '/archivos/fichas-tecnicas/ficha-tecnica-disco-separador.pdf',
  ],
  'cuna-de-acero': [
    '/archivos/fichas-tecnicas/ficha-tecnica-cuna-de-acero.pdf',
  ],
  'banda-de-pvc-negra-ojillada': [
    '/archivos/fichas-tecnicas/ficha-tecnica-banda-de-pvc.pdf',
  ],
  'capuchon-de-seguridad': [
    '/archivos/fichas-tecnicas/ficha-tecnica-capuchon-de-seguridad.pdf',
  ],
  'tubo-cimbra3-mts-redondo': [
    '/archivos/fichas-tecnicas/ficha-tecnica-tubo-cimbra-sonotubo.pdf',
  ],
  'silleta-h-para-varilla': [
    '/archivos/fichas-tecnicas/ficha-tecnica-silleta-h-para-varilla.pdf',
  ],
  'silleta-h-de-4-puntos': [
    '/archivos/fichas-tecnicas/ficha-tecnica-silleta-h-4-puntos.pdf',
  ],
  'silleta-f': [
    '/archivos/fichas-tecnicas/ficha-tecnica-silleta-f.pdf',
  ],
  'silleta-piramidal': [
    '/archivos/fichas-tecnicas/ficha-tecnica-silleta-piramidal.pdf',
  ],
  'silleta-de-entrepiso': [
    '/archivos/fichas-tecnicas/ficha-tecnica-silleta-de-entrepiso.pdf',
  ],
  'cilindro-para-malla': [
    '/archivos/fichas-tecnicas/ficha-tecnica-cilindro-para-malla.pdf',
  ],
  'silleta-para-malla': [
    '/archivos/fichas-tecnicas/ficha-tecnica-silleta-para-malla.pdf',
  ],
  'silleta-flexible-para-malla': [
    '/archivos/fichas-tecnicas/ficha-tecnica-silleta-flexible-para-malla.pdf',
  ],
  'silleta-de-entrepiso-para-malla': [
    '/archivos/fichas-tecnicas/ficha-tecnica-silleta-de-entrepiso-para-malla.pdf',
  ],
  'disco-separador': [
    '/archivos/fichas-tecnicas/ficha-tecnica-disco-separador-dfac.pdf',
  ],
  'disco-para-pila': [
    '/archivos/fichas-tecnicas/ficha-tecnica-disco-para-pila.pdf',
    '/archivos/fichas-tecnicas/ficha-tecnica-colocacion-disco-para-pila.pdf',
  ],
  'funda-plate-dowel': [
    '/archivos/fichas-tecnicas/ficha-tecnica-funda-plate-dowel.pdf',
  ],
  'clip-moretero': [
    '/archivos/fichas-tecnicas/ficha-tecnica-silleta-mortero.pdf',
  ],
  'clip-pinza-mortero': [
    '/archivos/fichas-tecnicas/ficha-tecnica-clip-pinza-mortero.pdf',
  ],
  'conector-para-varilla': [
    '/archivos/fichas-tecnicas/ficha-tecnica-conector-para-varilla.pdf',
  ],
  'escalerilla-para-muros': [
    '/archivos/fichas-tecnicas/ficha-tecnica-escalerilla-para-muros.pdf',
  ],
  'corbata-tirante-plano': [
    '/archivos/fichas-tecnicas/ficha-tecnica-corbata-tirante-plano.pdf',
  ],
  'fundas-para-corbata': [
    '/archivos/fichas-tecnicas/ficha-tecnica-fundas-para-corbata.pdf',
  ],
  'revolvedora-mpower': [
    '/archivos/fichas-tecnicas/ficha-tecnica-revolvedora-mpower.pdf',
  ],
  'revolvedora-dfac': [
    '/archivos/fichas-tecnicas/ficha-tecnica-revolvedora-dfac.pdf',
  ],
  'revolvedora-dfac-13-hp': [
    '/archivos/fichas-tecnicas/ficha-tecnica-revolvedora-13hp.pdf',
  ],
  'vibrador-para-concreto-electrico-mpower-dfac': [
    '/archivos/fichas-tecnicas/ficha-vibrador-mpower-electrico-cdmx.pdf',
  ],
  'vibrador-para-concreto-electrico-makita': [
    '/archivos/fichas-tecnicas/ficha-vibrador-makita-cdmx.pdf',
  ],
  'revolvedora-electrica-oakland': [
    '/archivos/fichas-tecnicas/ficha-revolvedora-electrica-oakland-cdmx.pdf',
  ],
  'vibrador-para-concreto-externo-wacker-neuson-dfac': [
    '/archivos/fichas-tecnicas/ficha-vibrador-externo-wacker-neuson-ar26-cdmx.pdf',
  ],
  'vibrador-para-concreto-de-alta-frecuencia-i-spyder-dfac': [
    '/archivos/fichas-tecnicas/ficha-vibrador-i-spyder-cdmx.pdf',
  ],
  'vibrador-para-concreto-electrico-dingo': [
    '/archivos/fichas-tecnicas/ficha-vibrador-dingo-cdmx.pdf',
  ],
  'vibrador-para-concreto-gasolina-backpack-enar': [
    '/archivos/fichas-tecnicas/ficha-vibrador-backpack-enar-cdmx.pdf',
  ],
  'vibrador-para-concreto-de-alta-frecuencia-boxel-dfac': [
    '/archivos/fichas-tecnicas/ficha-vibrador-boxel-cdmx.pdf',
  ],
  'vibrador-para-concreto-a-gasolina-mpower': [
    '/archivos/fichas-tecnicas/ficha-vibrador-mpower-gasolina-cdmx.pdf',
  ],
  'vibrador-para-concreto-a-gasolina-cipsa-dfac': [
    '/archivos/fichas-tecnicas/ficha-vibrador-cipsa-gasolina-cdmx.pdf',
  ],
  'vibrador-para-concreto-a-gasolina-dfac': [
    '/archivos/fichas-tecnicas/ficha-vibrador-dfac-vibrospeed-cdmx.pdf',
  ],
  'chicote-para-vibrador-a-gasolina-mpower': [
    '/archivos/fichas-tecnicas/ficha-chicote-mpower-4-7mts-cdmx.pdf',
  ],
  'chicote-para-vibrador-a-gasolina-enar': [
    '/archivos/fichas-tecnicas/ficha-chicote-vibrador-6m-cdmx.pdf',
  ],
  'motor-5-5-h-p': [
    '/archivos/fichas-tecnicas/ficha-motor-mpower-5-5hp-cdmx.pdf',
  ],
  'motor-7-hp': [
    '/archivos/fichas-tecnicas/ficha-motor-mpower-7hp-cdmx.pdf',
  ],
  'motor-9-hp': [
    '/archivos/fichas-tecnicas/ficha-motor-mpower-9hp-cdmx.pdf',
  ],
  'motor-13-hp': [
    '/archivos/fichas-tecnicas/ficha-motor-mpower-13hp-cdmx.pdf',
  ],
  'motor-6-5-hp': [
    '/archivos/fichas-tecnicas/ficha-motor-mpower-6-5hp-cdmx.pdf',
  ],
  'motor-15-hp': [
    '/archivos/fichas-tecnicas/ficha-motor-mpower-15hp-cdmx.pdf',
  ],
  'cortadora-a-gasolina-makita-dpc7331': [
    '/archivos/fichas-tecnicas/ficha-cortadora-makita-dpc7331-cdmx.pdf',
  ],
  'cortadora-de-piso-felsa-commander': [
    '/archivos/fichas-tecnicas/ficha-cortadora-felsa-commander-cdmx.pdf',
  ],
  'cortadora-para-concreto-cipsa-cct12-2-0': [
    '/archivos/fichas-tecnicas/ficha-cortadora-cipsa-cct12-cdmx.pdf',
  ],
  'regla-vibratoria-felsa-brutus': [
    '/archivos/fichas-tecnicas/ficha-regla-vibratoria-felsa-brutus-cdmx.pdf',
  ],
  'allanadora-de-concreto-marshalltown': [
    '/archivos/fichas-tecnicas/ficha-allanadora-marshalltown-cdmx.pdf',
  ],
  'allanadora-mpower-jc436': [
    '/archivos/fichas-tecnicas/ficha-allanadora-mpower-jc436-cdmx.pdf',
  ],
  'regla-vibratoria-modular-6mts': [
    '/archivos/fichas-tecnicas/ficha-regla-vibratoria-modular-6mts-cdmx.pdf',
  ],
  'polipasto-umacon-pu-500k': [
    '/archivos/fichas-tecnicas/ficha-polipasto-umacon-pu-500k-cdmx.pdf',
  ],
  'bacha-para-concreto-felsa': [
    '/archivos/fichas-tecnicas/ficha-bacha-para-concreto-felsa-cdmx.pdf',
  ],
  'bailarina': [
    '/archivos/fichas-tecnicas/ficha-bailarina-compactadora-adir-9179-cdmx.pdf',
  ],
  'bailarina-compactadora-oakland-ah-gx160': [
    '/archivos/fichas-tecnicas/ficha-bailarina-compactadora-oakland-ah-gx160-cdmx.pdf',
  ],
  'bailarina-compactadora-husqvarna-lt-6005': [
    '/archivos/fichas-tecnicas/ficha-bailarina-compactadora-husqvarna-lt-6005-cdmx.pdf',
  ],
  'rodillo-vibratorio-sencillo-cipsa-pr8ha': [
    '/archivos/fichas-tecnicas/ficha-rodillo-vibratorio-sencillo-cipsa-pr8ha-cdmx.pdf',
  ],
};

const PRODUCT_VIDEOS: Record<string, { src: string; title: string }[]> = {
  'puntal-metalico-extensible-italiano': [
    { src: '/videos/puntal-1.mp4', title: '¿Sabes cuánto pesa un puntal?' },
    { src: '/videos/puntal-3.mp4', title: 'Del polín al puntal' },
    { src: '/videos/puntal-4.mp4', title: 'Guía rápida de puntales' },
    { src: '/videos/puntal-5.mp4', title: 'Metal vs. madera' },
  ],
  'tirante-tipo-mono-con-rondana': [
    { src: '/videos/mono-rondana.mp4', title: 'Moño con rondana' },
    { src: '/videos/monos-1.mp4', title: 'Moños para cimbra' },
    { src: '/videos/monos-y-cunas.mp4', title: 'Moños y cuñas' },
    { src: '/videos/mono-3.mp4', title: 'Moño — Demostración' },
    { src: '/videos/mono-medidas.mp4', title: 'Moño — Medidas' },
  ],
  'tirante-tipo-mono': [
    { src: '/videos/monos-1.mp4', title: 'Moños para cimbra' },
    { src: '/videos/monos-y-cunas.mp4', title: 'Moños y cuñas' },
    { src: '/videos/mono-3.mp4', title: 'Moño — Demostración' },
    { src: '/videos/mono-rondana.mp4', title: 'Moño con rondana' },
    { src: '/videos/mono-medidas.mp4', title: 'Moño — Medidas' },
  ],
  'cuna-de-acero': [
    { src: '/videos/monos-y-cunas.mp4', title: 'Moños y cuñas' },
  ],
  'barra-roscada-2': [
    { src: '/videos/barra-roscada-1.mp4', title: 'Barra roscada' },
    { src: '/videos/barra-roscada-2.mp4', title: 'Barra roscada — Aplicación' },
    { src: '/videos/barra-roscada-tuerca-mariposa.mp4', title: 'Barra roscada con tuerca mariposa' },
  ],
  'tuerca-mariposa-con-base': [
    { src: '/videos/barra-roscada-tuerca-mariposa.mp4', title: 'Tuerca mariposa con barra roscada' },
    { src: '/videos/barra-roscada-1.mp4', title: 'Barra roscada' },
  ],
  'silleta-h-para-varilla': [
    { src: '/videos/silletas.mp4', title: 'Silletas para construcción' },
    { src: '/videos/silletas-2.mp4', title: 'Silletas — Aplicación' },
    { src: '/videos/silleta-1.mp4', title: 'Silleta individual' },
    { src: '/videos/silleta-2.mp4', title: 'Silleta — Instalación' },
  ],
  'silleta-h-de-4-puntos': [
    { src: '/videos/silletas.mp4', title: 'Silletas para construcción' },
    { src: '/videos/silletas-2.mp4', title: 'Silletas — Aplicación' },
    { src: '/videos/silleta-1.mp4', title: 'Silleta individual' },
  ],
  'silleta-f': [
    { src: '/videos/silletas.mp4', title: 'Silletas para construcción' },
    { src: '/videos/silletas-2.mp4', title: 'Silletas — Aplicación' },
  ],
  'silleta-de-entrepiso': [
    { src: '/videos/silletas.mp4', title: 'Silletas para construcción' },
    { src: '/videos/silletas-2.mp4', title: 'Silletas — Aplicación' },
  ],
  'silleta-de-entrepiso-para-malla': [
    { src: '/videos/silletas.mp4', title: 'Silletas para construcción' },
    { src: '/videos/silletas-2.mp4', title: 'Silletas — Aplicación' },
  ],
  'banda-de-pvc-negra-ojillada': [
    { src: '/videos/banda-pvc.mp4', title: 'Banda de PVC' },
  ],
  'capuchon-de-seguridad': [
    { src: '/videos/capuchones.mp4', title: 'Capuchones de seguridad' },
  ],
  'chicote': [
    { src: '/videos/chicotes.mp4', title: 'Chicotes' },
  ],
  'chicote-para-vibrador-a-gasolina-mpower': [
    { src: '/videos/chicotes.mp4', title: 'Chicotes para vibrador' },
  ],
  'chicote-para-vibrador-a-gasolina-enar': [
    { src: '/videos/chicotes.mp4', title: 'Chicotes para vibrador' },
  ],
  'vibrador-para-concreto': [
    { src: '/videos/vibrador-para-concreto.mp4', title: 'Vibrador para concreto' },
    { src: '/videos/vibradores-electrico-y-gasolina.mp4', title: 'Vibradores eléctrico y a gasolina' },
  ],
  'vibrador-de-concreto-electrico': [
    { src: '/videos/vibrador-para-concreto.mp4', title: 'Vibrador para concreto' },
    { src: '/videos/vibradores-electrico-y-gasolina.mp4', title: 'Vibradores eléctrico y a gasolina' },
  ],
  'vibrador-para-concreto-a-gasolina-mpower': [
    { src: '/videos/vibrador-para-concreto.mp4', title: 'Vibrador para concreto' },
    { src: '/videos/vibradores-electrico-y-gasolina.mp4', title: 'Vibradores eléctrico y a gasolina' },
  ],
  'vibrador-para-concreto-a-gasolina-enar': [
    { src: '/videos/vibrador-para-concreto.mp4', title: 'Vibrador para concreto' },
    { src: '/videos/vibradores-electrico-y-gasolina.mp4', title: 'Vibradores eléctrico y a gasolina' },
  ],
  'cabezal-para-puntal': [
    { src: '/videos/puntal-1.mp4', title: '¿Sabes cuánto pesa un puntal?' },
    { src: '/videos/puntal-3.mp4', title: 'Del polín al puntal' },
  ],
  'base-estabilizadora': [
    { src: '/videos/puntal-1.mp4', title: '¿Sabes cuánto pesa un puntal?' },
    { src: '/videos/puntal-3.mp4', title: 'Del polín al puntal' },
  ],
  'malacate': [
    { src: '/videos/malacate.mp4', title: 'Malacate' },
  ],
  'flota-de-magnesio': [
    { src: '/videos/flota-de-magnesio.mp4', title: 'Flota de magnesio' },
  ],
};

// New component for related products
function RelatedProducts({ products, searchParams }: { products: Product[], searchParams: { [key: string]: string | string[] | undefined } }) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Productos Relacionados</h2>
          <p className="mt-4 text-lg text-muted-foreground">También te podría interesar</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} searchParams={searchParams} />
          ))}
        </div>
      </div>
    </section>
  );
}

function cleanSearchParams(params: { [key: string]: string | string[] | undefined }): Record<string, string> {
  const cleaned: Record<string, string> = {};
  for (const key in params) {
    if (Object.prototype.hasOwnProperty.call(params, key)) {
      const value = params[key];
      if (typeof value === 'string') {
        cleaned[key] = value;
      }
    }
  }
  return cleaned;
}


// This is a new Client Component that will handle the interactive parts.
function ProductDetailsClient({ product, relatedProducts, searchParams }: { product: Product, relatedProducts: Product[], searchParams: { [key: string]: string | string[] | undefined } }) {
  if (!product) {
    return <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">Producto no encontrado.</div>;
  }

  const galleryImages = [
    { src: "/Image/Galeria/CARRUSEL-DFAC-D5.jpg", alt: "Proyecto de construcción 1", hint: "construction architecture" },
    { src: "/Image/Galeria/1620841038-3.jpg", alt: "Detalle de andamio", hint: "scaffolding detail" },
    { src: "/Image/Galeria/CARRUSEL-DFAC2-D5.jpg", alt: "Equipo trabajando en obra", hint: "construction workers" },
    { src: "/Image/Galeria/CARRUSEL-DFAC14-D5.jpg", alt: "Estructura de edificio", hint: "building structure" },
    { src: "/Image/Galeria/CARRUSEL-DFAC4-D6.jpg", alt: "Estructura de edificio 2", hint: "building structure" },
    { src: "/Image/Galeria/CARRUSEL-DFAC7-D5.jpg", alt: "Material de cimbra", hint: "formwork materials" },
    { src: "/Image/Galeria/CARRUSEL-DFAC12-D5.jpg", alt: "Vista aérea de construcción", hint: "construction site aerial" },
    { src: "/Image/Galeria/CARRUSEL-DFAC11-D5.jpg", alt: "Detalle de puntal", hint: "shoring post" },
    { src: "/Image/Galeria/CARRUSEL-DFAC3-D5.jpg", alt: "Proyecto de construcción 3", hint: "construction site" },
    { src: "/Image/Galeria/CARRUSEL-DFAC23-D5.jpg", alt: "Material de andamio", hint: "scaffolding material" },
    { src: "/Image/Galeria/CARRUSEL-DFAC8-D5.jpg", alt: "Trabajador de construcción", hint: "construction worker" },
    { src: "/Image/Galeria/CARRUSEL-DFAC9-D5.jpg", alt: "Cimbra para construcción", hint: "formwork" },
  ];

  const medidaAttribute = product.attributes?.find(attr => attr.name === 'Medida');
  const whatsappMessage = `Hola, me interesa el producto *${product.name}* para una entrega urgente.`;
  const whatsappUrl = `https://wa.me/525564220884?text=${encodeURIComponent(whatsappMessage)}`;
  const productsLink = `/products?${new URLSearchParams(cleanSearchParams(searchParams))}`;
  const fichaTecnicaUrls = FICHAS_TECNICAS[product.slug];
  const productVideos = PRODUCT_VIDEOS[product.slug];


  return (
    <>
      <div className="bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <Button asChild variant="outline">
              <Link href={productsLink} className="inline-flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Volver al catálogo
              </Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Image Gallery */}
            <div className="min-w-0 space-y-4">
              <Carousel className="w-full">
                <CarouselContent>
                  {product.images && product.images.length > 0 ? (
                    product.images.map((img: ProductImage) => (
                      <CarouselItem key={img.id}>
                        <ZoomableImage src={img.src || 'https://placehold.co/600x600.png'} alt={product.name} />
                      </CarouselItem>
                    ))
                  ) : (
                    <CarouselItem>
                      <div className="aspect-square relative w-full overflow-hidden rounded-lg border bg-white">
                        <Image
                          src={product.image || 'https://placehold.co/600x600.png'}
                          alt={product.name}
                          fill
                          className="object-contain"
                          data-ai-hint="product image placeholder"
                        />
                      </div>
                    </CarouselItem>
                  )}
                </CarouselContent>
                {product.images && product.images.length > 1 && (
                  <>
                    <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10" />
                    <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10" />
                  </>
                )}
              </Carousel>
              {product.slug === 'barra-roscada-2' && (
                <p className="text-xs text-slate-500 text-center italic mt-2">* La compra de la barra roscada no incluye la tuerca mariposa. Consulta nuestros productos complementarios.</p>
              )}

              {/* Accesorios para puntales - debajo de imagen */}
              {product.slug === 'puntal-metalico-extensible-italiano' && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-3">Accesorios para puntales</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                      { href: "/products/base-estabilizadora", img: "/Image/base-estabilizadora-tripie.webp", name: "Base Estabilizadora Trípie", desc: "Base estabilizadora para pie derecho (trípie)" },
                      { href: "https://www.cimbrayaccesoriosdfac.com.mx/viga-h20", img: "/Image/Viga-H20/viga-h20-fondo-blanco.png", name: "Viga H20", desc: "Viga de madera laminada para sistemas de cimbra" },
                      { href: "/products/cabezal-para-puntal", img: "/Image/cabezal-para-puntal/cabezal-producto.jpeg", name: "Cabezal para Puntal", desc: "Cabezal de soporte para vigas y sistemas de apuntalamiento" },
                    ].map((item) => (
                      <Link key={item.href} href={item.href} className="group block bg-card border rounded-xl p-3 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all">
                        <div className="aspect-square relative w-full overflow-hidden rounded-lg mb-2 flex items-center justify-center bg-slate-50">
                          <Image src={item.img} alt={item.name} fill className="object-contain p-2 group-hover:scale-105 transition-transform" />
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                        <p className="text-xs text-slate-500 mt-1 hidden sm:block">{item.desc}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Puntales - debajo de imagen de base estabilizadora */}
              {product.slug === 'base-estabilizadora' && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-3">Complementa con puntales</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                      { href: "/products/puntal-metalico-extensible-italiano", img: "/Image/puntal-italiano-fondo-blanco.png", name: "Puntal Metálico Extensible", desc: "Puntal italiano con certificación europea" },
                      { href: "https://www.cimbrayaccesoriosdfac.com.mx/viga-h20", img: "/Image/Viga-H20/viga-h20-fondo-blanco.png", name: "Viga H20", desc: "Viga de madera laminada para sistemas de cimbra" },
                      { href: "/products/cabezal-para-puntal", img: "/Image/cabezal-para-puntal/cabezal-producto.jpeg", name: "Cabezal para Puntal", desc: "Cabezal de soporte para vigas y sistemas de apuntalamiento" },
                    ].map((item) => (
                      <Link key={item.href} href={item.href} className="group block bg-card border rounded-xl p-3 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all">
                        <div className="aspect-square relative w-full overflow-hidden rounded-lg mb-2 flex items-center justify-center bg-slate-50">
                          <Image src={item.img} alt={item.name} fill className="object-contain p-2 group-hover:scale-105 transition-transform" />
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                        <p className="text-xs text-slate-500 mt-1 hidden sm:block">{item.desc}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Productos complementarios para cabezal */}
              {product.slug === 'cabezal-para-puntal' && (
                <>
                  <p className="text-xs text-slate-500 text-center italic mt-2">* La compra del cabezal no incluye la viga, puntal ni base estabilizadora. Consulta nuestros productos complementarios.</p>
                  <div className="mt-4">
                    <h3 className="text-lg font-bold text-slate-800 mb-3">Productos complementarios que te harían falta!</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {[
                        { href: "https://www.cimbrayaccesoriosdfac.com.mx/viga-h20", img: "/Image/Viga-H20/viga-h20-fondo-blanco.png", name: "Viga H20", desc: "Viga de madera laminada para sistemas de cimbra" },
                        { href: "/products/puntal-metalico-extensible-italiano", img: "/Image/puntal-italiano-fondo-blanco.png", name: "Puntal Metálico Extensible", desc: "Puntal italiano con certificación europea" },
                        { href: "/products/base-estabilizadora", img: "/Image/base-estabilizadora-tripie.webp", name: "Base Estabilizadora Trípie", desc: "Base estabilizadora para pie derecho (trípie)" },
                      ].map((item) => (
                        <Link key={item.href} href={item.href} className="group block bg-card border rounded-xl p-3 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all">
                          <div className="aspect-square relative w-full overflow-hidden rounded-lg mb-2 flex items-center justify-center bg-slate-50">
                            <Image src={item.img} alt={item.name} fill className="object-contain p-2 group-hover:scale-105 transition-transform" />
                          </div>
                          <h4 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                          <p className="text-xs text-slate-500 mt-1 hidden sm:block">{item.desc}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Productos complementarios para moño con rondana */}
              {product.slug === 'tirante-tipo-mono-con-rondana' && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-3">Productos complementarios que te harían falta!</h3>
                  <Carousel opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent className="-ml-3">
                      {[
                        { href: "/products/cuna-de-acero", img: "/Image/cuna-portada.jpeg", name: "Cuñas de acero", desc: "Para fijar y asegurar el moño en la cimbra" },
                        { href: "/products/disco-separador-para-muro-de-concreto", img: "/Image/disco-portada.jpeg", name: "Disco separador", desc: "Mantiene la separación entre caras de la cimbra" },
                        { href: "/products/cono-para-cimbra", img: "/Image/cono-portada-new.png", name: "Conos para moño", desc: "Acabado uniforme y anti-adherente al concreto" },
                      ].map((item) => (
                        <CarouselItem key={item.href} className="pl-3 basis-1/2">
                          <Link href={item.href} className="group block bg-card border rounded-xl p-3 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all">
                            <div className="aspect-square relative w-full overflow-hidden rounded-lg mb-2">
                              <Image src={item.img} alt={item.name} fill className="object-contain group-hover:scale-105 transition-transform" />
                            </div>
                            <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                          </Link>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                    <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                  </Carousel>
                </div>
              )}

              {/* Productos complementarios para moño normal */}
              {product.slug === 'tirante-tipo-mono' && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-3">Productos complementarios que te harían falta!</h3>
                  <Carousel opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent className="-ml-3">
                      {[
                        { href: "/products/cuna-de-acero", img: "/Image/cuna-portada.jpeg", name: "Cuñas de acero", desc: "Para fijar y asegurar el moño en la cimbra" },
                        { href: "/products/disco-separador-para-muro-de-concreto", img: "/Image/disco-portada.jpeg", name: "Disco separador", desc: "Mantiene la separación entre caras de la cimbra" },
                        { href: "/products/cono-para-cimbra", img: "/Image/cono-portada-new.png", name: "Conos para moño", desc: "Acabado uniforme y anti-adherente al concreto" },
                      ].map((item) => (
                        <CarouselItem key={item.href} className="pl-3 basis-1/2">
                          <Link href={item.href} className="group block bg-card border rounded-xl p-3 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all">
                            <div className="aspect-square relative w-full overflow-hidden rounded-lg mb-2">
                              <Image src={item.img} alt={item.name} fill className="object-contain group-hover:scale-105 transition-transform" />
                            </div>
                            <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                          </Link>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                    <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                  </Carousel>
                </div>
              )}

              {/* Productos complementarios - carrusel debajo de imágenes */}
              {(product.slug === 'barra-roscada-2' || product.slug === 'tuerca-mariposa-con-base' || product.slug === 'tubo-para-barra-roscada') && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-3">Productos complementarios que te harían falta!</h3>
                  <Carousel opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent className="-ml-3">
                      {[
                        { href: "/products/barra-roscada-2", img: "/Image/barra-portada.jpeg", name: "Barra Roscada para Cimbra", desc: "Barra de acero cold rolled de 5/8\"" },
                        { href: "/products/tuerca-mariposa-con-base", img: "/Image/tuerca-portada.jpeg", name: "Tuerca Mariposa con Base", desc: "Fijación segura para la barra roscada" },
                        { href: "/products/tubo-para-barra-roscada", img: "/Image/dfac-cimbra-septiembre/tubo-barra-roscada-dimensiones.jpeg", name: "Tubo para Barra Roscada", desc: "Protección durante el colado" },
                        { href: "/products/cono-para-cimbra", img: "/Image/cono-portada-new.png", name: "Cono para Cimbra", desc: "Acabado uniforme en muros" },
                      ].filter((item) => item.href !== `/products/${product.slug}`).map((item) => (
                        <CarouselItem key={item.href} className="pl-3 basis-1/2">
                          <Link href={item.href} className="group block bg-card border rounded-xl p-3 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all">
                            <div className="aspect-square relative w-full overflow-hidden rounded-lg mb-2">
                              <Image src={item.img} alt={item.name} fill className="object-contain group-hover:scale-105 transition-transform" />
                            </div>
                            <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                          </Link>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                    <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                  </Carousel>
                </div>
              )}

              {/* Productos complementarios para disco separador */}
              {product.slug === 'disco-separador-para-muro-de-concreto' && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-3">Productos complementarios que te harían falta!</h3>
                  <Carousel opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent className="-ml-3">
                      {[
                        { href: "/products/tirante-tipo-mono", img: "/Image/mono-portada-new.jpeg", name: "Moños para cimbra", desc: "Tirante para sujeción de cimbra" },
                        { href: "/products/tirante-tipo-mono-con-rondana", img: "/Image/neopreno-portada.jpeg", name: "Moño con neopreno para cimbra", desc: "Mayor sellado e impermeabilidad" },
                        { href: "/products/cuna-de-acero", img: "/Image/cuna-portada.jpeg", name: "Cuñas de acero", desc: "Fijación firme del moño en la cimbra" },
                        { href: "/products/banda-de-pvc-negra-ojillada", img: "/Image/banda-portada.jpeg", name: "Banda de PVC", desc: "Impermeabilidad en juntas frías" },
                      ].map((item) => (
                        <CarouselItem key={item.href} className="pl-3 basis-1/2">
                          <Link href={item.href} className="group block bg-card border rounded-xl p-3 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all">
                            <div className="aspect-square relative w-full overflow-hidden rounded-lg mb-2">
                              <Image src={item.img} alt={item.name} fill className="object-contain group-hover:scale-105 transition-transform" />
                            </div>
                            <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                          </Link>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                    <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                  </Carousel>
                </div>
              )}

              {/* Productos complementarios para disco separador (DS) */}
              {product.slug === 'disco-separador' && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-3">Productos complementarios que te harían falta!</h3>
                  <Carousel opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent className="-ml-3">
                      {[
                        { href: "/products/tirante-tipo-mono", img: "/Image/mono-portada-new.jpeg", name: "Moños para cimbra", desc: "Tirante para sujeción de cimbra" },
                        { href: "/products/tirante-tipo-mono-con-rondana", img: "/Image/neopreno-portada.jpeg", name: "Moño con neopreno para cimbra", desc: "Mayor sellado e impermeabilidad" },
                        { href: "/products/cuna-de-acero", img: "/Image/cuna-portada.jpeg", name: "Cuñas de acero", desc: "Fijación firme del moño en la cimbra" },
                      ].map((item) => (
                        <CarouselItem key={item.href} className="pl-3 basis-1/2">
                          <Link href={item.href} className="group block bg-card border rounded-xl p-3 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all">
                            <div className="aspect-square relative w-full overflow-hidden rounded-lg mb-2">
                              <Image src={item.img} alt={item.name} fill className="object-contain group-hover:scale-105 transition-transform" />
                            </div>
                            <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                          </Link>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                    <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                  </Carousel>
                </div>
              )}

              {/* Productos complementarios para cuñas de acero */}
              {product.slug === 'cuna-de-acero' && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-3">Productos complementarios que te harían falta!</h3>
                  <Carousel opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent className="-ml-3">
                      {[
                        { href: "/products/tirante-tipo-mono", img: "/Image/mono-portada-new.jpeg", name: "Moños para cimbra", desc: "Tirante para sujeción de cimbra" },
                        { href: "/products/tirante-tipo-mono-con-rondana", img: "/Image/neopreno-portada.jpeg", name: "Moño con neopreno para cimbra", desc: "Mayor sellado e impermeabilidad" },
                        { href: "/products/cono-para-cimbra", img: "/Image/cono-portada-new.png", name: "Conos para moño", desc: "Acabado uniforme y anti-adherente" },
                      ].map((item) => (
                        <CarouselItem key={item.href} className="pl-3 basis-1/2">
                          <Link href={item.href} className="group block bg-card border rounded-xl p-3 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all">
                            <div className="aspect-square relative w-full overflow-hidden rounded-lg mb-2">
                              <Image src={item.img} alt={item.name} fill className="object-contain group-hover:scale-105 transition-transform" />
                            </div>
                            <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                          </Link>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                    <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                  </Carousel>
                </div>
              )}

              {/* Productos complementarios para cono */}
              {product.slug === 'cono-para-cimbra' && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-3">Productos complementarios que te harían falta!</h3>
                  <Carousel opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent className="-ml-3">
                      {[
                        { href: "/products/tubo-para-barra-roscada", img: "/Image/dfac-cimbra-septiembre/tubo-barra-roscada-dimensiones.jpeg", name: "Tubo para Barra Roscada", desc: "Protección durante el colado" },
                        { href: "/products/barra-roscada-2", img: "/Image/barra-portada.jpeg", name: "Barra Roscada", desc: "Barra de acero cold rolled de 5/8\"" },
                        { href: "/products/tuerca-mariposa-con-base", img: "/Image/tuerca-portada.jpeg", name: "Tuerca Mariposa con Base", desc: "Fijación segura para la barra roscada" },
                        { href: "/products/tirante-tipo-mono", img: "/Image/mono-portada-new.jpeg", name: "Moños para cimbra", desc: "Tirante para sujeción de cimbra" },
                        { href: "/products/tirante-tipo-mono-con-rondana", img: "/Image/neopreno-portada.jpeg", name: "Moño con neopreno para cimbra", desc: "Mayor sellado e impermeabilidad" },
                        { href: "/products/cuna-de-acero", img: "/Image/cuna-portada.jpeg", name: "Cuñas de acero", desc: "Fijación firme del moño en la cimbra" },
                      ].map((item) => (
                        <CarouselItem key={item.href} className="pl-3 basis-1/2">
                          <Link href={item.href} className="group block bg-card border rounded-xl p-3 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all">
                            <div className="aspect-square relative w-full overflow-hidden rounded-lg mb-2">
                              <Image src={item.img} alt={item.name} fill className="object-contain group-hover:scale-105 transition-transform" />
                            </div>
                            <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                          </Link>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                    <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                  </Carousel>
                </div>
              )}

              {/* Productos complementarios para cono para moño */}
              {product.slug === 'cono-para-mono-de-cimbra' && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-3">Productos complementarios que te harían falta!</h3>
                  <Carousel opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent className="-ml-3">
                      {[
                        { href: "/products/tirante-tipo-mono", img: "/Image/mono-portada-new.jpeg", name: "Moños para cimbra", desc: "Tirante para sujeción de cimbra" },
                        { href: "/products/tirante-tipo-mono-con-rondana", img: "/Image/neopreno-portada.jpeg", name: "Moño con neopreno", desc: "Mayor sellado e impermeabilidad" },
                        { href: "/products/cuna-de-acero", img: "/Image/cuna-portada.jpeg", name: "Cuñas de acero", desc: "Fijación firme del moño en la cimbra" },
                        { href: "/products/barra-roscada-2", img: "/Image/barra-portada.jpeg", name: "Barra Roscada", desc: "Barra de acero cold rolled de 5/8\"" },
                        { href: "/products/tuerca-mariposa-con-base", img: "/Image/tuerca-portada.jpeg", name: "Tuerca Mariposa con Base", desc: "Fijación segura para la barra roscada" },
                      ].map((item) => (
                        <CarouselItem key={item.href} className="pl-3 basis-1/2">
                          <Link href={item.href} className="group block bg-card border rounded-xl p-3 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all">
                            <div className="aspect-square relative w-full overflow-hidden rounded-lg mb-2">
                              <Image src={item.img} alt={item.name} fill className="object-contain group-hover:scale-105 transition-transform" />
                            </div>
                            <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                          </Link>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                    <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                  </Carousel>
                </div>
              )}

              {/* Productos complementarios para banda de PVC */}
              {product.slug === 'banda-de-pvc-negra-ojillada' && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-3">Productos complementarios que te harían falta!</h3>
                  <Carousel opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent className="-ml-3">
                      {[
                        { href: "/products/tirante-tipo-mono-con-rondana", img: "/Image/neopreno-portada.jpeg", name: "Moño con neopreno para cimbra", desc: "Mayor sellado e impermeabilidad" },
                        { href: "/products/disco-separador-para-muro-de-concreto", img: "/Image/disco-portada.jpeg", name: "Disco separador", desc: "Mantiene la separación entre caras de la cimbra" },
                        { href: "/products/cimbrabau", img: "/Image/cimbrabau-portada.png", name: "Desmoldante de concreto", desc: "Desmoldante para cimbra CIMBRABAU" },
                      ].map((item) => (
                        <CarouselItem key={item.href} className="pl-3 basis-1/2">
                          <Link href={item.href} className="group block bg-card border rounded-xl p-3 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all">
                            <div className="aspect-square relative w-full overflow-hidden rounded-lg mb-2">
                              <Image src={item.img} alt={item.name} fill className="object-contain group-hover:scale-105 transition-transform" />
                            </div>
                            <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                          </Link>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                    <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                  </Carousel>
                </div>
              )}

              {/* Productos complementarios para disco para pila */}
              {product.slug === 'disco-para-pila' && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-3">Productos complementarios que te harían falta!</h3>
                  <Carousel opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent className="-ml-3">
                      {[
                        { href: "/products/tirante-tipo-mono", img: "/Image/mono-portada-new.jpeg", name: "Moños para cimbra", desc: "Tirante para sujeción de cimbra" },
                        { href: "/products/tirante-tipo-mono-con-rondana", img: "/Image/neopreno-portada.jpeg", name: "Moño con neopreno para cimbra", desc: "Mayor sellado e impermeabilidad" },
                        { href: "/products/cuna-de-acero", img: "/Image/cuna-portada.jpeg", name: "Cuñas de acero", desc: "Fijación firme del moño en la cimbra" },
                      ].map((item) => (
                        <CarouselItem key={item.href} className="pl-3 basis-1/2">
                          <Link href={item.href} className="group block bg-card border rounded-xl p-3 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all">
                            <div className="aspect-square relative w-full overflow-hidden rounded-lg mb-2">
                              <Image src={item.img} alt={item.name} fill className="object-contain group-hover:scale-105 transition-transform" />
                            </div>
                            <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                          </Link>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                    <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8" />
                  </Carousel>
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="min-w-0">
              <Badge variant="secondary">{product.category}</Badge>
              <h1 className="text-3xl md:text-4xl font-bold my-2">{product.name}</h1>
              <p className="text-3xl font-bold text-primary mb-4">
                Precio a cotizar
              </p>
              {product.slug === 'banda-de-pvc-negra-ojillada' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Cumple con la Norma CRD-C-572</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Es un sello retenedor de agua color negro, elaborado a base de cloruro de polivinilo en forma de cinta flexible con bulbo central y laterales estriados. Diseñado para garantizar la impermeabilidad en juntas frías de construcción.
                  </p>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 md:p-4">
                    <p className="text-sm md:text-base text-slate-800 font-bold">Se vende por rollo de 25 metros lineales.</p>
                  </div>
                </div>
              ) : product.slug === 'cuna-de-acero' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Acero de alta resistencia · 1,350 kg de carga · Reutilizables</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Las cuñas para moño de cimbra están fabricadas en lámina de acero de alta resistencia. Están diseñadas para mantener la presión necesaria durante el colado y garantizar la separación adecuada entre las placas de cimbra.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-6">
                    Proporcionan una sujeción firme sin necesidad de clavos, lo que permite realizar un trabajo más rápido, seguro y limpio. Además, son reutilizables, fáciles de instalar y compatibles con todos nuestros moños para cimbra.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mb-3">Características y beneficios</h4>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span><strong>Fijación firme y segura:</strong> Mantienen el moño perfectamente en su lugar, evitando que la cimbra se deforme o se abra durante el colado.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span><strong>Acabado de alta calidad:</strong> Permiten obtener columnas, muros y trabes rectos, con acabados lisos y precisos.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span><strong>Instalación rápida y sin clavos:</strong> Se colocan fácilmente con un golpe de martillo, sin necesidad de herramientas adicionales ni clavos.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span><strong>Alta resistencia:</strong> Fabricadas en acero resistente, soportan caídas, cargas pesadas y condiciones de trabajo rudo en obra.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span><strong>Reutilizables:</strong> Pueden recuperarse y utilizarse en múltiples colados sin perder su funcionalidad ni su forma.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span><strong>Versátiles:</strong> Compatibles con sistemas de cimbra de madera, metálica y encofrados tradicionales.</span></li>
                  </ul>

                  <h4 className="text-base font-bold text-slate-800 mb-3">Especificaciones técnicas</h4>
                  <div className="overflow-hidden rounded-xl border shadow-sm mb-6">
                    <table className="w-full text-sm">
                      <tbody>
                        <tr className="border-b bg-slate-50"><td className="p-3 font-semibold text-slate-700 w-1/3">Material</td><td className="p-3 text-slate-800">Placa de acero de alta resistencia</td></tr>
                        <tr className="border-b"><td className="p-3 font-semibold text-slate-700">Troquelado</td><td className="p-3 text-slate-800">En frío</td></tr>
                        <tr className="border-b bg-slate-50"><td className="p-3 font-semibold text-slate-700">Grosor</td><td className="p-3 text-slate-800">Estándar de 3/16&quot;</td></tr>
                        <tr className="border-b"><td className="p-3 font-semibold text-slate-700">Capacidad de acuñe</td><td className="p-3 text-slate-800">25 mm</td></tr>
                        <tr className="border-b bg-slate-50"><td className="p-3 font-semibold text-slate-700">Medidas (LxAxA)</td><td className="p-3 text-slate-800">7 cm x 2 cm x 15 cm</td></tr>
                        <tr className="border-b"><td className="p-3 font-semibold text-slate-700">Peso aproximado</td><td className="p-3 text-slate-800">400 gr</td></tr>
                        <tr className="border-b bg-slate-50"><td className="p-3 font-semibold text-slate-700">Piezas por atado</td><td className="p-3 text-slate-800">25 pz</td></tr>
                        <tr className="border-b"><td className="p-3 font-semibold text-slate-700">Capacidad de carga</td><td className="p-3 text-slate-800">1,350 kg (3,000 Lb)</td></tr>
                        <tr className="bg-slate-50"><td className="p-3 font-semibold text-slate-700">Factor de seguridad</td><td className="p-3 text-slate-800">800 kg</td></tr>
                      </tbody>
                    </table>
                  </div>

                  <h4 className="text-base font-bold text-slate-800 mb-3">¿Cómo se colocan?</h4>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Las cuñas se instalan a presión. Para ajustarlas, solo se necesita un golpe ligero de martillo. No requieren clavos ni fijaciones adicionales.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mb-3">¿Cómo se retiran?</h4>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Una vez fraguado el concreto, se puede romper o doblar el moño para retirar el tramo interno y recuperar las cuñas, lo que permite reutilizarlas en futuros colados.
                  </p>

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 md:p-4">
                    <p className="text-sm md:text-base text-slate-800"><strong>NOTA:</strong> Se requieren 2 cuñas por cada moño o tirante.</p>
                  </div>
                </div>
              ) : product.slug === 'disco-separador-para-muro-de-concreto' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Separador lateral, fuerte y ligero. Diseñado para mantener el acero al centro y lograr recubrimientos de concreto uniformes en ambos lados. Ideal para acabados aparentes.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Resistencia de Carga: 100 Kg. Muros de concreto con acero de refuerzo al centro. Distanciador vertical, cuenta con un clip interno que aseguran la óptima sujeción del acero. Garantizan recubrimientos exactos, y proporcionan acabados estéticos sin marcas aparentes.
                  </p>
                </div>
              ) : product.slug === 'cono-para-cimbra' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El cono para cimbra es un accesorio diseñado para garantizar un acabado uniforme y de alta calidad en muros y columnas de concreto. Fabricado en polipropileno de alta resistencia, permite mantener el espesor adecuado de la cimbra y proteger la barra durante el proceso de colado.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Se coloca entre la cimbra y la tuerca mariposa con base, cubriendo el extremo del tubo para barra roscada. Gracias a su forma cónica, facilita el desmolde y deja una cavidad limpia y uniforme en la superficie del concreto.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Material</p>
                      <p className="text-base font-bold text-slate-800">Polipropileno</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Compatibilidad</p>
                      <p className="text-base font-bold text-slate-800">Barra 5/8&quot;</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Reutilizable</p>
                      <p className="text-base font-bold text-slate-800">Sí</p>
                    </div>
                  </div>

                  <div className="mt-6 border border-slate-200 rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Piezas por empaque</th>
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Peso pieza (grs)</th>
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Peso empaque (kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="px-4 py-2 font-bold text-slate-800">1,500</td>
                          <td className="px-4 py-2 font-bold text-slate-800">8.1</td>
                          <td className="px-4 py-2 font-bold text-slate-800">12.3</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'cono-para-mono-de-cimbra' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Los conos para moño son accesorios que complementan determinados sistemas de sujeción empleados durante el armado y colado de elementos de concreto. Se colocan únicamente de acuerdo con la configuración del tirante y las instrucciones del fabricante. La geometría cónica puede ayudar a definir el espacio alrededor del tirante y, cuando el diseño lo contempla, facilitar el resane o sellado posterior.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Material</p>
                      <p className="text-base font-bold text-slate-800">Poliestireno rígido</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Configuración</p>
                      <p className="text-base font-bold text-slate-800">Pieza cónica</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Uso principal</p>
                      <p className="text-base font-bold text-slate-800">Tirantes/moños</p>
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-slate-800 mb-3">Aplicaciones</h4>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-700">
                      <span className="text-blue-600 mt-1">✓</span>
                      <span>Cimbra para muros de concreto colado en sitio</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-700">
                      <span className="text-blue-600 mt-1">✓</span>
                      <span>Sistemas de cimbra para trabes y columnas, cuando el sistema sea compatible</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-700">
                      <span className="text-blue-600 mt-1">✓</span>
                      <span>Obras que utilizan moños o tirantes con dimensiones de acoplamiento correspondientes</span>
                    </li>
                  </ul>
                </div>
              ) : product.slug === 'silleta-h-para-varilla' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Gran capacidad de carga y mayor estabilidad, ya que sobre un eje tiene dos puntos de soporte para el acero. Muy poca superficie de contacto, funciona para acabados aparentes.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-700">
                      <span className="text-blue-600 mt-1">●</span>
                      <span>Fabricados con 100% polipropileno o polietileno y pigmento</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-700">
                      <span className="text-blue-600 mt-1">●</span>
                      <span>Fabricados bajo proceso de inyección de plástico</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-700">
                      <span className="text-blue-600 mt-1">●</span>
                      <span>Producto 100% impermeable e inerte, no reacciona con el concreto</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-700">
                      <span className="text-blue-600 mt-1">●</span>
                      <span>Se utiliza en todo tipo de losas, trabes y contra trabes, prefabricados, tilt-ups y post-tensados (se puede aplicar para piso)</span>
                    </li>
                  </ul>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Carga máxima</p>
                      <p className="text-base font-bold text-slate-800">275 Kg</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Calibre de acero</p>
                      <p className="text-base font-bold text-slate-800">Varilla hasta 1 1/2&quot;</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Material</p>
                      <p className="text-base font-bold text-slate-800">Polipropileno / Polietileno</p>
                    </div>
                  </div>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Especificaciones</h4>
                  <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Recubrimiento de Concreto (cm)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Piezas por Empaque</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Pieza (grs)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Empaque (Kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH100</td><td className="px-3 py-2 text-slate-800">2.5</td><td className="px-3 py-2 text-slate-800">1000</td><td className="px-3 py-2 text-slate-800">11.5</td><td className="px-3 py-2 text-slate-800">11.7</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SH150</td><td className="px-3 py-2 text-slate-800">4.0</td><td className="px-3 py-2 text-slate-800">400</td><td className="px-3 py-2 text-slate-800">21.0</td><td className="px-3 py-2 text-slate-800">8.6</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH200</td><td className="px-3 py-2 text-slate-800">5.0</td><td className="px-3 py-2 text-slate-800">300</td><td className="px-3 py-2 text-slate-800">28.0</td><td className="px-3 py-2 text-slate-800">8.6</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SH250</td><td className="px-3 py-2 text-slate-800">6.5</td><td className="px-3 py-2 text-slate-800">250</td><td className="px-3 py-2 text-slate-800">42.0</td><td className="px-3 py-2 text-slate-800">10.7</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH300</td><td className="px-3 py-2 text-slate-800">7.5</td><td className="px-3 py-2 text-slate-800">225</td><td className="px-3 py-2 text-slate-800">46.0</td><td className="px-3 py-2 text-slate-800">10.5</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SH350</td><td className="px-3 py-2 text-slate-800">9.0</td><td className="px-3 py-2 text-slate-800">200</td><td className="px-3 py-2 text-slate-800">50.0</td><td className="px-3 py-2 text-slate-800">10.2</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH400</td><td className="px-3 py-2 text-slate-800">10.0</td><td className="px-3 py-2 text-slate-800">150</td><td className="px-3 py-2 text-slate-800">65.0</td><td className="px-3 py-2 text-slate-800">9.9</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SH450</td><td className="px-3 py-2 text-slate-800">11.5</td><td className="px-3 py-2 text-slate-800">90</td><td className="px-3 py-2 text-slate-800">67.0</td><td className="px-3 py-2 text-slate-800">6.2</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH500</td><td className="px-3 py-2 text-slate-800">12.5</td><td className="px-3 py-2 text-slate-800">70</td><td className="px-3 py-2 text-slate-800">84.0</td><td className="px-3 py-2 text-slate-800">6.0</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SH550</td><td className="px-3 py-2 text-slate-800">14.0</td><td className="px-3 py-2 text-slate-800">70</td><td className="px-3 py-2 text-slate-800">86.0</td><td className="px-3 py-2 text-slate-800">6.2</td></tr>
                        <tr><td className="px-3 py-2 text-slate-800 font-semibold">SH600</td><td className="px-3 py-2 text-slate-800">15.0</td><td className="px-3 py-2 text-slate-800">70</td><td className="px-3 py-2 text-slate-800">103.0</td><td className="px-3 py-2 text-slate-800">7.4</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'silleta-h-de-4-puntos' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Gran diseño y estabilidad, sobre un eje tiene dos puntos de soporte para el acero. Excelente rendimiento en el concreto y agregados gruesos. Superficie de contacto mínima, ideal para acabados aparentes.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Carga máxima</p>
                      <p className="text-base font-bold text-slate-800">275 Kg</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Calibre de acero</p>
                      <p className="text-base font-bold text-slate-800">Varilla hasta 1 1/2&quot;</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Aplicaciones</p>
                      <p className="text-base font-bold text-slate-800">Losas, trabes, prefabricados</p>
                    </div>
                  </div>
                  <p className="text-sm md:text-base text-slate-700">
                    Se utiliza en todo tipo de losas, trabes y contratrabes, prefabricados, tilt-ups y post-tensados.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Especificaciones</h4>
                  <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Recubrimiento de Concreto (cm)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Piezas por Empaque</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Pieza (grs)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Empaque (Kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH150</td><td className="px-3 py-2 text-slate-800">4.0</td><td className="px-3 py-2 text-slate-800">400</td><td className="px-3 py-2 text-slate-800">19.0</td><td className="px-3 py-2 text-slate-800">7.8</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SH200</td><td className="px-3 py-2 text-slate-800">5.0</td><td className="px-3 py-2 text-slate-800">300</td><td className="px-3 py-2 text-slate-800">24.0</td><td className="px-3 py-2 text-slate-800">7.4</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH250</td><td className="px-3 py-2 text-slate-800">6.5</td><td className="px-3 py-2 text-slate-800">250</td><td className="px-3 py-2 text-slate-800">29.0</td><td className="px-3 py-2 text-slate-800">7.4</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SH300</td><td className="px-3 py-2 text-slate-800">7.5</td><td className="px-3 py-2 text-slate-800">225</td><td className="px-3 py-2 text-slate-800">43.0</td><td className="px-3 py-2 text-slate-800">9.9</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH350</td><td className="px-3 py-2 text-slate-800">9.0</td><td className="px-3 py-2 text-slate-800">200</td><td className="px-3 py-2 text-slate-800">47.0</td><td className="px-3 py-2 text-slate-800">9.6</td></tr>
                        <tr><td className="px-3 py-2 text-slate-800 font-semibold">SH400</td><td className="px-3 py-2 text-slate-800">10.0</td><td className="px-3 py-2 text-slate-800">150</td><td className="px-3 py-2 text-slate-800">51.5</td><td className="px-3 py-2 text-slate-800">7.9</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'silleta-f' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Separador multifuncional, fuerte y económico. Su amplia base le proporciona gran estabilidad y apoyo. Cuenta con dos diferentes alturas de recubrimiento (2.0 cm y 2.5 cm) en una misma pieza, lo que lo convierte en una solución práctica y versátil.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Carga máxima</p>
                      <p className="text-base font-bold text-slate-800">250 Kg</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Calibre de acero</p>
                      <p className="text-base font-bold text-slate-800">Varilla hasta 3/4&quot;</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Recubrimiento</p>
                      <p className="text-base font-bold text-slate-800">2.0 y 2.5 cm</p>
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-slate-800 mb-3">Aplicaciones</h4>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Todo tipo de losas, colados en sitio, trabes y contratrabes. Cuando ya se tiene listo el armado, se colocan las silletas bajo la varilla inferior o la superior, dependiendo del recubrimiento de concreto deseado, cuidando que el acero quede bien soportado.
                  </p>
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Diseño multifuncional con dos alturas en una sola pieza</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Amplia base para mayor estabilidad en superficies firmes o poco compactadas</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Ideal para losas, trabes, contratrabes, prefabricados, tilt-ups y post-tensados</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Evita desplazamientos durante el colado</span></li>
                  </ul>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Especificaciones</h4>
                  <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Calibre de Acero</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Piezas por Empaque</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Pieza (Grs)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Empaque (Kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td className="px-3 py-2 text-slate-800 font-semibold">SF100</td><td className="px-3 py-2 text-slate-800">2 Y 2.5</td><td className="px-3 py-2 text-slate-800">1500</td><td className="px-3 py-2 text-slate-800">5.5</td><td className="px-3 py-2 text-slate-800">8.5</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'tubo-cimbra3-mts-redondo' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El sonotubo para cimbra es un molde cilíndrico fabricado con capas de cartón laminado, diseñado para facilitar el colado de columnas circulares de concreto u hormigón armado. Es una alternativa práctica y eficiente a los sistemas tradicionales de cimbra de madera o metal.
                  </p>
                  <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-4 rounded-r-lg">
                    <p className="text-sm md:text-base text-amber-900 font-bold">
                      Todos nuestros sonotubos disponibles miden 3 metros de alto.
                    </p>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Disponible en diferentes diámetros y espesores, el sonotubo se adapta a los requerimientos de cada proyecto, ofreciendo una solución funcional para obtener columnas con un acabado uniforme y una geometría definida.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Material</p>
                      <p className="text-base font-bold text-slate-800">Cartón laminado</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Largo</p>
                      <p className="text-base font-bold text-slate-800">3 metros</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Diámetros</p>
                      <p className="text-base font-bold text-slate-800">15 a 100 cm</p>
                    </div>
                  </div>

                  <div className="mt-6 border border-slate-200 rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Largo (Mts)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Diámetro (Cms)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Grosor (Mm)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso (Kg)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">15</td><td className="px-3 py-2 text-slate-800">3.8</td><td className="px-3 py-2 text-slate-800">2.66</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">20</td><td className="px-3 py-2 text-slate-800">3.8</td><td className="px-3 py-2 text-slate-800">3.58</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">25</td><td className="px-3 py-2 text-slate-800">4.4</td><td className="px-3 py-2 text-slate-800">5.60</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">30</td><td className="px-3 py-2 text-slate-800">4.4</td><td className="px-3 py-2 text-slate-800">6.68</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">35</td><td className="px-3 py-2 text-slate-800">5</td><td className="px-3 py-2 text-slate-800">9.35</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">40</td><td className="px-3 py-2 text-slate-800">5</td><td className="px-3 py-2 text-slate-800">10.51</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">45</td><td className="px-3 py-2 text-slate-800">5</td><td className="px-3 py-2 text-slate-800">15.71</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">50</td><td className="px-3 py-2 text-slate-800">5.7</td><td className="px-3 py-2 text-slate-800">18.47</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">60</td><td className="px-3 py-2 text-slate-800">6.3</td><td className="px-3 py-2 text-slate-800">26.37</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">70</td><td className="px-3 py-2 text-slate-800">8.2</td><td className="px-3 py-2 text-slate-800">36.96</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">80</td><td className="px-3 py-2 text-slate-800">8.2</td><td className="px-3 py-2 text-slate-800">46.99</td></tr>
                        <tr><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">100</td><td className="px-3 py-2 text-slate-800">11</td><td className="px-3 py-2 text-slate-800">58.63</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'capuchon-de-seguridad' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Los capuchones para varilla son accesorios de seguridad diseñados para cubrir las terminaciones laterales de las varillas de acero expuestas, ayudando a reducir el riesgo de golpes, raspones y lesiones ocasionadas por sus salientes en zonas de tránsito de trabajadores.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Fabricados en polietileno con protección contra los rayos UV, cuentan con un diseño interior que favorece una fijación firme al acero y un color de alta visibilidad que permite identificar fácilmente las varillas protegidas.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Material</p>
                      <p className="text-base font-bold text-slate-800">Polietileno</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Protección</p>
                      <p className="text-base font-bold text-slate-800">UV</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Temperatura</p>
                      <p className="text-base font-bold text-slate-800">-5°C a 55°C</p>
                    </div>
                  </div>

                  <div className="mt-6 border border-slate-200 rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Calibre de acero</th>
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Pzas por empaque</th>
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Peso pieza (grs)</th>
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Peso empaque (kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="px-4 py-2 font-bold text-slate-800">RD075</td>
                          <td className="px-4 py-2 text-slate-800">3/8&quot; a 3/4&quot;</td>
                          <td className="px-4 py-2 text-slate-800">1000</td>
                          <td className="px-4 py-2 text-slate-800">13.2</td>
                          <td className="px-4 py-2 text-slate-800">13.200</td>
                        </tr>
                        <tr className="border-b">
                          <td className="px-4 py-2 font-bold text-slate-800">RD100</td>
                          <td className="px-4 py-2 text-slate-800">3/8&quot; a 1&quot;</td>
                          <td className="px-4 py-2 text-slate-800">500</td>
                          <td className="px-4 py-2 text-slate-800">27.6</td>
                          <td className="px-4 py-2 text-slate-800">13.800</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 font-bold text-slate-800">RD150</td>
                          <td className="px-4 py-2 text-slate-800">1&quot; a 1 1/2&quot;</td>
                          <td className="px-4 py-2 text-slate-800">300</td>
                          <td className="px-4 py-2 text-slate-800">34.0</td>
                          <td className="px-4 py-2 text-slate-800">10.200</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'tirante-tipo-mono' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Acero de alto carbón · 1,350 kg de carga · 2,200 kg de resistencia</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Se emplea para la sujeción de cimbra de muros y trabes en que se desee obtener un acabado perfecto, con espesores estrictos, específicamente donde los gruesos totales de cimbrado permanecen constantes.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-6">
                    <strong>Usos:</strong> cada separador de cimbra requiere dos cuñas para completar la sujeción. Nuestro estándar es para gruesos de cimbrado de 23 cm.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mb-3">Ventajas</h4>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Espesores controlados y uniformes.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>No existen fugas de lechada.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>La marca es uniforme, cónica y puede ser resanada fácilmente o integrada a un patrón arquitectónico.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Permiten un mayor reúso de las formas.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Facilitan la obtención de acabados con mayor calidad.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Proveen un uso más eficiente de la mano de obra.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Brinda un acabado arquitectónico más estético.</span></li>
                  </ul>

                  <h4 className="text-base font-bold text-slate-800 mb-3">Especificaciones técnicas</h4>
                  <div className="overflow-hidden rounded-xl border shadow-sm mb-4">
                    <table className="w-full text-sm">
                      <tbody>
                        <tr className="border-b bg-slate-50">
                          <td className="p-3 font-semibold text-slate-700 w-1/3">Material</td>
                          <td className="p-3 text-slate-800">Fabricados con acero de alto carbón 5.8 mm de diámetro</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-3 font-semibold text-slate-700">Tipo de muesca</td>
                          <td className="p-3 text-slate-800">Para quiebre inmediato a 25 mm del extremo angosto del cono</td>
                        </tr>
                        <tr className="border-b bg-slate-50">
                          <td className="p-3 font-semibold text-slate-700">Material del cono</td>
                          <td className="p-3 text-slate-800">Poliestireno rígido (paredes pulidas)</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-3 font-semibold text-slate-700">Capacidad de carga</td>
                          <td className="p-3 text-slate-800">Recomendada de 1,350 kg. Se recomienda utilizar 8 piezas por hoja de triplay como mínimo</td>
                        </tr>
                        <tr className="bg-slate-50">
                          <td className="p-3 font-semibold text-slate-700">Resistencia máxima</td>
                          <td className="p-3 text-slate-800">2,200 kg</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 md:p-4">
                    <p className="text-sm md:text-base text-slate-800"><strong>NOTA:</strong> SOMOS FABRICANTES. Fabricamos medidas específicas.</p>
                  </div>

                  <div className="mt-6 bg-green-50 border border-green-300 rounded-lg p-4 text-center">
                    <p className="text-base font-bold text-slate-800 mb-2">¿Te gustaría ser distribuidor? <a href="https://wa.me/5519538328?text=Hola%2C%20me%20interesa%20ser%20distribuidor%20de%20mo%C3%B1os%20para%20cimbra" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-700 underline">Contactanos!</a></p>
                  </div>
                </div>
              ) : product.slug === 'tubo-para-barra-roscada' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Diámetro 22 mm · Para barra de 5/8&quot; · 2 m y 3 m</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Está diseñado para proteger la barra roscada durante el colado de muros y columnas, evitando que el concreto se adhiera a la barra y permitiendo su recuperación para usos posteriores.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Diámetro interior</p>
                      <p className="text-base font-bold text-slate-800">22 mm</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Compatibilidad</p>
                      <p className="text-base font-bold text-slate-800">Barra 5/8&quot;</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Presentación</p>
                      <p className="text-base font-bold text-slate-800">2 m y 3 m</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Función</p>
                      <p className="text-base font-bold text-slate-800">Protección</p>
                    </div>
                  </div>
                </div>
              ) : product.slug === 'cono-para-cimbra' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Polipropileno · Compatible con barra 5/8&quot; · Reutilizable</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El cono para cimbra es un accesorio diseñado para garantizar un acabado uniforme y de alta calidad en muros y columnas de concreto. Fabricado en polipropileno de alta resistencia, permite mantener el espesor adecuado de la cimbra y proteger la barra durante el proceso de colado.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Se coloca entre la cimbra y la tuerca mariposa con base, cubriendo el extremo del tubo para barra roscada. Gracias a su forma cónica, facilita el desmolde y deja una cavidad limpia y uniforme en la superficie del concreto.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Material</p>
                      <p className="text-base font-bold text-slate-800">Polipropileno</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Compatibilidad</p>
                      <p className="text-base font-bold text-slate-800">Barra 5/8&quot;</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Reutilizable</p>
                      <p className="text-base font-bold text-slate-800">Sí</p>
                    </div>
                  </div>

                  <div className="mt-6 border border-slate-200 rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Piezas por empaque</th>
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Peso pieza (grs)</th>
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Peso empaque (kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="px-4 py-2 font-bold text-slate-800">1,500</td>
                          <td className="px-4 py-2 font-bold text-slate-800">8.1</td>
                          <td className="px-4 py-2 font-bold text-slate-800">12.3</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'cono-para-mono-de-cimbra' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Poliestireno rígido · Complemento de tirantes/moños · Pieza cónica</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Los conos para moño son accesorios auxiliares de geometría cónica utilizados con sistemas compatibles de moños o tirantes para cimbra. Su diseño permite alojar el tirante o accesorio correspondiente y, cuando el diseño lo contempla, facilitar el resane o sellado posterior al descimbrado.
                  </p>
                </div>
              ) : product.slug === 'silleta-h-para-varilla' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Polipropileno / Polietileno · Carga máx. 275 Kg · Varilla hasta 1 1/2&quot;</span>
                  </div>

                  <h3 className="text-base md:text-lg font-bold text-slate-800 mt-4 mb-3">Características de la Silleta H</h3>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-700">
                      <span className="text-blue-600 mt-1">●</span>
                      <span><b>Doble punto de soporte:</b> sobre un eje tiene dos puntos de apoyo para el acero, brindando mayor estabilidad.</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-700">
                      <span className="text-blue-600 mt-1">●</span>
                      <span><b>Acabados aparentes:</b> muy poca superficie de contacto, ideal para acabados visibles de concreto.</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-700">
                      <span className="text-blue-600 mt-1">●</span>
                      <span><b>100% impermeable e inerte:</b> no reacciona con el concreto, garantizando la integridad de la estructura.</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-700">
                      <span className="text-blue-600 mt-1">●</span>
                      <span><b>Inyección de plástico:</b> fabricado bajo proceso de inyección con polipropileno o polietileno y pigmento.</span>
                    </li>
                  </ul>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Especificaciones</h4>
                  <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Recubrimiento de Concreto (cm)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Piezas por Empaque</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Pieza (grs)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Empaque (Kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH100</td><td className="px-3 py-2 text-slate-800">2.5</td><td className="px-3 py-2 text-slate-800">1000</td><td className="px-3 py-2 text-slate-800">11.5</td><td className="px-3 py-2 text-slate-800">11.7</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SH150</td><td className="px-3 py-2 text-slate-800">4.0</td><td className="px-3 py-2 text-slate-800">400</td><td className="px-3 py-2 text-slate-800">21.0</td><td className="px-3 py-2 text-slate-800">8.6</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH200</td><td className="px-3 py-2 text-slate-800">5.0</td><td className="px-3 py-2 text-slate-800">300</td><td className="px-3 py-2 text-slate-800">28.0</td><td className="px-3 py-2 text-slate-800">8.6</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SH250</td><td className="px-3 py-2 text-slate-800">6.5</td><td className="px-3 py-2 text-slate-800">250</td><td className="px-3 py-2 text-slate-800">42.0</td><td className="px-3 py-2 text-slate-800">10.7</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH300</td><td className="px-3 py-2 text-slate-800">7.5</td><td className="px-3 py-2 text-slate-800">225</td><td className="px-3 py-2 text-slate-800">46.0</td><td className="px-3 py-2 text-slate-800">10.5</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SH350</td><td className="px-3 py-2 text-slate-800">9.0</td><td className="px-3 py-2 text-slate-800">200</td><td className="px-3 py-2 text-slate-800">50.0</td><td className="px-3 py-2 text-slate-800">10.2</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH400</td><td className="px-3 py-2 text-slate-800">10.0</td><td className="px-3 py-2 text-slate-800">150</td><td className="px-3 py-2 text-slate-800">65.0</td><td className="px-3 py-2 text-slate-800">9.9</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SH450</td><td className="px-3 py-2 text-slate-800">11.5</td><td className="px-3 py-2 text-slate-800">90</td><td className="px-3 py-2 text-slate-800">67.0</td><td className="px-3 py-2 text-slate-800">6.2</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH500</td><td className="px-3 py-2 text-slate-800">12.5</td><td className="px-3 py-2 text-slate-800">70</td><td className="px-3 py-2 text-slate-800">84.0</td><td className="px-3 py-2 text-slate-800">6.0</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SH550</td><td className="px-3 py-2 text-slate-800">14.0</td><td className="px-3 py-2 text-slate-800">70</td><td className="px-3 py-2 text-slate-800">86.0</td><td className="px-3 py-2 text-slate-800">6.2</td></tr>
                        <tr><td className="px-3 py-2 text-slate-800 font-semibold">SH600</td><td className="px-3 py-2 text-slate-800">15.0</td><td className="px-3 py-2 text-slate-800">70</td><td className="px-3 py-2 text-slate-800">103.0</td><td className="px-3 py-2 text-slate-800">7.4</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'silleta-h-de-4-puntos' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Carga máx. 275 Kg · Varilla hasta 1 1/2&quot; · 4 puntos de apoyo</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Gran diseño y estabilidad, sobre un eje tiene dos puntos de soporte para el acero. Excelente rendimiento en el concreto y agregados gruesos. Superficie de contacto mínima, ideal para acabados aparentes. Se utiliza en todo tipo de losas, trabes y contratrabes, prefabricados, tilt-ups y post-tensados.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Especificaciones</h4>
                  <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Recubrimiento de Concreto (cm)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Piezas por Empaque</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Pieza (grs)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Empaque (Kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH150</td><td className="px-3 py-2 text-slate-800">4.0</td><td className="px-3 py-2 text-slate-800">400</td><td className="px-3 py-2 text-slate-800">19.0</td><td className="px-3 py-2 text-slate-800">7.8</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SH200</td><td className="px-3 py-2 text-slate-800">5.0</td><td className="px-3 py-2 text-slate-800">300</td><td className="px-3 py-2 text-slate-800">24.0</td><td className="px-3 py-2 text-slate-800">7.4</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH250</td><td className="px-3 py-2 text-slate-800">6.5</td><td className="px-3 py-2 text-slate-800">250</td><td className="px-3 py-2 text-slate-800">29.0</td><td className="px-3 py-2 text-slate-800">7.4</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SH300</td><td className="px-3 py-2 text-slate-800">7.5</td><td className="px-3 py-2 text-slate-800">225</td><td className="px-3 py-2 text-slate-800">43.0</td><td className="px-3 py-2 text-slate-800">9.9</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SH350</td><td className="px-3 py-2 text-slate-800">9.0</td><td className="px-3 py-2 text-slate-800">200</td><td className="px-3 py-2 text-slate-800">47.0</td><td className="px-3 py-2 text-slate-800">9.6</td></tr>
                        <tr><td className="px-3 py-2 text-slate-800 font-semibold">SH400</td><td className="px-3 py-2 text-slate-800">10.0</td><td className="px-3 py-2 text-slate-800">150</td><td className="px-3 py-2 text-slate-800">51.5</td><td className="px-3 py-2 text-slate-800">7.9</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'silleta-f' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Carga máx. 250 Kg · Varilla hasta 3/4&quot; · Recubrimiento 2.0 y 2.5 cm</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Es un separador multifuncional diseñado para brindar estabilidad y precisión en el armado de estructuras de concreto. Gracias a su amplia base, ofrece un excelente apoyo en superficies firmes o poco compactadas, evitando desplazamientos durante el colado. Cuenta con dos alturas de recubrimiento (2.0 cm y 2.5 cm) en una misma pieza, lo que lo convierte en una solución práctica y versátil para todo tipo de losas, colados en sitio, trabes y contratrabes.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Especificaciones</h4>
                  <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Calibre de Acero</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Piezas por Empaque</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Pieza (Grs)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Empaque (Kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td className="px-3 py-2 text-slate-800 font-semibold">SF100</td><td className="px-3 py-2 text-slate-800">2 Y 2.5</td><td className="px-3 py-2 text-slate-800">1500</td><td className="px-3 py-2 text-slate-800">5.5</td><td className="px-3 py-2 text-slate-800">8.5</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'tubo-cimbra3-mts-redondo' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Cartón laminado · 3 metros de alto · 15 a 100 cm de diámetro</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El sonotubo para cimbra es un molde cilíndrico fabricado con capas de cartón laminado, diseñado para facilitar el colado de columnas circulares de concreto u hormigón armado. Es una alternativa práctica y eficiente a los sistemas tradicionales de cimbra de madera o metal, ya que simplifica la instalación, optimiza los tiempos de trabajo y contribuye a reducir los costos de construcción.
                  </p>
                  <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-4 rounded-r-lg">
                    <p className="text-sm md:text-base text-amber-900 font-bold">
                      Todos nuestros sonotubos disponibles miden 3 metros de alto.
                    </p>
                  </div>

                  <h4 className="text-base font-bold text-slate-800 mb-3">Ventajas del sonotubo</h4>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Ahorro en costos: reduce gastos de fabricación, instalación y retiro de cimbras tradicionales.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Mayor eficiencia en obra: agiliza la preparación de columnas circulares.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Fácil instalación: su diseño facilita la colocación y preparación del molde.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Acabado uniforme: superficies circulares regulares sin trabajos correctivos.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Diseño ligero y práctico: fácil manipulación y traslado en obra.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Variedad de medidas: diámetros de 15 a 100 cm.</span></li>
                  </ul>

                  <div className="mt-6 border border-slate-200 rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Largo (Mts)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Diámetro (Cms)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Grosor (Mm)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso (Kg)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">15</td><td className="px-3 py-2 text-slate-800">3.8</td><td className="px-3 py-2 text-slate-800">2.66</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">20</td><td className="px-3 py-2 text-slate-800">3.8</td><td className="px-3 py-2 text-slate-800">3.58</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">25</td><td className="px-3 py-2 text-slate-800">4.4</td><td className="px-3 py-2 text-slate-800">5.60</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">30</td><td className="px-3 py-2 text-slate-800">4.4</td><td className="px-3 py-2 text-slate-800">6.68</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">35</td><td className="px-3 py-2 text-slate-800">5</td><td className="px-3 py-2 text-slate-800">9.35</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">40</td><td className="px-3 py-2 text-slate-800">5</td><td className="px-3 py-2 text-slate-800">10.51</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">45</td><td className="px-3 py-2 text-slate-800">5</td><td className="px-3 py-2 text-slate-800">15.71</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">50</td><td className="px-3 py-2 text-slate-800">5.7</td><td className="px-3 py-2 text-slate-800">18.47</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">60</td><td className="px-3 py-2 text-slate-800">6.3</td><td className="px-3 py-2 text-slate-800">26.37</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">70</td><td className="px-3 py-2 text-slate-800">8.2</td><td className="px-3 py-2 text-slate-800">36.96</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">80</td><td className="px-3 py-2 text-slate-800">8.2</td><td className="px-3 py-2 text-slate-800">46.99</td></tr>
                        <tr><td className="px-3 py-2 text-slate-800">3</td><td className="px-3 py-2 text-slate-800">100</td><td className="px-3 py-2 text-slate-800">11</td><td className="px-3 py-2 text-slate-800">58.63</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'capuchon-de-seguridad' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Polietileno · Protección UV · -5°C a 55°C</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Los capuchones para varilla son accesorios de seguridad diseñados para cubrir las terminaciones laterales de las varillas de acero expuestas, ayudando a reducir el riesgo de golpes, raspones y lesiones ocasionadas por sus salientes en zonas de tránsito de trabajadores.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Fabricados en polietileno con protección contra los rayos UV, cuentan con un diseño interior que favorece una fijación firme al acero y un color de alta visibilidad que permite identificar fácilmente las varillas protegidas. Son una solución práctica y durable para reforzar las medidas de seguridad en obras de construcción.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mb-3">Características y beneficios</h4>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Mayor seguridad en obra: ayudan a reducir el riesgo de golpes y raspones.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Alta visibilidad: su color llamativo facilita la identificación de las varillas protegidas.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Fijación firme: su diseño con venas internas favorece el ajuste al acero.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Material resistente: fabricados en polietileno con protección UV.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Resistencia a condiciones climáticas: de -5°C a 55°C.</span></li>
                    <li className="flex items-start gap-2 text-sm md:text-base text-slate-800"><span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span><span>Reutilizables siempre que conserven su forma y ajuste adecuado.</span></li>
                  </ul>

                  <div className="mt-6 border border-slate-200 rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Calibre de acero</th>
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Pzas por empaque</th>
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Peso pieza (grs)</th>
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">Peso empaque (kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="px-4 py-2 font-bold text-slate-800">RD075</td>
                          <td className="px-4 py-2 text-slate-800">3/8&quot; a 3/4&quot;</td>
                          <td className="px-4 py-2 text-slate-800">1000</td>
                          <td className="px-4 py-2 text-slate-800">13.2</td>
                          <td className="px-4 py-2 text-slate-800">13.200</td>
                        </tr>
                        <tr className="border-b">
                          <td className="px-4 py-2 font-bold text-slate-800">RD100</td>
                          <td className="px-4 py-2 text-slate-800">3/8&quot; a 1&quot;</td>
                          <td className="px-4 py-2 text-slate-800">500</td>
                          <td className="px-4 py-2 text-slate-800">27.6</td>
                          <td className="px-4 py-2 text-slate-800">13.800</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 font-bold text-slate-800">RD150</td>
                          <td className="px-4 py-2 text-slate-800">1&quot; a 1 1/2&quot;</td>
                          <td className="px-4 py-2 text-slate-800">300</td>
                          <td className="px-4 py-2 text-slate-800">34.0</td>
                          <td className="px-4 py-2 text-slate-800">10.200</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 md:p-4 mt-4">
                    <p className="text-sm md:text-base text-slate-800"><strong>NOTA:</strong> No están diseñados para protección contra impactos severos ni para las salientes verticales de las varillas expuestas. Su uso no sustituye otras medidas de seguridad en obra.</p>
                  </div>
                </div>
              ) : product.slug === 'tuerca-mariposa-con-base' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Acero forjado · Para barra de 5/8&quot; · 22,000 lb</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Tuerca mariposa con base para barra roscada de 5/8&quot;, fabricada en acero de alta resistencia y forjada en una sola pieza. Su base integrada proporciona una mayor superficie de apoyo para ayudar a distribuir las cargas sobre la cimbra, permitiendo un ajuste firme y seguro durante la instalación.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Compatibilidad</p>
                      <p className="text-base font-bold text-slate-800">5/8&quot;</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Material</p>
                      <p className="text-base font-bold text-slate-800">Acero forjado</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Resistencia</p>
                      <p className="text-base font-bold text-slate-800">22,000 lb</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Tipo</p>
                      <p className="text-base font-bold text-slate-800">Reutilizable</p>
                    </div>
                  </div>
                </div>
              ) : product.slug === 'barra-roscada-2' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Cold Rolled · Diámetro 5/8&quot; · Tramos de 6 m</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Barra cold roll de alta resistencia, fabricada por rolado en frío (COLD ROLLED) en diámetro de 5/8&quot; con hilo de alta resistencia (cuerda rápida), para usarse como separador y soporte de cimbra de muros y columnas. Se utiliza para fijar moldes o cimbras de elementos de concreto de gran volumen.
                  </p>

                  {/* Datos tecnicos rapidos */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Diámetro</p>
                      <p className="text-base font-bold text-slate-800">5/8&quot;</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Longitud</p>
                      <p className="text-base font-bold text-slate-800">6 m</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Carga máxima</p>
                      <p className="text-base font-bold text-slate-800">14,950 kgf</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Esfuerzo máximo</p>
                      <p className="text-base font-bold text-slate-800">7,550 kgf/cm²</p>
                    </div>
                  </div>

                  {/* Cortes a la medida */}
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 md:p-5">
                    <h4 className="text-base md:text-lg font-bold text-blue-800 mb-2">Cortes a cualquier medida</h4>
                    <p className="text-sm md:text-base text-slate-700">
                      En DFAC cortamos la barra roscada para cimbra <strong>a la medida que necesites</strong>. El tramo estándar es de 6 m, pero lo modulamos según los requerimientos de tu obra, sin costo de desperdicio por tramos que no vas a usar. Solicita tu medida al cotizar.
                    </p>
                  </div>
                </div>
              ) : product.slug === 'base-estabilizadora' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-6">
                    La base estabilizadora para pie derecho (tripié) es un accesorio diseñado para proporcionar mayor estabilidad y soporte a los pies derechos (puntales) utilizados en sistemas de cimbra. Gracias a su diseño, facilita el armado de estructuras de soporte y contribuye a reducir movimientos o desplazamientos del pie derecho, permitiendo trabajar con una estructura más estable.
                  </p>
                  <h4 className="text-base font-bold text-slate-800 mb-3">Ventajas</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span>
                      <p className="text-sm text-slate-700"><strong>Mayor estabilidad:</strong> ayuda a mantener firme el pie derecho durante la instalación.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span>
                      <p className="text-sm text-slate-700"><strong>Fácil colocación:</strong> su diseño permite integrarla de manera práctica al sistema de soporte.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span>
                      <p className="text-sm text-slate-700"><strong>Mejor organización del sistema de cimbra:</strong> contribuye a mantener los elementos correctamente posicionados.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span>
                      <p className="text-sm text-slate-700"><strong>Reutilizable:</strong> puede utilizarse en diferentes proyectos, dependiendo de las condiciones y especificaciones del sistema.</p>
                    </div>
                  </div>
                </div>
              ) : product.slug === 'puntal-metalico-extensible-italiano' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Acero S235JRH · Certificación Europea · Anti-Cizallamiento</span>
                  </div>
                  <CertificacionDIN />
                  <p className="text-sm md:text-base text-slate-800 mb-6">
                    Puntal metálico extensible italiano fabricado con acero de alta resistencia S235JRH, con certificación europea UNI EN 729-2: 1996. Diseñado con sistema anti-cizallamiento y placas de distribución reforzadas para una óptima distribución de la carga.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mb-3">Medidas Disponibles:</h4>
                  <div className="overflow-hidden rounded-xl border shadow-sm mb-6">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="text-left p-3">Modelo</th>
                          <th className="text-left p-3">Altura Máx.</th>
                          <th className="text-left p-3">Carga Máx.</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="p-3 font-medium">Ligero 1.80–3.00</td>
                          <td className="p-3">300 cm</td>
                          <td className="p-3">2,638.98 kg</td>
                        </tr>
                        <tr className="border-b bg-slate-50">
                          <td className="p-3 font-medium">Ligero 2.20–4.00</td>
                          <td className="p-3">400 cm</td>
                          <td className="p-3">2,312.68 kg</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-3 font-medium">B40 2.31–4.00 (Reforzado)</td>
                          <td className="p-3">400 cm</td>
                          <td className="p-3">3,059.15 kg</td>
                        </tr>
                        <tr className="bg-slate-50">
                          <td className="p-3 font-medium">B50 2.80–5.00 (Extra Fuerte)</td>
                          <td className="p-3">500 cm</td>
                          <td className="p-3">2,518 kg</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'torre-iluminacion-lux-s11' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">6 LED de 80W c/u · 3,600 m² · Altura máx. 4.5 m</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Torre de iluminación compacta y potente, equipada con 6 lámparas LED de 80W cada una. Diseñada para iluminar grandes áreas de trabajo en obras de construcción, mantenimiento vial y eventos, con una cobertura de hasta 3,600 m² y una altura máxima de 4.5 metros.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Lámparas</p>
                      <p className="text-base font-bold text-slate-800">6 LED × 80W</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Cobertura</p>
                      <p className="text-base font-bold text-slate-800">3,600 m²</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Altura máx.</p>
                      <p className="text-base font-bold text-slate-800">4.5 m</p>
                    </div>
                  </div>
                </div>
              ) : product.slug === 'torre-iluminacion-luxm11' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">4 LED 240W · 176,000 lm · Generador diésel 5.5 kVA</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Torre de iluminación de máxima potencia con generador diésel integrado de 5.5 kVA. Equipada con 4 lámparas LED de 240W que producen 176,000 lúmenes, cubriendo hasta 9,300 m² con una altura de mástil de 8.5 metros. Remolcable y con rotación de 360°.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Lámparas</p>
                      <p className="text-base font-bold text-slate-800">4 LED × 240W</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Lúmenes</p>
                      <p className="text-base font-bold text-slate-800">176,000 lm</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Cobertura</p>
                      <p className="text-base font-bold text-slate-800">9,300 m²</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Altura máx.</p>
                      <p className="text-base font-bold text-slate-800">8.5 m</p>
                    </div>
                  </div>
                </div>
              ) : product.slug === 'torre-iluminacion-bone' ? (
                <div className="product-description font-sans">
                  <div className="bg-green-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">100% Baterías de Litio · Cero Emisiones · Plug &amp; Play</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Torre de iluminación 100% eléctrica con baterías de litio LiFePO4. Equipada con 4 lámparas LED de 160W que producen 88,000 lúmenes, cubriendo hasta 2,650 m² con una altura de mástil de 7 metros. Cero emisiones, silenciosa y con sistema Plug &amp; Play.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Lámparas</p>
                      <p className="text-base font-bold text-slate-800">4 LED × 160W</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Lúmenes</p>
                      <p className="text-base font-bold text-slate-800">88,000 lm</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Cobertura</p>
                      <p className="text-base font-bold text-slate-800">2,650 m²</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Autonomía</p>
                      <p className="text-base font-bold text-slate-800">36 horas</p>
                    </div>
                  </div>
                </div>
              ) : product.slug === 'cabezal-para-puntal' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Acero galvanizado · 4 vías · Compatible con vigas H20</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El cabezal para puntal es un accesorio fabricado en acero galvanizado, diseñado para facilitar el apoyo, posicionamiento y estabilización de vigas de madera H20 sobre puntales metálicos telescópicos. Su diseño permite colocar una o dos vigas, facilitando diferentes configuraciones de apoyo de acuerdo con las necesidades del sistema de cimbrado.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Material</p>
                      <p className="text-base font-bold text-slate-800">Acero Galvanizado</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Configuración</p>
                      <p className="text-base font-bold text-slate-800">4 Vías</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Compatible</p>
                      <p className="text-base font-bold text-slate-800">Vigas H20</p>
                    </div>
                  </div>
                </div>
              ) : product.slug === 'tirante-tipo-mono-con-rondana' ? (
                <div className="product-description font-sans">
                  <div className="bg-blue-600 inline-block px-4 py-2 mb-4 text-center rounded">
                    <span className="text-sm md:text-base text-white font-medium">Acero F11 · Rondana de neopreno · 2,200 kg de resistencia</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Moños (tirantes) para cimbra con rondana de neopreno con la más confiable calidad en fabricación. Los moños están elaborados con acero F11 de alto carbón, con una rondana plástica (rondana de neopreno) que sirve como <strong>sellador en muros expuestos a la humedad como albercas, cisternas, tanques, etc.</strong>
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-6">
                    Cuentan con una resistencia de 2,200 kg/m², además de conos de poliestireno anti-adherente al concreto y un par de muescas de quiebre inmediato para eliminar el material sobrante al momento de retirar la cimbra. Su cavidad permite su fácil extracción después de haber retirado las formas.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mb-3">Especificaciones técnicas</h4>
                  <div className="overflow-hidden rounded-xl border shadow-sm mb-4">
                    <table className="w-full text-sm">
                      <tbody>
                        <tr className="border-b bg-slate-50">
                          <td className="p-3 font-semibold text-slate-700 w-1/3">Material</td>
                          <td className="p-3 text-slate-800">Fabricados con acero de alto carbón 5.8 mm de diámetro</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-3 font-semibold text-slate-700">Tipo de muesca</td>
                          <td className="p-3 text-slate-800">Para quiebre inmediato a 25 mm del extremo angosto del cono</td>
                        </tr>
                        <tr className="border-b bg-slate-50">
                          <td className="p-3 font-semibold text-slate-700">Material del cono</td>
                          <td className="p-3 text-slate-800">Poliestireno rígido (paredes pulidas)</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-3 font-semibold text-slate-700">Capacidad de carga</td>
                          <td className="p-3 text-slate-800">Recomendada de 1,350 kg. Se recomienda utilizar 8 piezas por hoja de triplay como mínimo</td>
                        </tr>
                        <tr className="bg-slate-50">
                          <td className="p-3 font-semibold text-slate-700">Resistencia máxima</td>
                          <td className="p-3 text-slate-800">2,200 kg</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border-2 border-blue-600 bg-gradient-to-br from-blue-600 to-blue-700 p-4 md:p-5 mb-4 shadow-lg">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base md:text-lg font-bold text-white mb-1">Disponibilidad y Tiempos de Entrega</h4>
                        <p className="text-sm md:text-base text-blue-50 leading-relaxed">
                          ¿Necesitas medidas específicas? No esperes semanas. Contamos con un <strong className="text-white">servicio de fabricación acelerada</strong> con entregas a partir de las <strong className="text-white">24 a 72 horas</strong>. Para medidas estándar (10 a 40 cm), garantizamos entrega inmediata según existencias.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 md:p-4">
                    <p className="text-sm md:text-base text-slate-800"><strong>NOTA:</strong> SOMOS FABRICANTES. Fabricamos medidas específicas.</p>
                  </div>

                  <div className="mt-6 bg-green-50 border border-green-300 rounded-lg p-4 text-center">
                    <p className="text-base font-bold text-slate-800 mb-2">¿Te gustaría ser distribuidor? <a href="https://wa.me/5519538328?text=Hola%2C%20me%20interesa%20ser%20distribuidor%20de%20mo%C3%B1os%20con%20rondana%20para%20cimbra" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-700 underline">Contactanos!</a></p>
                  </div>
                </div>
              ) : product.slug === 'silleta-piramidal' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Separador fuerte y económico, con amplia base que le proporciona gran estabilidad. Sistema de sujeción fuerte y versátil.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Carga máxima</p>
                      <p className="text-base font-bold text-slate-800">250 Kg</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Calibre de acero</p>
                      <p className="text-base font-bold text-slate-800">Varilla y malla hasta 1/2&quot;</p>
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-slate-800 mb-3">Aplicaciones</h4>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Para calzar armados y las contratrabes en todo tipo de losas de cimentación. Es importante que las silletas estén distribuidas correctamente máximo 75 cm de distancia traslapándolas.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Especificaciones</h4>
                  <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Recubrimiento de Concreto (cm)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Piezas por Empaque</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Pieza (grs)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Empaque (Kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SP125</td><td className="px-3 py-2 text-slate-800">3.0</td><td className="px-3 py-2 text-slate-800">1000</td><td className="px-3 py-2 text-slate-800">12.0</td><td className="px-3 py-2 text-slate-800">12.2</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SP200</td><td className="px-3 py-2 text-slate-800">5.0</td><td className="px-3 py-2 text-slate-800">600</td><td className="px-3 py-2 text-slate-800">16.5</td><td className="px-3 py-2 text-slate-800">8.4</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SP250</td><td className="px-3 py-2 text-slate-800">6.5</td><td className="px-3 py-2 text-slate-800">400</td><td className="px-3 py-2 text-slate-800">20.0</td><td className="px-3 py-2 text-slate-800">8.2</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SP300</td><td className="px-3 py-2 text-slate-800">7.5</td><td className="px-3 py-2 text-slate-800">350</td><td className="px-3 py-2 text-slate-800">25.0</td><td className="px-3 py-2 text-slate-800">8.9</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SP350</td><td className="px-3 py-2 text-slate-800">9.0</td><td className="px-3 py-2 text-slate-800">300</td><td className="px-3 py-2 text-slate-800">28.0</td><td className="px-3 py-2 text-slate-800">8.6</td></tr>
                        <tr><td className="px-3 py-2 text-slate-800 font-semibold">SP450</td><td className="px-3 py-2 text-slate-800">11.0</td><td className="px-3 py-2 text-slate-800">200</td><td className="px-3 py-2 text-slate-800">43.0</td><td className="px-3 py-2 text-slate-800">8.8</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'silleta-de-entrepiso' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Separador fuerte, con mínima superficie de contacto, ideal para acabados aparentes. Sistema de sujeción fuerte y versátil.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Carga máxima</p>
                      <p className="text-base font-bold text-slate-800">250 Kg</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Calibre de acero</p>
                      <p className="text-base font-bold text-slate-800">Varilla y malla hasta 1/2&quot;</p>
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-slate-800 mb-3">Aplicaciones</h4>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Para calzar armados y las contratrabes en todo tipo de losas de cimentación. Es importante que las silletas estén distribuidas correctamente cada 60 cm de distancia traslapándolas.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Especificaciones</h4>
                  <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Recubrimiento de Concreto (cm)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Piezas por Empaque</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Pieza (grs)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Empaque (Kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SE075</td><td className="px-3 py-2 text-slate-800">1.9</td><td className="px-3 py-2 text-slate-800">2000</td><td className="px-3 py-2 text-slate-800">7.5</td><td className="px-3 py-2 text-slate-800">15.2</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SE100</td><td className="px-3 py-2 text-slate-800">2.5</td><td className="px-3 py-2 text-slate-800">1500</td><td className="px-3 py-2 text-slate-800">9.0</td><td className="px-3 py-2 text-slate-800">13.7</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SE150</td><td className="px-3 py-2 text-slate-800">4.0</td><td className="px-3 py-2 text-slate-800">900</td><td className="px-3 py-2 text-slate-800">14.8</td><td className="px-3 py-2 text-slate-800">13.5</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SE200</td><td className="px-3 py-2 text-slate-800">5.0</td><td className="px-3 py-2 text-slate-800">700</td><td className="px-3 py-2 text-slate-800">17</td><td className="px-3 py-2 text-slate-800">12.1</td></tr>
                        <tr><td className="px-3 py-2 text-slate-800 font-semibold">SE250</td><td className="px-3 py-2 text-slate-800">6.5</td><td className="px-3 py-2 text-slate-800">450</td><td className="px-3 py-2 text-slate-800">18.7</td><td className="px-3 py-2 text-slate-800">8.6</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'cilindro-para-malla' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Separador vertical económico y de fácil instalación. Amplia base para utilizarse sobre las superficies suaves o poco compactadas.
                  </p>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Para un funcionamiento ideal debe colocarse la silleta en los cruces de la malla, observando al instalarlas que el alambre inferior de la malla quede insertado en los broches más profundos y el alambre superior en los broches más altos de la silleta.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Carga máxima</p>
                      <p className="text-base font-bold text-slate-800">250 Kg</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Malla</p>
                      <p className="text-base font-bold text-slate-800">4 a 10</p>
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-slate-800 mb-3">Aplicaciones</h4>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Losas o capas de compresión de 4 a 6 cm de espesor reforzadas con malla, sobre casetón de poliestireno, bovedilla o losa acero.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Especificaciones</h4>
                  <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Recubrimiento de Concreto (cm)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Piezas por Empaque</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Pieza (grs)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Empaque (Kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">CM060</td><td className="px-3 py-2 text-slate-800">1.5</td><td className="px-3 py-2 text-slate-800">700</td><td className="px-3 py-2 text-slate-800">9.8</td><td className="px-3 py-2 text-slate-800">7.1</td></tr>
                        <tr className="bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">CM100</td><td className="px-3 py-2 text-slate-800">2.5</td><td className="px-3 py-2 text-slate-800">500</td><td className="px-3 py-2 text-slate-800">11.8</td><td className="px-3 py-2 text-slate-800">6.1</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'silleta-para-malla' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Separador económico fuerte y versátil. Diseñado para losas de cimentación, con base circular que le proporciona estabilidad y apoyo.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Carga máxima</p>
                      <p className="text-base font-bold text-slate-800">250 Kg</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Malla</p>
                      <p className="text-base font-bold text-slate-800">1 a 10</p>
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-slate-800 mb-3">Aplicaciones</h4>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Armados de malla electrosoldada en losas de cimentación. Para calzar los armados en todo tipo de losas de cimentación.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Especificaciones</h4>
                  <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Recubrimiento de Concreto (cm)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Piezas por Empaque</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Pieza (grs)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Empaque (Kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SM100</td><td className="px-3 py-2 text-slate-800">2.5</td><td className="px-3 py-2 text-slate-800">600</td><td className="px-3 py-2 text-slate-800">9.8</td><td className="px-3 py-2 text-slate-800">6</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SM200</td><td className="px-3 py-2 text-slate-800">5.0</td><td className="px-3 py-2 text-slate-800">225</td><td className="px-3 py-2 text-slate-800">17.5</td><td className="px-3 py-2 text-slate-800">4.1</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SM250</td><td className="px-3 py-2 text-slate-800">6.5</td><td className="px-3 py-2 text-slate-800">175</td><td className="px-3 py-2 text-slate-800">29.0</td><td className="px-3 py-2 text-slate-800">5.3</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SM300</td><td className="px-3 py-2 text-slate-800">7.5</td><td className="px-3 py-2 text-slate-800">150</td><td className="px-3 py-2 text-slate-800">28.0</td><td className="px-3 py-2 text-slate-800">4.4</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SM350</td><td className="px-3 py-2 text-slate-800">9.0</td><td className="px-3 py-2 text-slate-800">125</td><td className="px-3 py-2 text-slate-800">40.0</td><td className="px-3 py-2 text-slate-800">5.2</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SM400</td><td className="px-3 py-2 text-slate-800">10.0</td><td className="px-3 py-2 text-slate-800">90</td><td className="px-3 py-2 text-slate-800">53.5</td><td className="px-3 py-2 text-slate-800">5.0</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SM475</td><td className="px-3 py-2 text-slate-800">12.0</td><td className="px-3 py-2 text-slate-800">85</td><td className="px-3 py-2 text-slate-800">61.0</td><td className="px-3 py-2 text-slate-800">4.8</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SM500</td><td className="px-3 py-2 text-slate-800">13.0</td><td className="px-3 py-2 text-slate-800">60</td><td className="px-3 py-2 text-slate-800">75.5</td><td className="px-3 py-2 text-slate-800">4.7</td></tr>
                        <tr><td className="px-3 py-2 text-slate-800 font-semibold">SM600</td><td className="px-3 py-2 text-slate-800">15.0</td><td className="px-3 py-2 text-slate-800">50</td><td className="px-3 py-2 text-slate-800">89.0</td><td className="px-3 py-2 text-slate-800">4.6</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'silleta-flexible-para-malla' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Separador innovador diseñado especialmente para su colocación sobre casetones de poliestireno. Su base flexible proporciona estabilidad y resistencia, permitiendo que los trabajadores transiten sobre la malla sin que la silleta se deforme ni se incruste en el poliestireno.
                  </p>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Su sistema de sujeción garantiza que la malla permanezca en la posición correcta durante el proceso de colado. Además, su diseño estructural facilita el flujo y la continuidad del concreto, favoreciendo una distribución uniforme.
                  </p>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Aunque está especialmente diseñado para utilizarse sobre casetones de poliestireno, también es adecuado para separar y mantener la malla electrosoldada en cualquier tipo de losa de compresión.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Carga máxima</p>
                      <p className="text-base font-bold text-slate-800">300 Kg</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Carga máxima sobre casetón de poliestireno densidad 12</p>
                      <p className="text-base font-bold text-slate-800">150 Kg</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Calibre de acero compatible</p>
                      <p className="text-base font-bold text-slate-800">Mallas del calibre 4 al 10</p>
                    </div>
                  </div>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Especificaciones</h4>
                  <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Calibre de Acero</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Piezas por Empaque</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Pieza (grs)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Empaque (Kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SFM060</td><td className="px-3 py-2 text-slate-800">1.5</td><td className="px-3 py-2 text-slate-800">500</td><td className="px-3 py-2 text-slate-800">12.9</td><td className="px-3 py-2 text-slate-800">6.6</td></tr>
                        <tr className="bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SFM100</td><td className="px-3 py-2 text-slate-800">2.5</td><td className="px-3 py-2 text-slate-800">350</td><td className="px-3 py-2 text-slate-800">15.5</td><td className="px-3 py-2 text-slate-800">5.6</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'silleta-de-entrepiso-para-malla' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Separador diseñado para losas de entrepiso y azotea, con poca superficie de contacto.
                  </p>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Para un funcionamiento ideal debe colocarse la silleta en los cruces de la malla, observando al instalarlas que el alambre inferior de la malla quede insertado en los broches más profundos y el alambre superior en los broches más altos de la silleta.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Carga máxima</p>
                      <p className="text-base font-bold text-slate-800">250 Kg</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Malla</p>
                      <p className="text-base font-bold text-slate-800">1 a 10</p>
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-slate-800 mb-3">Aplicaciones</h4>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Armados de malla electrosoldada en losas voladas. Es importante que las silletas estén distribuidas correctamente cada 60 cm de distancia traslapándolas.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Especificaciones</h4>
                  <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Recubrimiento de Concreto (cm)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Piezas por Empaque</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Pieza (grs)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Empaque (Kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SME100</td><td className="px-3 py-2 text-slate-800">2.5</td><td className="px-3 py-2 text-slate-800">600</td><td className="px-3 py-2 text-slate-800">9.8</td><td className="px-3 py-2 text-slate-800">6</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SME200</td><td className="px-3 py-2 text-slate-800">5.0</td><td className="px-3 py-2 text-slate-800">225</td><td className="px-3 py-2 text-slate-800">17.5</td><td className="px-3 py-2 text-slate-800">4.1</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">SME250</td><td className="px-3 py-2 text-slate-800">6.5</td><td className="px-3 py-2 text-slate-800">175</td><td className="px-3 py-2 text-slate-800">29.0</td><td className="px-3 py-2 text-slate-800">5.3</td></tr>
                        <tr className="bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">SME300</td><td className="px-3 py-2 text-slate-800">7.5</td><td className="px-3 py-2 text-slate-800">150</td><td className="px-3 py-2 text-slate-800">28.0</td><td className="px-3 py-2 text-slate-800">4.4</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'disco-separador' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Diseñado para separar lateralmente el acero de refuerzo. Ideal para acabados aparentes. Tiene un doble broche que funciona tanto para mallas como para varillas, manteniéndolas al centro del separador.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-slate-500 mb-1">Resistencia a la carga</p>
                      <p className="text-base font-bold text-slate-800">100 Kg</p>
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-slate-800 mb-3">Aplicaciones</h4>
                  <p className="text-sm md:text-base text-slate-700 mb-3">
                    Múltiples aplicaciones: muros con uno o dos armados, columnas, trabes, contratrabes y prefabricados.
                  </p>
                  <p className="text-sm md:text-base text-slate-700 mb-3">
                    Su instalación es muy sencilla: al introducirlo en el acero lo sujetará con fuerza, permitiendo la colocación de la cimbra sin perder su posición de funcionamiento.
                  </p>
                  <p className="text-sm md:text-base text-slate-700 mb-3">
                    Es importante que los discos estén colocados correctamente cada 60 a 75 cm de distancia, traslapándose. Para separar columnas deberán colocarse simultáneamente en caras opuestas, alternando en las cuatro caras del armado. En columnas circulares se distribuyen los discos por hiladas a través del diámetro total del armado.
                  </p>
                  <p className="text-sm md:text-base text-slate-700 mb-3">
                    En muros con doble armado se deberán colocar dos piezas paralelas en ambos lados del armado.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Especificaciones</h4>
                  <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Recubrimiento de Concreto (cm)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Calibre de Acero</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Piezas por Empaque</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Pieza (grs)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Empaque (Kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">DS075</td><td className="px-3 py-2 text-slate-800">2.0</td><td className="px-3 py-2 text-slate-800 whitespace-nowrap">1/8 hasta 3/8&quot;</td><td className="px-3 py-2 text-slate-800">2000</td><td className="px-3 py-2 text-slate-800">6.5</td><td className="px-3 py-2 text-slate-800">13.2</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">DS100</td><td className="px-3 py-2 text-slate-800">2.5</td><td className="px-3 py-2 text-slate-800 whitespace-nowrap">1/8 hasta 1/2&quot;</td><td className="px-3 py-2 text-slate-800">1000</td><td className="px-3 py-2 text-slate-800">11</td><td className="px-3 py-2 text-slate-800">11.2</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">DS125</td><td className="px-3 py-2 text-slate-800">3.0</td><td className="px-3 py-2 text-slate-800 whitespace-nowrap">1/8 hasta 1/2&quot;</td><td className="px-3 py-2 text-slate-800">700</td><td className="px-3 py-2 text-slate-800">18</td><td className="px-3 py-2 text-slate-800">12.8</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">DS150</td><td className="px-3 py-2 text-slate-800">4.0</td><td className="px-3 py-2 text-slate-800 whitespace-nowrap">1/8 hasta 1/2&quot;</td><td className="px-3 py-2 text-slate-800">500</td><td className="px-3 py-2 text-slate-800">19</td><td className="px-3 py-2 text-slate-800">9.7</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">DS175</td><td className="px-3 py-2 text-slate-800">4.5</td><td className="px-3 py-2 text-slate-800 whitespace-nowrap">1/8 hasta 5/16&quot;</td><td className="px-3 py-2 text-slate-800">450</td><td className="px-3 py-2 text-slate-800">16</td><td className="px-3 py-2 text-slate-800">7.4</td></tr>
                        <tr className="border-b bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">DS200</td><td className="px-3 py-2 text-slate-800">5.0</td><td className="px-3 py-2 text-slate-800 whitespace-nowrap">1/8 hasta 5/8&quot;</td><td className="px-3 py-2 text-slate-800">250</td><td className="px-3 py-2 text-slate-800">24</td><td className="px-3 py-2 text-slate-800">6.2</td></tr>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">DS250</td><td className="px-3 py-2 text-slate-800">6.5</td><td className="px-3 py-2 text-slate-800 whitespace-nowrap">3/8 hasta 1&quot;</td><td className="px-3 py-2 text-slate-800">150</td><td className="px-3 py-2 text-slate-800">57</td><td className="px-3 py-2 text-slate-800">8.7</td></tr>
                        <tr className="bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">DS300</td><td className="px-3 py-2 text-slate-800">7.5</td><td className="px-3 py-2 text-slate-800 whitespace-nowrap">3/8 hasta 1&quot;</td><td className="px-3 py-2 text-slate-800">100</td><td className="px-3 py-2 text-slate-800">75</td><td className="px-3 py-2 text-slate-800">7.7</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'disco-para-pila' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Separador lateral muy fuerte, resistente al impacto, utilizado en pilas pesadas de grandes dimensiones y en muros Milán o de contención. Se colocan al momento de ir introduciendo la estructura metálica en la perforación, facilitando el armado de la columna. Ideal en ambientes corrosivos.
                  </p>
                  <h4 className="text-base font-bold text-slate-800 mb-3">Aplicaciones</h4>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Cimentaciones profundas para pilas y muros de contención.
                  </p>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Este separador aporta precisión, resistencia y soporte en los procesos constructivos más exigentes. Su diseño robusto permite trabajar con armados de varilla pesada, asegurando que el acero mantenga la distancia correcta respecto a las paredes de la excavación durante el descenso del armado y el colado.
                  </p>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Su geometría tipo disco permite que el armado de acero se deslice suavemente por la perforación o cimbra, garantizando un recubrimiento uniforme en toda la circunferencia del elemento.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                      <p className="text-xs text-slate-500 mb-1">Capacidad de carga</p>
                      <p className="text-sm font-bold text-slate-800">Alta resistencia (diseñado para armados de acero pesados)</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                      <p className="text-xs text-slate-500 mb-1">Compatibilidad</p>
                      <p className="text-sm font-bold text-slate-800">Varilla corrugada de calibres gruesos para cimentación profunda y pilas</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                      <p className="text-xs text-slate-500 mb-1">Material</p>
                      <p className="text-sm font-bold text-slate-800">Polipropileno de alta densidad (PPH)</p>
                    </div>
                  </div>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Especificaciones</h4>
                  <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Clave</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Recubrimiento de Concreto (cm)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Calibre de Acero</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Piezas por Empaque</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Pieza (grs)</th>
                          <th className="px-3 py-2 text-left font-semibold text-slate-700">Peso Empaque (Kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="px-3 py-2 text-slate-800 font-semibold">DP200</td><td className="px-3 py-2 text-slate-800">5.0</td><td className="px-3 py-2 text-slate-800 whitespace-nowrap">Hasta 5/8&quot;</td><td className="px-3 py-2 text-slate-800">80</td><td className="px-3 py-2 text-slate-800">98</td><td className="px-3 py-2 text-slate-800">8.0</td></tr>
                        <tr className="bg-slate-50"><td className="px-3 py-2 text-slate-800 font-semibold">DP300</td><td className="px-3 py-2 text-slate-800">7.5</td><td className="px-3 py-2 text-slate-800 whitespace-nowrap">Hasta 3/4&quot;</td><td className="px-3 py-2 text-slate-800">30</td><td className="px-3 py-2 text-slate-800">195</td><td className="px-3 py-2 text-slate-800">6.0</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'funda-plate-dowel' ? (
                <div className="product-description font-sans">
                  <p className="text-base md:text-lg font-semibold text-slate-800 mb-3">
                    Sistema de transferencia de cargas para juntas de concreto.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Plate Dowel es un sistema bicomponente diseñado para garantizar una transferencia eficiente de cargas en las juntas de construcción de pisos y pavimentos de concreto. Está compuesto por dos elementos que trabajan en conjunto:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                      <p className="text-sm font-bold text-slate-800 mb-1">Funda plástica</p>
                      <p className="text-sm text-slate-700">Fabricada en plástico de alta resistencia, con diseño triangular que permite alojar y mantener correctamente posicionada la placa metálica, facilitando su libre movimiento.</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                      <p className="text-sm font-bold text-slate-800 mb-1">Placa metálica</p>
                      <p className="text-sm text-slate-700">Fabricada en acero, con dimensiones de 11.5 × 11.5 cm y disponible en espesores de 1/4&quot; y 3/8&quot;, de acuerdo con las especificaciones del proyecto.</p>
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-slate-800 mb-3">Ventajas</h4>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    A diferencia del sistema tradicional de barras pasajuntas redondas, Plate Dowel ofrece importantes ventajas durante su instalación y funcionamiento:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-slate-700 mb-4">
                    <li><strong className="text-slate-800">Instalación sencilla:</strong> No requiere perforar la cimbra ni engrasar las barras.</li>
                    <li><strong className="text-slate-800">Alineación precisa:</strong> Mantiene la placa correctamente centrada dentro de la funda.</li>
                    <li><strong className="text-slate-800">Libre movimiento:</strong> Su diseño permite el desplazamiento necesario para absorber los movimientos de contracción y expansión del concreto.</li>
                    <li><strong className="text-slate-800">Transferencia eficiente de cargas:</strong> Distribuye las cargas entre secciones de losas, favoreciendo su estabilidad y desempeño estructural.</li>
                    <li><strong className="text-slate-800">Mayor durabilidad:</strong> Su funda de alta resistencia soporta el impacto de los vibradores de concreto sin fracturarse.</li>
                  </ul>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Este sistema proporciona una transferencia positiva de cargas, ayuda a reducir los movimientos diferenciales entre secciones de concreto, evita la formación de desniveles y contribuye a prevenir fracturas en las losas, además de favorecer el correcto funcionamiento del sellado de juntas.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mt-6 mb-3">Aplicaciones</h4>
                  <p className="text-sm md:text-base text-slate-700 mb-4">
                    Ideal para proyectos que requieren pisos y pavimentos de concreto sometidos a tránsito pesado, tales como:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-slate-700 mb-4">
                    <li>Naves industriales.</li>
                    <li>Patios de maniobras.</li>
                    <li>Centros de distribución y almacenes.</li>
                    <li>Calles y carreteras.</li>
                    <li>Supermercados y plazas comerciales.</li>
                    <li>Estacionamientos.</li>
                    <li>Losas de concreto sujetas a cargas y tránsito pesado.</li>
                  </ul>
                </div>
              ) : product.slug === 'clip-moretero' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Separador fabricado enteramente en concreto, con cavidades superiores para recibir y asegurar la estructura metálica (varilla).
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Calibre de acero:</strong> Recibe acero desde malla delgada hasta varillas de 1&quot;.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Aplicaciones:</strong> Se utiliza para separar las estructuras metálicas (varillas) de la cimbra o formaleta a una altura previamente especificada por el ingeniero estructural (calculista).
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-6">
                    Medidas desde 2 cm hasta 7.5 cm, recibe mallas electro-soldadas y aceros desde 1/4&quot; hasta 1&quot;1/2, compatible con el concreto evitando fisuras en su estructura. Se usan 2 unidades por metro cuadrado.
                  </p>

                  <h4 className="text-base font-bold text-slate-800 mb-3">Especificaciones</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-slate-700 text-white">
                          <th className="px-4 py-2 text-left font-semibold">Altura Recubrimiento</th>
                          <th className="px-4 py-2 text-center font-semibold">20mm</th>
                          <th className="px-4 py-2 text-center font-semibold">25mm</th>
                          <th className="px-4 py-2 text-center font-semibold">30mm</th>
                          <th className="px-4 py-2 text-center font-semibold">40mm</th>
                          <th className="px-4 py-2 text-center font-semibold">50mm</th>
                          <th className="px-4 py-2 text-center font-semibold">60mm</th>
                          <th className="px-4 py-2 text-center font-semibold">75mm</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-slate-200">
                          <td className="px-4 py-2 font-medium text-slate-700">Peso unitario en (gr)</td>
                          <td className="px-4 py-2 text-center text-slate-800">59</td>
                          <td className="px-4 py-2 text-center text-slate-800">125</td>
                          <td className="px-4 py-2 text-center text-slate-800">154</td>
                          <td className="px-4 py-2 text-center text-slate-800">188</td>
                          <td className="px-4 py-2 text-center text-slate-800">250</td>
                          <td className="px-4 py-2 text-center text-slate-800">304</td>
                          <td className="px-4 py-2 text-center text-slate-800">452</td>
                        </tr>
                        <tr className="border-b border-slate-200 bg-slate-50">
                          <td className="px-4 py-2 font-medium text-slate-700">Unidades por Empaque</td>
                          <td className="px-4 py-2 text-center text-slate-800">500</td>
                          <td className="px-4 py-2 text-center text-slate-800">200</td>
                          <td className="px-4 py-2 text-center text-slate-800">200</td>
                          <td className="px-4 py-2 text-center text-slate-800">200</td>
                          <td className="px-4 py-2 text-center text-slate-800">150</td>
                          <td className="px-4 py-2 text-center text-slate-800">100</td>
                          <td className="px-4 py-2 text-center text-slate-800">80</td>
                        </tr>
                        <tr className="border-b border-slate-200">
                          <td className="px-4 py-2 font-medium text-slate-700">Peso Total en (kg)</td>
                          <td className="px-4 py-2 text-center text-slate-800">29.5</td>
                          <td className="px-4 py-2 text-center text-slate-800">25</td>
                          <td className="px-4 py-2 text-center text-slate-800">30.8</td>
                          <td className="px-4 py-2 text-center text-slate-800">37.6</td>
                          <td className="px-4 py-2 text-center text-slate-800">37.5</td>
                          <td className="px-4 py-2 text-center text-slate-800">30.4</td>
                          <td className="px-4 py-2 text-center text-slate-800">36.1</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'clip-pinza-mortero' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Separador híbrido fabricado en concreto en su parte inferior, con un clip plástico especial para menores diámetros de acero hecho en polipropileno en su parte superior, para recibir y asegurar la estructura metálica (Malla).
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Calibre de acero:</strong> Recibe mallas electrosoldadas desde 3mm hasta 3/4&quot;.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Aplicaciones:</strong> Se utiliza en losas, muros de contención, entrepisos, pavimentos rígidos, trabajos hidráulicos.
                  </p>
                </div>
              ) : product.slug === 'revolvedora-electrica-oakland' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    La <strong>Revolvedora Eléctrica OAKLAND Re-1360 (1/2 HP)</strong> es ideal para mezclar diversas pastas usadas en obras de construcción y remodelación. Funciona con un <strong>motor de 1/3 HP</strong> conectado a <strong>120 V / 60 Hz</strong>, lo que la hace perfecta para contratistas y proyectos residenciales en CDMX y Zona Metropolitana donde se requiere movilidad y bajo consumo.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su estructura cuenta con un <strong>tanque de 60 L</strong> de capacidad junto con una <strong>base tubular</strong> para colocarse de manera estable en el suelo. Sus llantas neumáticas permiten trasladarla de un sitio a otro con sencillez y sin esfuerzo. Está elaborada en <strong>metal recubierto de pintura verde</strong> para hacerla resistente al uso rudo.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Producción de 125 kg por hora</strong>. Es compatible con extensiones de calibre 14 o 12. Sus dimensiones compactas (1.05 × 1.40 m × 70 cm) la hacen ideal para espacios reducidos.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas – Modelo Re-1360</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'Oakland'],
                          ['Modelo', 'Re-1360'],
                          ['Tipo', 'Eléctrica'],
                          ['Potencia', '1/3 HP'],
                          ['Tipo de corriente', '120 V / 60 Hz'],
                          ['Capacidad', '60 L'],
                          ['Producción', '125 kg/hora'],
                          ['Material', 'Metal'],
                          ['Acabado', 'Mate'],
                          ['Color', 'Verde'],
                          ['Largo', '105 cm'],
                          ['Ancho', '70 cm'],
                          ['Profundidad', '140 cm'],
                          ['Alto', '105 cm'],
                          ['Peso', '35 Kg'],
                          ['Garantía', '1 año'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (product.slug === 'revolvedora-dfac-13-hp' || product.slug === 'revolvedora-dfac') ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Nuestra revolvedora de concreto línea clásica de <strong>{product.slug === 'revolvedora-dfac' ? '2 sacos' : '1 saco'}</strong> cuenta con un chasis reforzado y <strong>3 aspas</strong> en el interior diseñadas para obtener un mezclado homogéneo del cemento. Es una revolvedora de fácil transportación, operación y mínimo mantenimiento.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Está fabricada <strong>totalmente de acero</strong>, el puente de la olla semi-elíptica es de placa de acero, lo cual es más resistente y evita deformaciones. Su columna frontal de apoyo es de PTR. La olla está totalmente balanceada para facilitarle el manejo al operador sin que genere un mayor esfuerzo.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Principales características</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Sólida y de fácil transportación</li>
                    <li>Boca de carga y descarga reforzada</li>
                    <li>Flecha de olla desarmable</li>
                    <li>Base de motor sin barrenos</li>
                    <li>Calidad, diseño e ingeniería para una larga vida</li>
                    {product.slug === 'revolvedora-dfac' && <li><strong>Motor Mpower de 15 HP</strong></li>}
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'DFAC'],
                          ['Modelo', product.slug === 'revolvedora-dfac' ? 'CLÁSICO DFAC-2' : 'CLÁSICO DFAC-1'],
                          ['Olla', 'Acero'],
                          ['Motor', 'Gasolina / Eléctrico'],
                          ['RPM Motor', '2,400'],
                          ['Capacidad de Mezcla – Lts (pies cub)', '255 (9.00)'],
                          ['Volumen de Olla (pies cub)', '350 (12.35)'],
                          ['Producción – Mts cub/Hr', '5 (180)'],
                          ['Ciclo de producción – Min', '3'],
                          ['Velocidad de Olla – RPM', '28'],
                          ['Peso – Kgs', '235'],
                          ['Dimensiones', '2052 x 1160 x 1397 mm'],
                          ['Llantas', 'Rin 13'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'revolvedora-mpower' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Revolvedora de concreto, motor <strong>Mpower de 9hp</strong>, capacidad de 1 saco de cemento más agregados. Indispensable para proyectos de construcción y flotillas de renta.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Equipo para mezclar concreto de manera homogénea y rápida, <strong>fabricada en México</strong> con mano de obra nacional y con los más altos estándares de calidad en procesos de corte, soldadura, pintura y ensamble. Olla de acero robusta, fabricada sólo en dos partes utilizando un proceso de formado que da mayor equilibrio y resistencia de la olla.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Corona y piñón resistentes de hierro fundido. Sistema de transmisión de una sola banda, eliminando partes innecesarias de movimiento. Mesa de motor universal preparada para permitir el montaje de diferentes motores. Fácil operación, su diseño optimiza la carga de materiales y descarga de mezcla.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Revolvedora <strong>remolcable a una velocidad máxima de 50 km/hr</strong>. De fácil movilidad dentro de la obra gracias a sus llantas neumáticas de 12&quot;. Fácil acceso al motor, con eje de olla libre de mantenimiento.
                  </p>
                  <div className="mt-4 mb-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <p className="text-sm md:text-base text-slate-800">
                      <strong>Garantía:</strong> Todos los equipos Mpower ofrecen una garantía de <strong>6 meses</strong> contra defectos de fábrica.
                    </p>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'Mpower'],
                          ['Modelo', 'POWERMIX9BB'],
                          ['Olla', 'Acero'],
                          ['Motor', 'Mpower 9 HP'],
                          ['RPM Motor', '2,400'],
                          ['Capacidad de Mezcla – Lts (pies cub)', '255 (9.00)'],
                          ['Volumen de Olla (pies cub)', '350 (12.35)'],
                          ['Producción – Mts cub/Hr', '5 (180)'],
                          ['Ciclo de producción – Min', '3'],
                          ['Velocidad de Olla – RPM', '28'],
                          ['Peso con Motor – Kgs (Lbs)', '200 (441)'],
                          ['Dimensiones', '2052 x 1160 x 1397 mm'],
                          ['Llantas', 'Rin 12'],
                          ['Color', 'Azul con Negro'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'vibrador-para-concreto-electrico-mpower-dfac' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Nuestros <strong>Vibradores para concreto eléctricos MPOWER</strong> están fabricados con materiales de la mejor calidad para asegurar su rendimiento. Además son fáciles de usar y completamente seguros para el usuario.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Son útiles para diferentes estructuras como <strong>cimientos, domos, muros y columnas</strong>, entre otros. Figuran como parte de la maquinaria indispensable para los mejores acabados del concreto en su proyecto de construcción. Cuentan con una <strong>carcasa de poliamida</strong> que lo hace más resistente ante los impactos que pudiera sufrir. Gracias a esto, los vibradores requieren poco mantenimiento pero tienen una larga vida útil.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Además sus <strong>chicotes son intercambiables</strong> con opción de 4 o 6 m, con un radio de 28 a 38 mm. Estos vibradores alcanzan una frecuencia de <strong>18,000 RPM</strong> gracias a sus 110 V y 60 Hz de vibración.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    También pueden ser equipados con un motor eléctrico <strong>MONOFÁSICO de 3 HP y una potencia de 2,300 W</strong>. Las ventajas de un equipo con motor eléctrico son la reducción de ruido y el ahorro de combustible. Gracias a sus dimensiones y la flexibilidad de su chicote reforzado, son fáciles de transportar y manipular.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Modelo', 'JCGA2804'],
                          ['Descripción', 'Vibrador 4 m c/motor eléctrico 28 mm'],
                          ['Voltaje', '110 V'],
                          ['Frecuencia', '60 Hz'],
                          ['Potencia', '2,300 W'],
                          ['Vibraciones', '18,000 VPM'],
                          ['Diámetro del Cabezal', '28 mm'],
                          ['Longitud', 'Manguera de 4 mts'],
                          ['Dimensiones de Vibrador', '425 x 270 x 270 mm'],
                          ['Dimensiones de Conjunto', '800 x 55 x 55 mm'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'vibrador-para-concreto-electrico-makita' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El <strong>Vibrador Makita Eléctrico VR1000 (3 HP)</strong> es un vibrador para concreto de alta durabilidad, con <strong>construcción a prueba de agua</strong>, cubierta de goma y longitud de eje de hasta 4.5 m. Cuenta con un <strong>poderoso motor de 1,900 W</strong> y un diámetro de vibrador de 35 mm, ideal para obras residenciales, comerciales e industriales en CDMX y Zona Metropolitana.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Equipado con <strong>extracción de manguera tipo palanca</strong> para mayor maniobrabilidad y <strong>tecnología IPX4</strong> que protege la herramienta contra salpicaduras de agua. La durabilidad del chicote flexible se ha mejorado al reducir la vibración por minuto, prolongando la vida útil del equipo.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Incluye <strong>arnés universal 125516-5</strong> y correa P-81000 azul para hombro con almohadilla y ganchos delantero y trasero para una operación cómoda durante largas jornadas. <em>NO incluye eje flexible — se vende por separado en longitudes de 1.5 m, 3.5 m o 4.5 m.</em>
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas – Modelo VR1000</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Modelo', 'VR1000 (3 HP)'],
                          ['Potencia', '1,900 W'],
                          ['Diámetro del vibrador', '35 mm (1-3/8")'],
                          ['Inserción', '8 mm (5/16")'],
                          ['Conjunto de eje flexible', '1,500 // 3,500 // 4,500 mm'],
                          ['Vibraciones por minuto', '16,000 VPM'],
                          ['Dimensiones (LxAxA)', '387 x 109 x 123 mm'],
                          ['Peso neto', '3.6 Kg'],
                          ['Cable de conexión', '5.0 m'],
                          ['Protección', 'IPX4 (contra salpicaduras)'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'vibrador-para-concreto-electrico-dingo' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El <strong>Vibrador Eléctrico DINGO</strong> está diseñado para garantizar una <strong>compactación eficiente y uniforme del concreto</strong>, ayudando a eliminar las burbujas de aire y reducir los vacíos durante el proceso de colado. Su funcionamiento permite mejorar la homogeneidad y densidad del concreto, favoreciendo un acabado de mayor calidad en elementos estructurales.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Cuenta con un <strong>motor eléctrico monofásico</strong> y una carcasa de alta resistencia que protege sus componentes frente a impactos y salpicaduras. Su diseño portátil incorpora <strong>tres asas ergonómicas y correa de transporte ajustable</strong>, facilitando su manejo y desplazamiento durante las jornadas de trabajo.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Integra un sistema de filtración que protege el motor contra la entrada de impurezas, además de <strong>rodamientos lubricados con aceite y doble retén</strong> para favorecer su durabilidad.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Ideal para:</strong> trabajos de cimentación, columnas, trabes, muros y elementos de concreto armado que requieren una compactación adecuada.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas – ENAR DINGO</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'ENAR'],
                          ['Modelo', 'DINGO'],
                          ['Tipo', 'Vibrador portátil eléctrico'],
                          ['Alimentación', 'Monofásica'],
                          ['Voltaje de la versión comercializada en la página', '115 V'],
                          ['Frecuencia eléctrica', '50–60 Hz'],
                          ['Potencia a 115 V', '1,800 W'],
                          ['Peso del motor', '5.8 kg'],
                          ['Dimensiones', '345 × 244 × 229 mm'],
                          ['Frecuencia de vibración', '12,000 vibraciones/min'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'vibrador-para-concreto-gasolina-backpack-enar' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Equipo portátil diseñado para la <strong>compactación y vibrado interno del concreto</strong>, ideal para trabajos en obra donde se requiere movilidad y autonomía. Funciona mediante un <strong>motor de gasolina HONDA GX35 de 4 tiempos</strong>, por lo que no necesita conexión eléctrica.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su diseño ergonómico <strong>tipo mochila</strong> proporciona comodidad y libertad de movimiento al operador, facilitando su uso durante jornadas prolongadas y en zonas de difícil acceso. Cuenta con <strong>embrague centrífugo</strong>, controles integrados en la empuñadura y un sistema de conexión práctica para la transmisión y aguja vibrante.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Es una excelente solución para <strong>eliminar el aire atrapado en el concreto fresco</strong>, favorecer una compactación uniforme y obtener elementos de concreto más resistentes y con mejores acabados.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Ideal para</strong> trabajos de construcción, cimentaciones, columnas, muros, trabes y diferentes elementos de concreto.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Ventajas</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-6 space-y-2">
                    <li><strong>Mayor movilidad:</strong> permite trabajar en lugares sin suministro eléctrico.</li>
                    <li><strong>Comodidad de operación:</strong> su diseño tipo mochila distribuye el peso y facilita el desplazamiento.</li>
                    <li><strong>Fácil manejo:</strong> controles accesibles para una operación práctica.</li>
                    <li><strong>Versatilidad:</strong> permite configurar diferentes longitudes de transmisión y diámetros de aguja según las necesidades de la obra.</li>
                  </ul>
                </div>
              ) : product.slug === 'vibrador-para-concreto-de-alta-frecuencia-boxel-dfac' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Convertidor electrónico</strong> diseñado para alimentar <strong>vibradores de hormigón de alta frecuencia</strong>, ofreciendo un excelente rendimiento, eficiencia energética y facilidad de manejo. Su tecnología electrónica permite mantener una <strong>frecuencia y tensión estables</strong>, optimizando el proceso de vibrado y permitiendo conectar varias agujas vibrantes de alta frecuencia de manera simultánea.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Gracias a su diseño <strong>compacto y ligero</strong>, es una solución práctica y resistente para trabajos profesionales de construcción que requieren un funcionamiento confiable y continuo.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características principales</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-6 space-y-2">
                    <li><strong>Control electrónico de frecuencia:</strong> mantiene condiciones óptimas de funcionamiento para obtener un vibrado uniforme y eficiente.</li>
                    <li><strong>Alto rendimiento:</strong> su sistema de refrigeración indirecta favorece un funcionamiento estable y eficiente.</li>
                    <li><strong>Protección contra la humedad:</strong> cuenta con un diseño que protege los componentes internos frente a la entrada de agua y agentes externos.</li>
                    <li><strong>Seguridad para el operario:</strong> proporciona una tensión de salida de seguridad de 42 V.</li>
                    <li><strong>Aislamiento galvánico:</strong> incorpora un transformador que proporciona aislamiento eléctrico entre la entrada y la salida.</li>
                    <li><strong>Alta resistencia:</strong> su carcasa de aluminio ofrece protección frente a impactos y condiciones exigentes de trabajo.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Ventajas y beneficios</h3>
                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="font-bold text-slate-900 mb-1">LIGERO Y COMPACTO</p>
                      <p className="text-sm md:text-base text-slate-800">Su diseño reduce el peso y el volumen en comparación con los convertidores tradicionales, facilitando su transporte, manipulación y uso en obra. Cuenta con una carcasa de aluminio resistente que brinda una excelente protección contra golpes.</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 mb-1">RENDIMIENTO SUPERIOR</p>
                      <p className="text-sm md:text-base text-slate-800">Su sistema electrónico inteligente mantiene la frecuencia y el voltaje en niveles óptimos, favoreciendo un funcionamiento constante y permitiendo realizar el proceso de vibrado de manera más eficiente.</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 mb-1">PROTECCIÓN INTEGRAL</p>
                      <p className="text-sm md:text-base text-slate-800">Incorpora una placa resinada que protege sus componentes frente al agua, las altas temperaturas, las sobretensiones, las sobrecargas y las condiciones eléctricas anormales. Su grado de protección <strong>IP65</strong> brinda una mayor seguridad frente al polvo y al agua.</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 mb-1">EFICIENCIA Y BAJO MANTENIMIENTO</p>
                      <p className="text-sm md:text-base text-slate-800">Su tecnología está diseñada para reducir las necesidades de mantenimiento y evitar el uso de repuestos periódicos. Además, ofrece un funcionamiento silencioso y una <strong>eficiencia energética de hasta el 90%</strong>, contribuyendo al ahorro de energía y a una operación más eficiente.</p>
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Aplicaciones</h3>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Ideal para trabajos de <strong>compactación y vibrado de concreto</strong> en obras de construcción, donde se requiere un equipo confiable, seguro y de alto rendimiento para alimentar agujas vibrantes de alta frecuencia.
                  </p>
                </div>
              ) : product.slug === 'vibrador-para-concreto-a-gasolina-mpower' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El <strong>vibrador para concreto Mpower</strong> cuenta con una unidad motriz Mpower y es perfecta tanto para constructores y contratistas para facilitar el movimiento de exceso de aire y burbujas en el concreto crudo. Lista para acoplarse a <strong>conjuntos vibratorios de 4 y 7 metros</strong> de longitud.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Es un equipo de <strong>bajo costo para trabajos a corto plazo</strong> donde la exigencia sea mínima y se desee sacar el trabajo de manera óptima e inmediata. Incluye <strong>acoplamiento universal tipo Dynapac</strong> para usos con diferentes marcas.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su <strong>base de motor tiene 10 cm de altura</strong> en relación con el suelo para evitar que el motor tenga contacto con la mezcla de concreto.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-6 space-y-2">
                    <li>Vibrador para concreto económico.</li>
                    <li>Motor a gasolina <strong>Mpower de 5.5 HP</strong>.</li>
                    <li>Conjunto vibratorio de <strong>4 y 7 metros</strong> de longitud.</li>
                    <li>Cabezal vibrante de <strong>38 mm estándar</strong>.</li>
                    <li>No intercambiable.</li>
                    <li>Marco de acero tubular.</li>
                    <li>Acople rápido tipo muela.</li>
                  </ul>
                </div>
              ) : product.slug === 'vibrador-para-concreto-a-gasolina-cipsa-dfac' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El <strong>vibrador a gasolina CIPSA</strong> es un equipo diseñado para proporcionar un alto rendimiento en los trabajos de <strong>compactación de concreto</strong>.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su funcionamiento permite transmitir vibraciones al concreto fresco, facilitando la <strong>eliminación de burbujas de aire y vacíos</strong>, lo que contribuye a obtener estructuras más compactas, resistentes y uniformes.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Gracias a su <strong>motor a gasolina y sistema de arranque retráctil</strong>, ofrece autonomía y practicidad durante las jornadas de trabajo, siendo una excelente opción para obras de cimentación, losas, columnas, muros y elementos prefabricados.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características principales</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-6 space-y-2">
                    <li>Sistema de arranque retráctil.</li>
                    <li>Diseño compacto y estructura protectora para facilitar su manejo y traslado.</li>
                    <li>Compatible con chicotes para vibradores CIPSA.</li>
                    <li>Ideal para trabajos de compactación de concreto en diferentes aplicaciones de construcción.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Aplicaciones</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-6 space-y-2">
                    <li>Cimentaciones de concreto armado.</li>
                    <li>Losas y firmes.</li>
                    <li>Columnas y trabes.</li>
                    <li>Muros de concreto.</li>
                    <li>Muros prefabricados.</li>
                    <li>Diferentes elementos estructurales de concreto.</li>
                  </ul>
                </div>
              ) : product.slug === 'vibrador-para-concreto-a-gasolina-dfac' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Vibrador de concreto con motor de gasolina de 4 tiempos</strong>, marca <strong>Vibrospeed de 6.5 HP</strong>. Incluye chicote para vibrador con longitud de <strong>6 metros</strong> y diámetro de <strong>38 mm</strong>.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Ideales para todo tipo de construcción, <strong>losas, castillos</strong>, para la mejor compactación de concreto.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Motor a gasolina <strong>200 cc 6.5 HP</strong> flecha cuñero y arranque manual. Modelos <strong>RLM650 / RLM650M</strong>.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas – DFAC Vibrospeed</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'DFAC VIBROSPEED'],
                          ['Potencia', '6.5 HP'],
                          ['Tipo', 'Gasolina'],
                          ['Arranque', 'Manual'],
                          ['Capacidad tanque de combustible', '3.6 Lts'],
                          ['Características', 'Diámetro de la flecha 19 mm. Cuña 3/16"'],
                          ['Desplazamiento', '163 cc'],
                          ['Dimensiones', '41.5 x 38.5 x 37 cm'],
                          ['Motor', '4 Tiempos'],
                          ['Peso', '16 Kg'],
                          ['RPM', '3,600 rpm'],
                          ['Sistema de Encendido', 'Transistor Magnético'],
                          ['Torque Máximo', '14 N·m'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'chicote-para-vibrador-a-gasolina-enar' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El <strong>chicote para vibrador de concreto ENAR</strong> es un accesorio diseñado para transmitir la vibración desde la unidad motriz hasta el cabezal vibrador, permitiendo realizar una adecuada <strong>compactación del concreto</strong> durante los trabajos de construcción.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Fabricado para ofrecer un desempeño confiable y eficiente, facilita la <strong>eliminación de burbujas de aire</strong> y contribuye a obtener una mezcla de concreto más homogénea y compacta. Su <strong>longitud de 6 metros</strong> proporciona un amplio alcance y mayor facilidad de movimiento durante las labores de vibrado.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Es una solución práctica para trabajos de cimentación, columnas, trabes, losas y diferentes elementos de concreto.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características principales</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-6 space-y-2">
                    <li><strong>Marca:</strong> ENAR.</li>
                    <li><strong>Longitud:</strong> 6 metros.</li>
                    <li><strong>Tipo:</strong> Chicote o manguera flexible para vibrador de concreto.</li>
                    <li><strong>Función:</strong> Transmitir la vibración de la unidad motriz al cabezal vibrador.</li>
                    <li><strong>Aplicación:</strong> Compactación y vibrado de concreto en obra.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Aplicaciones</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-6 space-y-2">
                    <li>Cimentaciones.</li>
                    <li>Columnas y trabes.</li>
                    <li>Losas de concreto.</li>
                    <li>Muros y elementos estructurales.</li>
                    <li>Trabajos generales de construcción.</li>
                  </ul>
                </div>
              ) : product.slug === 'chicote-para-vibrador-a-gasolina-mpower' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Chicote / manguera vibrador marca Mpower</strong> con cabezal de <strong>38 mm tipo pendular</strong>, disponible en longitudes de <strong>7 y 4 metros</strong>.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Los vibradores son utilizados para <strong>compactar concreto</strong>, eliminando por medio de las vibraciones la humedad excedente y el aire, aumentando así su densidad y resistencia.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Se acopla a unidad motriz con motor a gasolina, con <strong>acoplamiento tipo Dynapac</strong>. Cuentan con <strong>espirales de acero para protección</strong> en los dos extremos, evitando así rupturas y daños del chicote flexible.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Los vibradores deben utilizarse en la construcción para obtener <strong>óptima calidad, resistencia y uniformidad</strong> en cualquier estructura de concreto.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-6 space-y-2">
                    <li><strong>Marca:</strong> Mpower.</li>
                    <li><strong>Cabezal:</strong> 38 mm tipo pendular.</li>
                    <li><strong>Longitudes disponibles:</strong> 7 y 4 metros.</li>
                    <li><strong>Acoplamiento:</strong> tipo Dynapac.</li>
                    <li><strong>Protección:</strong> espirales de acero en ambos extremos.</li>
                  </ul>
                </div>
              ) : product.slug === 'motor-5-5-h-p' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Motor MPower 5.5 HP a gasolina</strong>, mono cilíndrico, 4 tiempos, con alerta de aceite, enfriado con aire, <strong>OHV</strong>, con <strong>eje horizontal cuñero 3/4"</strong>. Ofrece gran potencia a equipos de construcción como vibradores, reglas vibratorias, placas vibratorias, entre otros.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Ideal para uso en <strong>equipos agrícolas</strong>, como picadoras, molinos, desgranadoras, motocultores y más. También usados en <strong>compresores, motobombas y generadores</strong>.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas – Motor Mpower 5.5 HP</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'Mpower'],
                          ['Tipo de Motor', 'Gasolina, OHV Monocilíndrico, 4 tiempos'],
                          ['Potencia Máxima', '5.5 HP'],
                          ['Desplazamiento', '163 cc'],
                          ['Velocidad del motor', '3,600 RPM'],
                          ['Cilindro', '68 x 48 mm'],
                          ['Compresión', '8.5:1'],
                          ['Torque Máximo', '10.7 N·m / 2,500 RPM'],
                          ['Sistema de Ignición', 'Transistorizada sin contacto'],
                          ['Arranque', 'Retráctil'],
                          ['Filtro de Aire', 'Dual'],
                          ['Capacidad de Aceite', '0.6 L'],
                          ['Capacidad de Combustible', '3 L'],
                          ['Consumo de Combustible', '1.3 L/Hr'],
                          ['Flecha', 'Cuñero 3/4"'],
                          ['Peso Neto', '15.5 Kg'],
                          ['Dimensiones', '410 x 380 x 400 mm'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'motor-7-hp' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El <strong>motor 170F-BH</strong> combina una potencia de <strong>7 HP</strong> con una <strong>caja reductora de relación 6:1</strong>, diseñada para proporcionar mayor torque y bajas revoluciones de salida. Cuenta con motor <strong>OHV de 4 tiempos</strong>, <strong>212 cc</strong> y <strong>torque máximo de 69 N·m</strong>, ofreciendo un rendimiento confiable en aplicaciones de trabajo pesado.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Es ideal para <strong>malacates, sistemas de elevación y maquinaria industrial o agrícola</strong>. Incorpora arranque retráctil, filtro de aire dual y flecha con <strong>cuñero de 1"</strong>, facilitando su instalación y operación en condiciones exigentes.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El motor MPower 170F-BH está diseñado para aplicaciones que requieren <strong>potencia, fuerza y bajas revoluciones de salida</strong>. Su diseño OHV de 4 tiempos, arranque retráctil y filtro de aire dual ofrecen un funcionamiento confiable y eficiente para malacates, equipos de elevación y maquinaria que requiere fuerza de arrastre.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características principales</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-6 space-y-2">
                    <li>Motor a gasolina de <strong>7 HP</strong>.</li>
                    <li>Caja reductora con relación <strong>6:1</strong>.</li>
                    <li>Torque máximo de <strong>69 N·m</strong>.</li>
                    <li>Sistema de arranque <strong>retráctil</strong>.</li>
                    <li>Filtro de aire <strong>dual</strong>.</li>
                    <li>Flecha de salida con <strong>cuñero de 1"</strong>.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas – Motor Mpower 170F-BH</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Tipo de Motor', 'Gasolina, OHV Monocilíndrico, 4 Tiempos'],
                          ['Potencia Máxima', '7 HP'],
                          ['Reductor', '6:1'],
                          ['Desplazamiento', '212 cc'],
                          ['Velocidad del Motor', '3,600 RPM'],
                          ['Cilindro (Diámetro × Carrera)', '70 × 55 mm'],
                          ['Compresión', '8:1'],
                          ['Torque Máximo', '69 N·m / 420 RPM'],
                          ['Sistema de Ignición', 'Transistorizada sin contacto'],
                          ['Arranque', 'Retráctil'],
                          ['Filtro de Aire', 'Dual'],
                          ['Capacidad de Aceite', '0.6 L'],
                          ['Flecha', 'Cuñero 1"'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'motor-9-hp' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Motor a gasolina y potencia de <strong>9 HP</strong>, con tipo de motor <strong>OHV, de 4 tiempos</strong>, con un único cilindro de <strong>73 × 58 mm</strong> y eje horizontal <strong>cuñero 1"</strong>. Para ponerlo en marcha cuenta con un avanzado sistema de <strong>ignición transistorizada sin contacto</strong> y <strong>arranque manual/retráctil</strong>.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Para el mejor rendimiento, su diseño compacto de <strong>480 × 40 × 510 mm</strong> incluye un tanque de aceite con capacidad de <strong>1 L</strong> y uno de combustible con una capacidad de <strong>6 L</strong>, con un consumo eficaz de <strong>1.86 L por hora</strong>. Cuenta con una <strong>alerta de aceite</strong> que te mantendrá al tanto de tu motor y evitará su desgaste. Igualmente, cuenta con un <strong>filtro de aire dual</strong> para que el motor se conserve en la temperatura ideal y funcione correctamente.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Sus características y su gran potencia lo convierten en el motor ideal para una amplia variedad de equipos de construcción como <strong>revolvedoras de concreto, reglas y placas vibratorias</strong>, entre otros. También es útil para equipos agrícolas como <strong>molinos, desgranadoras, picadoras</strong> y más. Las características del motor igualmente pueden ser aprovechadas en <strong>compresores y motobombas</strong>.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas – Motor Mpower 9 HP</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'Mpower'],
                          ['Tipo de Motor', 'Gasolina, OHV Monocilíndrico, 4 tiempos'],
                          ['Potencia Máxima', '9 HP'],
                          ['Desplazamiento', '242 cc'],
                          ['Velocidad del motor', '3,600 RPM'],
                          ['Cilindro', '73 × 58 mm'],
                          ['Compresión', '8.2:1'],
                          ['Torque Máximo', '1.7 Kg·m / 2,500 RPM'],
                          ['Sistema de Ignición', 'Transistorizada sin contacto'],
                          ['Arranque', 'Retráctil / Manual'],
                          ['Filtro de Aire', 'Dual'],
                          ['Capacidad de Aceite', '1.1 L'],
                          ['Capacidad de Combustible', '6 L'],
                          ['Consumo de Combustible', '1.86 L/Hr'],
                          ['Flecha', 'Cuñero 1"'],
                          ['Peso Neto', '25 Kg'],
                          ['Dimensiones', '480 × 460 × 510 mm'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'motor-13-hp' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Motor MPower 13 HP a gasolina</strong>, mono cilíndrico, 4 tiempos, con alerta de aceite, enfriado con aire, <strong>OHV</strong>, con eje horizontal <strong>cuñero 1"</strong>, y <strong>válvulas a la cabeza</strong>. Ofrece gran potencia a equipos de construcción como revolvedoras de concreto, vibradores, reglas vibratorias, placas vibratorias, entre otros.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Ideal para uso en <strong>equipos agrícolas</strong>, como picadoras, molinos, desgranadoras, motocultores y más. También usados en <strong>compresores, motobombas y generadores</strong>.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas – Motor Mpower 13 HP</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'Mpower'],
                          ['Tipo de Motor', 'Cilíndrico inclinado con sistema de enfriado por aire'],
                          ['Potencia Máxima', '13 HP / 3,600 RPM'],
                          ['Desplazamiento', '389 cc'],
                          ['Cilindro', '88 × 64 mm'],
                          ['Compresión', '8.0:1'],
                          ['Torque Máximo', '2.7 Kg·m / 2,500 RPM'],
                          ['Sistema de Ignición', 'Transistorizada sin contacto'],
                          ['Arranque de Motor', 'Polea Retráctil'],
                          ['Filtro de Aire', 'Tipo Semiseco'],
                          ['Capacidad de Aceite', '1.1 Lts'],
                          ['Cap. de Tanque de Combustible', '6.5 Lts'],
                          ['Consumo de combustible', '230 g / HP·Hr'],
                          ['Dimensiones', '485 × 455 × 525 mm'],
                          ['Peso', '33 Kg'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'motor-6-5-hp' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Motor MPower 6.5 HP a gasolina</strong>, mono cilíndrico, 4 tiempos, con alerta de aceite, enfriado con aire, <strong>OHV</strong>, con eje horizontal <strong>cuñero 3/4"</strong>. Ofrece gran potencia a equipos de construcción como vibradores, reglas vibratorias, placas vibratorias, entre otros.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Ideal para uso en <strong>equipos agrícolas</strong>, como picadoras, molinos, desgranadoras, motocultores y más. También usados en <strong>compresores, motobombas y generadores</strong>.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas – Motor Mpower 6.5 HP</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'Mpower'],
                          ['Tipo de Motor', 'Gasolina, OHV Monocilíndrico, 4 tiempos'],
                          ['Potencia Máxima', '6.5 HP'],
                          ['Desplazamiento', '196 cc'],
                          ['Velocidad del motor', '3,600 RPM'],
                          ['Cilindro', '68 × 54 mm'],
                          ['Compresión', '8.5:1'],
                          ['Torque Máximo', '10.7 N·m / 2,500 RPM'],
                          ['Sistema de Ignición', 'Transistorizada sin contacto'],
                          ['Arranque', 'Retráctil'],
                          ['Filtro de Aire', 'Dual'],
                          ['Capacidad de Aceite', '0.6 L'],
                          ['Capacidad de Combustible', '3 L'],
                          ['Consumo de Combustible', '1.3 L/Hr'],
                          ['Flecha', 'Cuñero 3/4"'],
                          ['Peso Neto', '15.5 Kg'],
                          ['Dimensiones', '410 × 380 × 400 mm'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'regla-vibratoria-felsa-brutus' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    La <strong>regla vibratoria FELSA Brutus</strong> es un equipo diseñado para facilitar el <strong>vibrado, nivelado y alisado de superficies de concreto</strong> durante los trabajos de construcción. Es ideal para la colocación de <strong>firmes, pisos de concreto, pavimentos y calles</strong>, ya que permite distribuir y compactar el concreto de manera uniforme, mejorando la calidad y el acabado de la superficie.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su <strong>sistema de vibración</strong> ayuda a eliminar bolsas de aire y favorece la correcta consolidación del concreto.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Por su funcionalidad, resistencia y facilidad de manejo, es una herramienta práctica para profesionales de la construcción que buscan mejorar la eficiencia y calidad en sus trabajos de <strong>pavimentación y acabado de concreto</strong>.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características destacadas</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li><strong>Doble función:</strong> permite vibrar y alisar el concreto en una sola operación.</li>
                    <li><strong>Nivelación uniforme:</strong> facilita la distribución y el acabado de superficies de concreto.</li>
                    <li><strong>Operación manual:</strong> permite controlar el desplazamiento durante el trabajo.</li>
                    <li><strong>Avance unidireccional:</strong> diseñado para trabajar en un solo sentido de desplazamiento.</li>
                    <li><strong>Aplicaciones versátiles:</strong> ideal para firmes, pisos, pavimentos y calles de concreto.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones comunes a los 3 modelos</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'FELSA'],
                          ['Motor', 'Honda GX35 T4'],
                          ['Combustible', 'Gasolina'],
                          ['Potencia', '1.6 HP'],
                          ['Frecuencia de vibración', '9,000 VPM'],
                          ['Capacidad de vibrado', '15 m³/h'],
                          ['Fuerza centrífuga', '2,000 N'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Modelos disponibles</h3>
                  <div className="overflow-x-auto rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100 border-b border-slate-200">
                          <th className="p-3 text-left font-semibold text-slate-700">Modelo</th>
                          <th className="p-3 text-left font-semibold text-slate-700">Longitud del perfil</th>
                          <th className="p-3 text-left font-semibold text-slate-700">Tipo de perfil</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          ['BRUTUS 3L', '3 m', 'L'],
                          ['BRUTUS 3R', '3 m', 'R'],
                          ['BRUTUS 4L', '4 m', 'L'],
                        ].map(([modelo, longitud, perfil], i) => (
                          <tr key={modelo} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-800">{modelo}</td>
                            <td className="p-3 text-slate-800">{longitud}</td>
                            <td className="p-3 text-slate-800">{perfil}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'cortadora-de-piso-felsa-commander' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    La <strong>cortadora de piso FELSA Commander</strong> está diseñada para realizar <strong>cortes precisos en superficies de concreto y asfalto</strong>. Cuenta con motor de 4 tiempos con opción <strong>Honda de 13 HP</strong> o <strong>Kohler de 14 HP</strong>, ambos equipados con <strong>filtro ciclónico</strong> para una mejor protección del motor.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su <strong>estructura de acero</strong> ofrece resistencia y estabilidad durante la operación. Incorpora un <strong>sistema de riego doble</strong> que mantiene refrigeradas ambas caras del disco, así como <strong>manubrio ajustable</strong> para brindar mayor comodidad y reducir la fatiga del operador.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Es ideal para trabajos de <strong>obra civil, apertura de zanjas, instalaciones subterráneas y corte de juntas en pisos industriales</strong>.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Aplicaciones</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Juntas en pisos industriales</li>
                    <li>Segmentación de concreto</li>
                    <li>Redes de agua potable</li>
                    <li>Alcantarillado</li>
                    <li>Redes de gas natural</li>
                    <li>Fibra óptica y canalización</li>
                    <li>Redes telefónicas</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones – Modelo Honda 13 HP (FC13H)</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Modelo', 'Commander'],
                          ['Motor', 'Honda 13 HP con filtro ciclónico'],
                          ['Tanque de agua', '25 L'],
                          ['Profundidad máxima de corte', '15.5 cm'],
                          ['Dimensiones de disco', '12", 14" y 16"'],
                          ['Botón paro de emergencia', 'Encendido y apagado'],
                          ['Dimensiones', '125 × 55 × 100 cm'],
                          ['Peso', '125 kg'],
                          ['Código', 'FC13H'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones – Modelo Kohler 14 HP</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Motor a gasolina', 'Kohler 14 HP'],
                          ['Peso con motor', '120 – 145 kg'],
                          ['Diámetro máximo del disco', '18"'],
                          ['Profundidad máxima de corte', '170 mm'],
                          ['Tanque de agua', '40 L'],
                          ['Base ruedas delanteras', '392 mm'],
                          ['Base ruedas traseras', '342 mm'],
                          ['Altura máxima', '1,133.4 mm'],
                          ['Ancho máximo', '623 mm'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'cortadora-para-concreto-cipsa-cct12-2-0' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    La <strong>cortadora para concreto CIPSA CCT12-2.0</strong> es un equipo diseñado para realizar <strong>cortes precisos y profundos</strong> en superficies de concreto y asfalto, ofreciendo un excelente desempeño en trabajos de construcción, mantenimiento y reparación de pavimentos. Su diseño robusto y funcional permite trabajar con eficiencia en diferentes aplicaciones, como la elaboración de <strong>juntas de expansión, mantenimiento de carreteras, instalación de tuberías, rehabilitación de pisos y cortes en superficies de concreto</strong>.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Cuenta con capacidad para utilizar <strong>discos de corte de hasta 20 pulgadas</strong> y alcanzar una <strong>profundidad máxima de 190 mm</strong>, lo que permite realizar cortes de gran profundidad con precisión y estabilidad. Su <strong>motor a gasolina</strong> proporciona la potencia necesaria para afrontar las exigencias del trabajo en obra.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Integra un <strong>tanque de agua de 28 litros</strong> que permite suministrar agua al disco durante la operación, favoreciendo el control del polvo y la refrigeración durante el corte. Además, incorpora un <strong>lector de profundidad</strong> para regular y supervisar el corte, <strong>manubrio ajustable con sistema antivibración</strong> y <strong>botón de paro de emergencia</strong>, características que contribuyen a una operación más cómoda, segura y controlada.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su estructura reforzada, <strong>sistema de desplazamiento mediante ruedas de hule</strong> y <strong>accionamiento mecánico mediante retráctil</strong> hacen de la CCT12-2.0 una solución práctica y confiable para profesionales que requieren precisión, resistencia y rendimiento en sus trabajos de corte.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas – CIPSA CCT12-2.0</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'CIPSA'],
                          ['Modelo', 'CCT12-2.0'],
                          ['Motor', 'Gasolina'],
                          ['Diámetro máximo de disco', '20"'],
                          ['Profundidad máxima de corte', '190 mm'],
                          ['Tanque de agua', '28 L'],
                          ['Lector de profundidad', 'Sí'],
                          ['Manubrio', 'Ajustable con sistema antivibración'],
                          ['Botón paro de emergencia', 'Sí'],
                          ['Ruedas', 'Hule'],
                          ['Encendido', 'Mecánico retráctil'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'allanadora-mpower-jc436' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    La <strong>Allanadora MPOWER JC436</strong> de 36 pulgadas es un equipo diseñado para realizar trabajos de <strong>alisado y acabado superficial en pisos de concreto</strong>, proporcionando superficies uniformes, lisas y de excelente calidad en menor tiempo.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su <strong>diseño de operación manual</strong> permite un manejo práctico y un control preciso durante el proceso de acabado. Está equipada con <strong>cuatro aspas de acero</strong> y un sistema de rotación que facilita la distribución uniforme del trabajo sobre la superficie, ayudando a obtener resultados profesionales.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Es ideal para proyectos de <strong>construcción industrial, comercial y residencial</strong>, especialmente en losas, firmes y pisos de concreto que requieren un acabado uniforme y de alta calidad.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Gracias a su <strong>estructura resistente, dimensiones compactas y facilidad de maniobra</strong>, la MPOWER JC436 es una excelente alternativa para optimizar los tiempos de trabajo y mejorar la eficiencia en obra.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características principales</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Diámetro de trabajo de 36 pulgadas (914.4 mm).</li>
                    <li>Sistema de operación manual.</li>
                    <li>Equipada con cuatro aspas de allanado.</li>
                    <li>Velocidad de trabajo de 60 a 100 RPM.</li>
                    <li>Aspas estándar tipo americano.</li>
                    <li>Diseño compacto para facilitar su manejo.</li>
                    <li>Estructura resistente para trabajos de construcción.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'MPOWER'],
                          ['Modelo', 'JC436'],
                          ['Diámetro de trabajo', '914.4 mm (36")'],
                          ['Número de aspas', '4'],
                          ['Tipo de aspas', 'Estándar americanas'],
                          ['Velocidad de allanado', '60–100 RPM'],
                          ['Filtro de aire', 'Tipo semiseco'],
                          ['Peso', '56.5 kg'],
                          ['Dimensiones de empaque', '980 × 980 × 340 mm'],
                          ['Preparación de motor', 'Compatible con motor MPOWER de 5.5 HP'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'regla-vibratoria-modular-6mts' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    La <strong>regla vibratoria modular de 6 metros</strong> es un equipo diseñado para facilitar el <strong>vibrado y nivelación de concreto</strong> en superficies amplias, proporcionando un acabado uniforme y profesional en trabajos de construcción.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su <strong>estructura modular</strong> permite trabajar en grandes extensiones de concreto, mientras que su <strong>sistema de vibración</strong> contribuye a distribuir y compactar el material durante el proceso de enrasado. Es una excelente opción para proyectos que requieren eficiencia, precisión y calidad en el acabado de losas y pavimentos de concreto.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Aplicaciones</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Pavimentación de calles y carreteras</li>
                    <li>Colado de losas de concreto</li>
                    <li>Pisos industriales</li>
                    <li>Estacionamientos</li>
                    <li>Plataformas y superficies amplias de concreto</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Ventajas</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Diseño modular para facilitar el montaje y transporte</li>
                    <li>Permite trabajar en superficies extensas</li>
                    <li>Ayuda a mejorar la uniformidad del concreto</li>
                    <li>Ideal para trabajos de construcción y pavimentación</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'MACON'],
                          ['Modelo', 'SC-REVB-21'],
                          ['Tipo de equipo', 'Regla vibratoria modular'],
                          ['Longitud de trabajo', '6 metros'],
                          ['Motor', 'Mpower'],
                          ['Potencia del motor', '9 HP'],
                          ['Configuración', 'Módulos de 2 metros'],
                          ['Aplicación', 'Vibrado y nivelación de concreto'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'allanadora-de-concreto-marshalltown' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    La <strong>allanadora de concreto MARSHALLTOWN</strong> está diseñada para optimizar los trabajos de <strong>nivelación, alisado y acabado de superficies de concreto</strong>, proporcionando resultados uniformes, planos y de apariencia profesional. Su funcionamiento permite agilizar el proceso de acabado, reducir el esfuerzo operativo y mejorar la eficiencia en obra.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Cuenta con un <strong>sistema de cuatro aspas</strong> que facilita el trabajo sobre superficies amplias, una <strong>caja de engranajes de alto rendimiento</strong> que optimiza la transmisión de torque y un <strong>sistema de embrague centrífugo</strong> que permite un arranque suave y cambios de velocidad eficientes.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su diseño incorpora una <strong>estructura de protección</strong>, <strong>interruptor de seguridad</strong> y <strong>ganchos de elevación</strong> que facilitan su manipulación y transporte. Además, dispone de una <strong>puerta de servicio</strong> que permite acceder a los componentes inferiores para simplificar las labores de mantenimiento.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Ideal para:</strong> trabajos de acabado de pisos y losas de concreto en proyectos de construcción residencial, comercial e industrial.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Modelos disponibles y especificaciones</h3>
                  <div className="overflow-x-auto rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100 border-b border-slate-200">
                          <th className="p-3 text-left font-semibold text-slate-700">Especificación</th>
                          <th className="p-3 text-left font-semibold text-slate-700">M365</th>
                          <th className="p-3 text-left font-semibold text-slate-700">M369</th>
                          <th className="p-3 text-left font-semibold text-slate-700">M4611</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          ['Marca', 'Marshalltown', 'Marshalltown', 'Marshalltown'],
                          ['Tipo', 'Allanadora', 'Allanadora', 'Allanadora'],
                          ['Diámetro de trabajo', '36" (914 mm)', '36" (914 mm)', '46" (1168 mm)'],
                          ['Motor', '160–260 cc', '270–390 cc', '390–450 cc'],
                          ['Potencia de referencia', '5 HP', 'Según motor instalado', '14 HP'],
                          ['Número de aspas', '4', '4', '4'],
                          ['Velocidad del rotor', '50–130 RPM', '50–130 RPM', '50–130 RPM'],
                          ['Sistema de embrague', 'Centrífugo', 'Centrífugo', 'Centrífugo'],
                          ['Ajuste de aspas', 'Manual por perilla', 'Manual por perilla', 'Manual por perilla'],
                          ['Peso aproximado', '99 kg', '117 kg', '131 kg'],
                        ].map(([label, m365, m369, m4611], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{m365}</td>
                            <td className="p-3 text-slate-800">{m369}</td>
                            <td className="p-3 text-slate-800">{m4611}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'cortadora-a-gasolina-makita-dpc7331' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    La <strong>cortadora a gasolina Makita DPC7331</strong> está diseñada para realizar <strong>cortes precisos y eficientes</strong> en materiales de construcción como <strong>concreto y asfalto</strong>. Cuenta con un potente motor de <strong>2 tiempos de 73 cc y 4.2 kW de potencia</strong>, que permite alcanzar una profundidad de corte de hasta <strong>122 mm</strong>.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su <strong>sistema de filtración de aire</strong> ayuda a proteger el motor contra el polvo y la suciedad, mientras que su diseño ergonómico facilita el manejo durante las jornadas de trabajo. Es una herramienta ideal para <strong>trabajos de construcción, obra civil y mantenimiento de superficies</strong>.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características principales</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Motor de gasolina de 2 tiempos.</li>
                    <li>Potencia de 4.2 kW (5.7 HP).</li>
                    <li>Cilindrada de 73 cc.</li>
                    <li>Disco de 14 pulgadas (350 mm).</li>
                    <li>Profundidad máxima de corte de 122 mm.</li>
                    <li>Sistema de filtración de aire para mayor protección del motor.</li>
                    <li>Diseño ergonómico para facilitar su manejo.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas – Makita DPC7331</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Diámetro de disco', '350 mm (14")'],
                          ['Desplazamiento', '73 cc'],
                          ['Profundidad máx. de corte', '122 mm (4-13/16")'],
                          ['Velocidad de carga', '4,300 rpm'],
                          ['Vel. circunferencial', '80 m/s'],
                          ['Poder del motor', '4.2 kW / 5.7 HP'],
                          ['Tanque de combustible', '1.1 L'],
                          ['Longitud total', '800 mm (31-1/2")'],
                          ['Peso neto', '9.7 kg (21.4 lbs)'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'motor-15-hp' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Motor a gasolina MPower de 15 HP</strong>, diseñado para proporcionar potencia y rendimiento confiable en equipos de construcción y aplicaciones que requieren fuerza de trabajo. Su configuración <strong>monocilíndrica de 4 tiempos</strong> con tecnología <strong>OHV</strong>, sistema de enfriamiento por aire y arranque manual ofrece una operación práctica, mantenimiento sencillo y gran versatilidad.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características principales</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Motor monocilíndrico de 4 tiempos.</li>
                    <li>Tecnología OHV.</li>
                    <li>Arranque manual retráctil.</li>
                    <li>Sistema de enfriamiento por aire.</li>
                    <li>Eje horizontal con cuñero de 1".</li>
                    <li>Tanque de combustible de 6.5 litros.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Aplicaciones</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Revolvedoras de concreto.</li>
                    <li>Vibradores de concreto.</li>
                    <li>Placas vibratorias.</li>
                    <li>Reglas vibratorias.</li>
                    <li>Equipos de construcción compatibles.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas – Motor Mpower 15 HP</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'MPower'],
                          ['Modelo', '190F-B'],
                          ['Potencia máxima', '15 HP'],
                          ['Desplazamiento', '420 cc'],
                          ['Tipo de motor', 'Gasolina, OHV, 4 tiempos'],
                          ['Configuración', 'Monocilíndrico'],
                          ['Velocidad del motor', '3,600 RPM'],
                          ['Diámetro × carrera', '90 × 66 mm'],
                          ['Relación de compresión', '8.8:1'],
                          ['Torque máximo', '23.5 N·m / 2,500 RPM'],
                          ['Sistema de ignición', 'Transistorizado sin contacto'],
                          ['Sistema de arranque', 'Manual'],
                          ['Filtro de aire', 'Dual'],
                          ['Capacidad de combustible', '6.5 L'],
                          ['Capacidad de aceite', '1.1 L'],
                          ['Consumo de combustible', '3.1 L/h'],
                          ['Tipo de flecha', 'Cuñero 1"'],
                          ['Peso neto', '31 Kg'],
                          ['Dimensiones', '470 × 435 × 495 mm'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'vibrador-para-concreto-externo-wacker-neuson-dfac' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Los <strong>vibradores externos de Wacker Neuson</strong> ofrecen un rendimiento excepcional en el llenado, la compactación, el transporte y el tamizado de material a granel. Gracias a sus <strong>3,000 revoluciones por minuto como máximo</strong>, se encargan de mantener el material a granel en movimiento continuo, evitan que se formen aglomeraciones y, de este modo, está listo para su uso posterior.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    <strong>Motor asíncrono de régimen estable.</strong> Gracias al potente motor eléctrico con un número de revoluciones estable, el equipo ofrece un alto y fiable rendimiento en funcionamiento continuo.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas – Modelo AR 26</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Corriente Nominal', '1,3 A'],
                          ['Tensión Nominal', '230 V'],
                          ['Frecuencia Nominal', '60 Hz'],
                          ['Potencia Nominal (P)', '0,4 kW'],
                          ['Fases', '3 –'],
                          ['Fuerza Centrífuga', '3 kN'],
                          ['Fuerza Centrífuga Máx.', '3,44 kN'],
                          ['Longitud', '274 mm'],
                          ['Anchura', '190 mm'],
                          ['Altura', '102 mm'],
                          ['Peso', '5,42 Kg'],
                          ['Ensamblado masa excéntrica / posición lateral 1', '18,0'],
                          ['Ensamblado masa excéntrica / posición lateral 2', '4,0'],
                          ['Modelo de Motor', 'Motor asíncrono'],
                          ['Cuadro indic. Funcionamiento', 'No'],
                          ['Ajuste de la Frecuencia', 'No'],
                          ['Índice de Protección', 'I / Conexión a tierra'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'vibrador-para-concreto-de-alta-frecuencia-i-spyder-dfac' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El <strong>i-SPYDER de ENAR</strong> es un sistema de vibración de concreto de última generación que incorpora un <strong>convertidor electrónico integrado</strong>, diseñado para proporcionar un funcionamiento eficiente, confiable y de alto desempeño.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Ofrece hasta <strong>3 veces más fuerza</strong> que un vibrador convencional, gracias a su cabezal con <strong>tratamiento térmico</strong>, que proporciona mayor resistencia al desgaste, la abrasión y el rozamiento durante su operación. Esto se traduce en una mayor vida útil y un rendimiento constante incluso en condiciones de trabajo exigentes.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su <strong>manguera de 7 metros</strong> de longitud brinda mayor alcance y libertad de movimiento en obra, mientras que su diseño compacto y ligero facilita la manipulación, el transporte y las jornadas prolongadas de trabajo.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características principales</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-6 space-y-2">
                    <li><strong>Convertidor electrónico integrado:</strong> alimenta directamente el vibrador de alta frecuencia, por lo que está listo para enchufar y trabajar.</li>
                    <li><strong>Alto rendimiento:</strong> frecuencia de vibración de 12,000 vibraciones por minuto (vpm).</li>
                    <li><strong>Cabezal reforzado:</strong> tratamiento térmico que mejora la resistencia al desgaste y prolonga su durabilidad.</li>
                    <li><strong>Mayor alcance:</strong> manguera estándar de 7 metros para facilitar el trabajo en diferentes zonas de la obra.</li>
                    <li><strong>Diseño compacto y ligero:</strong> facilita su manejo y operación.</li>
                    <li><strong>Arranque progresivo:</strong> evita picos de corriente durante el encendido, protegiendo el equipo.</li>
                    <li><strong>Indicador LED tricolor:</strong> permite identificar visualmente las incidencias y el estado de funcionamiento mediante el sistema Pair i-Spyder Button.</li>
                    <li><strong>Sistema PRCD opcional:</strong> desconecta automáticamente el equipo ante una fuga de corriente de 10 mA, proporcionando mayor protección al usuario y al equipo.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Modelos disponibles</h3>
                  <div className="overflow-x-auto rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-100">
                        <tr>
                          <th className="p-3 text-left font-semibold text-slate-700">Modelo</th>
                          <th className="p-3 text-left font-semibold text-slate-700">Peso total (Kg)</th>
                          <th className="p-3 text-left font-semibold text-slate-700">Longitud (mm)</th>
                          <th className="p-3 text-left font-semibold text-slate-700">Diámetro (mm)</th>
                          <th className="p-3 text-left font-semibold text-slate-700">Entrada potencia (kW)</th>
                          <th className="p-3 text-left font-semibold text-slate-700">Rendimiento (m³/h)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          ['I-SPYDER 230V-38', '13', '370', '38', '0,75', 'Hasta 20'],
                          ['I-SPYDER 230V-50', '17', '365', '50', '1,1', 'Hasta 30'],
                          ['I-SPYDER 230V-60', '19', '400', '58', '1,5', 'Hasta 35'],
                        ].map((row, i) => (
                          <tr key={row[0]} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            {row.map((cell, j) => (
                              <td key={j} className="p-3 text-slate-800">{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'fundas-para-corbata' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Fundas para tirante plano usado en cimbras metálicas. Tienen como función envolver las corbatas (las cuales anclan un molde con otro), permitiendo que estas se recuperen una vez el concreto haya fraguado y endurecido, quedando así ahogadas en él.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Elementos fabricados de <strong>poliuretano tipo &quot;bajo-alfombra&quot;</strong>. Producto 100% compatible con el concreto.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Usar fundas para corbatas de cimbra ayuda a controlar la separación entre los paneles de la cimbra y mantiene alineado el sistema durante el colado. También facilita el desencofrado, porque la corbata sale con menos esfuerzo y no queda atrapada en el concreto.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Las fundas para corbatas de cimbra son una solución práctica para constructoras, cimbreros, residentes de obra y distribuidores de materiales para construcción que trabajan con muros, columnas, trabes y estructuras de concreto armado.
                  </p>
                  <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm md:text-base text-slate-800">
                      <strong>Importante:</strong> Las fundas están diseñadas para evitar el deterioro o anclaje de las corbatas con el concreto y así recuperar el 100% de las corbatas. Es necesario utilizar fundas de la densidad adecuada de acuerdo al espesor de los muros.
                    </p>
                  </div>
                </div>
              ) : product.slug === 'corbata-tirante-plano' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Los tirantes planos son recuperables con una vida útil de hasta 20 usos. Funcionan con la cimbra metálica únicamente; el tirante plano se encarga de proporcionar el espesor del muro y absorber la presión originada por el empuje del concreto. Su longitud varía según la necesidad de la obra.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones:</h3>
                  <ol className="list-decimal list-inside text-sm md:text-base text-slate-800 mb-4 space-y-2">
                    <li>Para una altura de 2.40 m se deben colocar mínimo 9 tirantes planos a lo largo de los 2.40 m, pero en la base la distancia es de 15 cm y 30 cm, después a cada 30 cm hasta llegar a 2.40 m.</li>
                    <li>La velocidad de colado no debe sobrepasar 1.40 m/hr, esto quiere decir que en una hora se alcanzará la altura de 1.00 m.</li>
                    <li>Al armar la cimbra antes del colado, no debe de aplicarse fuerza excesiva a las cuñas porque se podría degollar el tirante plano en la parte del orificio.</li>
                  </ol>
                </div>
              ) : product.slug === 'escalerilla-para-muros' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    La escalerilla es un armado electrosoldado formado con dos alambres longitudinales lisos y alambres transversales perpendiculares soldados entre sí. Se coloca entre los muros para evitar grietas y sirve como refuerzo horizontal para los muros de mampostería reforzados; también se puede colocar cada dos o tres hiladas, según sean las necesidades de la obra.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Usos:</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Refuerzo horizontal en muros de mampostería.</li>
                    <li>Complemento de refuerzo con los castillos.</li>
                    <li>Normalmente se coloca a cada dos hiladas.</li>
                    <li>Se puede utilizar con castillos ahogados como con castillos normales.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características:</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Soldadura por resistencia eléctrica.</li>
                    <li>Alambres calibre 10.</li>
                    <li>Tramos de 30 metros.</li>
                    <li>Transversales unidos mediante soldadura.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Ventajas:</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Alta resistencia a la fluencia.</li>
                    <li>Proporciona estabilidad e integridad en las construcciones con muros de mampostería.</li>
                    <li>Capacidad de sostener cargas verticales ante la acción de un sismo.</li>
                    <li>Disminuye la aparición de grietas en los muros por hundimientos de la cimentación.</li>
                    <li>Soldado uniforme y limpio.</li>
                  </ul>
                </div>
              ) : product.slug === 'conector-para-varilla' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El conector de varilla es un sistema de conexión mecánica diseñado para unir dos barras de acero de refuerzo de manera eficiente, segura y confiable. Su función principal es garantizar la continuidad del acero de refuerzo en elementos estructurales de concreto, proporcionando una unión resistente que contribuye al desempeño y estabilidad de las estructuras.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Gracias a su diseño, permite realizar el acoplamiento de varilla con mayor rapidez y facilidad, reduciendo la necesidad de procedimientos tradicionales de traslape, amarres o conexiones que requieren trabajos adicionales. Es una solución práctica para proyectos de construcción que buscan optimizar los tiempos de instalación, mejorar la productividad en obra y contar con conexiones mecánicas de alto desempeño.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Principales beneficios:</h3>
                  <ul className="list-disc list-inside text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li><strong>Conexión eficiente:</strong> permite unir varilla con varilla mediante un sistema de acoplamiento mecánico.</li>
                    <li><strong>Instalación práctica:</strong> su diseño facilita el proceso de montaje y reduce operaciones adicionales.</li>
                    <li><strong>Ahorro de tiempo:</strong> contribuye a agilizar los trabajos de armado del acero de refuerzo.</li>
                    <li><strong>Resistencia mecánica:</strong> está diseñado para proporcionar una conexión con capacidad de resistencia a la tensión.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones por modelo</h3>
                  <div className="overflow-x-auto">
                    <div className="overflow-hidden rounded-xl border shadow-sm">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-blue-600 text-white">
                            <th className="p-3 text-left">Modelo</th>
                            <th className="p-3 text-left">Calibre en Acero</th>
                            <th className="p-3 text-left">Longitud (mm)</th>
                            <th className="p-3 text-left">Peso (kg)</th>
                            <th className="p-3 text-left">Diámetro Interno (mm)</th>
                            <th className="p-3 text-left">Diámetro Externo (mm)</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b"><td className="p-3 font-bold">COUPLER #5</td><td className="p-3">Hasta varilla #5 (5/8&quot;)</td><td className="p-3">114</td><td className="p-3">0.6</td><td className="p-3">20</td><td className="p-3">38</td></tr>
                          <tr className="border-b bg-slate-50"><td className="p-3 font-bold">COUPLER #6</td><td className="p-3">Hasta varilla #6 (3/8&quot;)</td><td className="p-3">126</td><td className="p-3">0.8</td><td className="p-3">23</td><td className="p-3">43</td></tr>
                          <tr className="border-b"><td className="p-3 font-bold">COUPLER #8</td><td className="p-3">Hasta varilla #8 (1&quot;)</td><td className="p-3">151</td><td className="p-3">1.7</td><td className="p-3">29</td><td className="p-3">56</td></tr>
                          <tr className="border-b bg-slate-50"><td className="p-3 font-bold">COUPLER #10</td><td className="p-3">Hasta varilla #10 (1 1/4&quot;)</td><td className="p-3">172</td><td className="p-3">3</td><td className="p-3">36</td><td className="p-3">69</td></tr>
                          <tr><td className="p-3 font-bold">COUPLER #12</td><td className="p-3">Hasta varilla #12 (1 1/2&quot;)</td><td className="p-3">203</td><td className="p-3">5.1</td><td className="p-3">42</td><td className="p-3">82</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : product.slug === 'polipasto-umacon-pu-500k' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El <strong>polipasto UMACON PU-500K</strong> es un equipo de elevación diseñado para facilitar el <strong>movimiento vertical de materiales en obras de construcción</strong>. Cuenta con una capacidad de carga de hasta <strong>500 kg</strong>, motor eléctrico de <strong>3 HP</strong> y cable de acero de <strong>60 metros</strong>.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su <strong>sistema autofrenante</strong> proporciona mayor seguridad durante la operación, bloqueando el equipo ante interrupciones del suministro eléctrico. Es una solución práctica y resistente para trabajos profesionales de carga y descarga de materiales.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características principales</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Capacidad de elevación de hasta 500 kg.</li>
                    <li>Motor eléctrico de 3 HP.</li>
                    <li>Cable de acero de 60 metros.</li>
                    <li>Sistema de frenado automático.</li>
                    <li>Estructura de soporte tipo trípode.</li>
                    <li>Giro de 360°.</li>
                    <li>Diseñado para trabajos de construcción y elevación de materiales.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Aplicaciones</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Elevación de materiales de construcción.</li>
                    <li>Obras civiles y edificaciones.</li>
                    <li>Trabajos de remodelación.</li>
                    <li>Movimiento vertical de herramientas y suministros.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'UMACON'],
                          ['Modelo', 'PU-500K / PU-500K/60'],
                          ['Tipo', 'Polipasto eléctrico tipo pluma'],
                          ['Capacidad máxima', '500 kg'],
                          ['Potencia del motor', '3 HP'],
                          ['Voltaje', '220 V'],
                          ['Alimentación', 'Trifásica'],
                          ['Frecuencia', '60 Hz'],
                          ['Amperaje', '18–20 A'],
                          ['Longitud del cable', '60 m'],
                          ['Diámetro del cable', '6 mm (1/4")'],
                          ['Carga de ruptura del cable', '2,680 kg'],
                          ['Velocidad de elevación', '20 m/min'],
                          ['Ángulo de giro', '360°'],
                          ['Base de instalación', 'Trípode de acero'],
                          ['Dimensiones de trabajo', '140 × 290 × 210 cm'],
                          ['Peso aproximado', '150 kg'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'bacha-para-concreto-felsa' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    La <strong>bacha para concreto FELSA</strong> es un equipo diseñado para el <strong>transporte y elevación de concreto y materiales de construcción</strong> en obra. Su estructura resistente, sistema de <strong>descarga tipo almeja</strong> y <strong>punto de elevación abatible</strong> permiten realizar maniobras de traslado y vaciado de materiales de manera práctica y controlada.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Está disponible en tres capacidades: <strong>573.41, 764.55 y 1,146.83 litros</strong>, adaptándose a diferentes necesidades de trabajo en proyectos de construcción. Es ideal para colados, cimentaciones y elevación de materiales mediante <strong>grúa torre</strong>.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Aplicaciones principales</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Elevación y transporte de concreto.</li>
                    <li>Movimiento de grava y arena.</li>
                    <li>Transporte de tabique y materiales de construcción.</li>
                    <li>Manejo de desperdicio y escombro.</li>
                    <li>Trabajos de colado y vaciado en diferentes niveles de obra.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Modelos disponibles</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li><strong>FELSA FB-750:</strong> capacidad de ¾ de yarda cúbica. Cuenta con compuerta de descarga tipo almeja, punto de elevación abatible y charola lateral desmontable.</li>
                    <li><strong>FELSA FB-1000:</strong> capacidad de 1 yarda cúbica. Su estructura resistente y sistema de descarga facilitan el suministro de concreto en diferentes áreas de trabajo.</li>
                    <li><strong>FELSA FB-1500:</strong> capacidad de 1½ yardas cúbicas, para trabajos que requieren movilizar mayores volúmenes de material. Incorpora compuerta tipo almeja, punto de elevación abatible y accesorios para descarga lateral y dirigida.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Tabla comparativa de modelos</h3>
                  <div className="overflow-x-auto rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100 border-b border-slate-200">
                          <th className="p-3 text-left font-semibold text-slate-700">Especificación</th>
                          <th className="p-3 text-left font-semibold text-slate-700">FB-750</th>
                          <th className="p-3 text-left font-semibold text-slate-700">FB-1000</th>
                          <th className="p-3 text-left font-semibold text-slate-700">FB-1500</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          ['Marca', 'FELSA', 'FELSA', 'FELSA'],
                          ['Capacidad', '¾ yd³', '1 yd³', '1½ yd³'],
                          ['Capacidad en litros', '573.41 L', '764.55 L', '1,146.83 L'],
                          ['Diámetro', '118 cm', '118 cm', '118 cm'],
                          ['Altura', '137 cm', '153 cm', '205 cm'],
                          ['Peso en seco aprox.', '250 kg', '350 kg', '400 kg'],
                          ['Descarga', 'Vertical y lateral', 'Vertical y lateral', 'Vertical, lateral y trompa de elefante'],
                          ['Fabricación', 'México', 'México', 'México'],
                        ].map(([label, fb750, fb1000, fb1500], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800 align-top">{fb750}</td>
                            <td className="p-3 text-slate-800 align-top">{fb1000}</td>
                            <td className="p-3 text-slate-800 align-top">{fb1500}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'bailarina' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    La <strong>bailarina compactadora ADIR 9179</strong> es un equipo de construcción diseñado para <strong>compactar suelos</strong> mediante un sistema de impacto vertical. Cuenta con un <strong>motor a gasolina Honda de 6.5 HP</strong> que proporciona la potencia necesaria para realizar trabajos de compactación en terrenos cohesivos y semicohesivos.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su <strong>diseño compacto</strong> permite trabajar en espacios reducidos, como zanjas, cimentaciones, excavaciones y áreas de difícil acceso. Ofrece una <strong>fuerza de impacto de 13 kN</strong> y un sistema de operación que facilita la compactación uniforme del terreno.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Ideal para trabajos de preparación de superficies y estabilización de suelos en proyectos de construcción y obra civil.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Aplicaciones</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Compactación de zanjas y excavaciones.</li>
                    <li>Preparación de terrenos para cimentaciones.</li>
                    <li>Compactación de rellenos.</li>
                    <li>Trabajos de pavimentación.</li>
                    <li>Compactación de suelos cohesivos y semicohesivos.</li>
                    <li>Preparación de superficies para banquetas y construcción.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Ventajas</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Motor Honda de 6.5 HP.</li>
                    <li>Alto rendimiento de compactación.</li>
                    <li>Fuerza de impacto de 13 kN.</li>
                    <li>Diseño compacto para áreas de difícil acceso.</li>
                    <li>Operación mediante combustible a gasolina.</li>
                    <li>Adecuada para trabajos de construcción y obra civil.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'ADIR'],
                          ['Modelo', '9179'],
                          ['Tipo de equipo', 'Bailarina compactadora'],
                          ['Tipo de motor', 'Honda'],
                          ['Combustible', 'Gasolina'],
                          ['Potencia del motor', '6.5 HP'],
                          ['Velocidad del motor', '3,600 RPM'],
                          ['Fuerza de impacto', '13 kN'],
                          ['Impactos por minuto', '450–680'],
                          ['Altura de impacto', '40–70 mm'],
                          ['Velocidad de avance', '9–12 m/min'],
                          ['Dimensiones de zapata', '330 × 300 mm'],
                          ['Rendimiento', '200 m²/h'],
                          ['Capacidad del tanque', '2.2 litros'],
                          ['Tipo de aceite', 'SAE 15W-40'],
                          ['Peso sin tara', '82 kg'],
                          ['Peso con tara', '96 kg'],
                          ['Largo', '82 cm'],
                          ['Ancho', '60 cm'],
                          ['Alto', '120 cm'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'bailarina-compactadora-oakland-ah-gx160' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    La <strong>bailarina compactadora OAKLAND AH-GX160</strong> es un equipo diseñado para la <strong>compactación de suelos</strong> mediante un sistema de impacto vertical. Incorpora un <strong>motor Honda GX160 de gasolina con potencia de 5.5 HP</strong>, que proporciona un funcionamiento eficiente para trabajos de compactación en terrenos cohesivos y semicohesivos.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su <strong>diseño compacto</strong> facilita la operación en espacios reducidos, zanjas, excavaciones y áreas de difícil acceso. Cuenta con una <strong>fuerza de impacto de 12 kN</strong> y una <strong>zapata de compactación de 330 × 290 mm</strong>, ideal para trabajos de preparación de terrenos, rellenos y construcción de caminos.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características principales</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Motor Honda GX160 a gasolina, 4 tiempos, de 5.5 HP.</li>
                    <li>Fuerza de impacto de 12 kN.</li>
                    <li>De 640 a 680 impactos por minuto.</li>
                    <li>Zapata de compactación de 330 × 290 mm.</li>
                    <li>Diseño compacto para espacios reducidos y áreas de difícil acceso.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Aplicaciones</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Compactación de terrenos cohesivos y semicohesivos.</li>
                    <li>Trabajos en zanjas y excavaciones.</li>
                    <li>Preparación de terrenos y rellenos.</li>
                    <li>Construcción de caminos.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca comercial', 'OAKLAND'],
                          ['Modelo', 'AH-GX160'],
                          ['Tipo de equipo', 'Bailarina compactadora'],
                          ['Motor', 'Honda GX160'],
                          ['Tipo de motor', 'Gasolina, 4 tiempos'],
                          ['Potencia', '5.5 HP'],
                          ['Velocidad del motor', '3,600 RPM'],
                          ['Fuerza de impacto', '12 kN'],
                          ['Impactos por minuto', '640–680'],
                          ['Altura de impacto', '40–75 mm'],
                          ['Velocidad de avance', '9–12 m/min'],
                          ['Dimensiones de zapata', '330 × 290 mm'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'bailarina-compactadora-husqvarna-lt-6005' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    La <strong>bailarina compactadora Husqvarna LT 6005</strong> está diseñada para ofrecer una <strong>compactación eficiente y uniforme</strong> en terrenos granulares y cohesivos, como grava, arena, arcilla y suelos húmedos. Equipada con un <strong>motor Honda GXR120 de alto rendimiento</strong>, proporciona una excelente fuerza de impacto y maniobrabilidad, siendo ideal para trabajos en zanjas, excavaciones y espacios reducidos.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Su <strong>diseño ergonómico</strong> facilita la operación y el mantenimiento, convirtiéndola en una solución confiable para proyectos de construcción.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Beneficios</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Compactación eficiente en espacios reducidos.</li>
                    <li>Motor Honda de reconocida confiabilidad.</li>
                    <li>Excelente maniobrabilidad y control.</li>
                    <li>Diseño compacto y resistente.</li>
                    <li>Fácil mantenimiento y operación.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Aplicaciones</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Compactación de grava, arena, arcilla y suelos húmedos.</li>
                    <li>Trabajos en zanjas y excavaciones.</li>
                    <li>Espacios angostos, por ejemplo junto a pilares y tuberías.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'Husqvarna'],
                          ['Modelo', 'LT 6005'],
                          ['Tipo de equipo', 'Bailarina compactadora / Pisón'],
                          ['Motor', 'Honda GXR120'],
                          ['Tipo de motor', 'Gasolina, 4 tiempos'],
                          ['Potencia publicada', '2.7 kW'],
                          ['Potencia aproximada', '3.6 HP'],
                          ['Sistema de arranque', 'Manual'],
                          ['Ancho de zapata', '280 mm (11")'],
                          ['Largo de zapata', '330 mm'],
                          ['Peso', '69 kg'],
                          ['Velocidad de trabajo', '16.5 m/min'],
                          ['Frecuencia de vibración', '11.9 Hz (714 rpm)'],
                          ['Capacidad del tanque', '3 litros'],
                          ['Largo', '726 mm'],
                          ['Ancho', '345 mm'],
                          ['Alto', '1,084 mm'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : product.slug === 'rodillo-vibratorio-sencillo-cipsa-pr8ha' ? (
                <div className="product-description font-sans">
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    El <strong>rodillo vibratorio sencillo CIPSA PR8HA</strong> está diseñado para ofrecer una <strong>compactación eficiente y uniforme</strong> en trabajos de bacheo, pavimentación, caminos y estacionamientos. Su sistema de vibración y rodillo liso permite compactar <strong>bases granulares, suelos cohesivos y superficies asfálticas</strong>.
                  </p>
                  <p className="text-sm md:text-base text-slate-800 mb-4">
                    Cuenta con <strong>transmisión hidrostática</strong>, sistema de riego de agua, manubrio ajustable con aislamiento contra vibraciones y raspadores de limpieza, proporcionando un manejo práctico, mayor control y un excelente desempeño en obra.
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Características principales</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li><strong>Sistema de riego de agua:</strong> ayuda a evitar que el asfalto se adhiera al rodillo durante la compactación.</li>
                    <li><strong>Transmisión hidrostática:</strong> permite controlar el desplazamiento del equipo.</li>
                    <li><strong>Manubrio ajustable:</strong> cuenta con aislamiento para reducir las vibraciones transmitidas al operador.</li>
                    <li><strong>Raspadores de limpieza:</strong> ayudan a mantener limpia la superficie del rodillo.</li>
                    <li><strong>Embrague mecánico:</strong> proporciona un sistema de accionamiento durable.</li>
                    <li><strong>Rodillo de apoyo:</strong> facilita las maniobras y el manejo.</li>
                    <li><strong>Ganchos de transporte:</strong> permiten facilitar su traslado.</li>
                    <li><strong>Botón de paro de emergencia:</strong> contribuye a la seguridad durante la operación.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Aplicaciones</h3>
                  <ul className="list-disc pl-5 text-sm md:text-base text-slate-800 mb-4 space-y-1">
                    <li>Trabajos de bacheo y pavimentación.</li>
                    <li>Caminos y estacionamientos.</li>
                    <li>Compactación de bases granulares, suelos cohesivos y superficies asfálticas.</li>
                  </ul>
                  <h3 className="text-base font-bold text-slate-900 mt-6 mb-3">Especificaciones técnicas</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ['Marca', 'CIPSA'],
                          ['Modelo', 'PR8HA'],
                          ['Tipo', 'Rodillo vibratorio sencillo'],
                          ['Tipo de rodillo', 'Sencillo y liso'],
                          ['Combustible', 'Gasolina'],
                          ['Sistema de arranque', 'Retráctil / eléctrico y retráctil'],
                          ['Motores con arranque retráctil', 'Honda GX270H de 9 HP, Honda GX390 de 13 HP, MPower de 9 y 13 HP, Kohler de 9.5 HP'],
                          ['Motor con arranque eléctrico y retráctil', 'Honda GX340 de 11 HP'],
                          ['Peso de operación', '524 kg'],
                          ['Transmisión', 'Hidrostática'],
                          ['Fuerza centrífuga', '1,730 kg'],
                          ['Fuerza lineal dinámica', '21 kg/cm'],
                          ['Amplitud', '0.50 mm'],
                          ['Frecuencia de vibración', '4,400 VPM'],
                          ['Velocidad de avance', '0–67 m/min'],
                          ['Pendiente máxima', '25°'],
                          ['Ancho de rodillo', '740 mm'],
                          ['Diámetro del rodillo', '580 mm'],
                          ['Ancho del equipo', '881 mm'],
                          ['Tanque de agua', '26 litros'],
                        ].map(([label, value], i) => (
                          <tr key={label} className={`border-b border-slate-200 ${i % 2 === 1 ? 'bg-slate-50' : ''}`}>
                            <td className="p-3 font-medium text-slate-700 align-top">{label}</td>
                            <td className="p-3 text-slate-800">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="prose prose-lg text-muted-foreground" dangerouslySetInnerHTML={{ __html: product.description || '' }} />
              )}

              {medidaAttribute && medidaAttribute.terms.length > 0 && product.slug !== 'puntal-metalico-extensible-italiano' && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold mb-2">Medidas Disponibles:</h3>
                  <div className="flex flex-wrap gap-2">
                    {medidaAttribute.terms.map((term: AttributeTerm) => (
                      <Badge key={term.id} variant="outline">{term.name}</Badge>
                    ))}
                  </div>
                </div>
              )}

              {product.slug === 'disco-separador-para-muro-de-concreto' && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold mb-3">Especificaciones por modelo</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="p-3 text-left">Clave</th>
                          <th className="p-3 text-left">Muros de Concreto con Acero al Centro</th>
                          <th className="p-3 text-left">Calibre de Acero</th>
                          <th className="p-3 text-left">Empaque</th>
                          <th className="p-3 text-left">(grs)</th>
                          <th className="p-3 text-left">Empaque (kgs)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="p-3 font-bold">DS125</td><td className="p-3">8 cm</td><td className="p-3">1/8&quot; hasta ½&quot;</td><td className="p-3">700</td><td className="p-3">18.0</td><td className="p-3">12.8</td></tr>
                        <tr className="border-b bg-slate-50"><td className="p-3 font-bold">DS150</td><td className="p-3">10 cm</td><td className="p-3">¼&quot; hasta ½&quot;</td><td className="p-3">500</td><td className="p-3">19.0</td><td className="p-3">9.7</td></tr>
                        <tr className="border-b"><td className="p-3 font-bold">DS175</td><td className="p-3">10 cm</td><td className="p-3">1/8&quot; hasta 5/16&quot;</td><td className="p-3">450</td><td className="p-3">16.0</td><td className="p-3">7.4</td></tr>
                        <tr className="border-b bg-slate-50"><td className="p-3 font-bold">DS200</td><td className="p-3">12 cm</td><td className="p-3">¼&quot; hasta 5/8&quot;</td><td className="p-3">250</td><td className="p-3">24.0</td><td className="p-3">6.2</td></tr>
                        <tr><td className="p-3 font-bold">DS250</td><td className="p-3">15 cm</td><td className="p-3">3/8&quot; hasta 1&quot;</td><td className="p-3">150</td><td className="p-3">57.0</td><td className="p-3">8.7</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-col gap-4">
                <Button size="lg" asChild>
                  <Link href="/contact">
                    Solicitar cotización
                  </Link>
                </Button>
                <WhatsAppButton url={whatsappUrl} />
                {fichaTecnicaUrls && fichaTecnicaUrls.map((url, i) => (
                  <Button
                    key={url}
                    size="lg"
                    asChild
                    className="h-auto py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-lg shadow-amber-500/40 ring-2 ring-amber-300 ring-offset-2 transition-transform hover:scale-[1.02]"
                  >
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-3"
                    >
                      <FileText className="w-6 h-6 shrink-0" />
                      <span className="flex flex-col items-start leading-tight">
                        <span className="text-base">{url.includes('ficha-tecnica-colocacion-') ? 'Descargar ficha de colocación' : `Descargar ficha técnica${fichaTecnicaUrls.length > 1 && !fichaTecnicaUrls.some((u) => u.includes('ficha-tecnica-colocacion-')) ? ` ${i + 1}` : ''}`}</span>
                        <span className="text-xs font-medium text-amber-50">PDF con medidas y especificaciones</span>
                      </span>
                      <Download className="w-5 h-5 shrink-0" />
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Banda de PVC - Detailed info sections below the grid */}
          {product.slug === 'banda-de-pvc-negra-ojillada' && (
            <div className="mt-16 space-y-12">
              {/* Usos */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">Usos</h3>
                <p className="text-muted-foreground mb-6">Para la retención de agua, con o sin presión en la junta fría de la unión de colados en:</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {['Canales', 'Cimentaciones', 'Ductos', 'Albercas', 'Sifones', 'Pisos', 'Muros', 'Vertedores'].map((uso) => (
                    <div key={uso} className="bg-card border rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow">
                      <span className="text-sm font-semibold text-slate-700">{uso}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cualidades */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Cualidades</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Absorción de movimientos</h4>
                    <p className="text-sm text-slate-700">Absorbe todos los movimientos tanto horizontales como verticales que las estructuras puedan sufrir sin desgarrarse ni cortarse.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Fácil adherencia</h4>
                    <p className="text-sm text-slate-700">Es fácilmente adherible debido a su naturaleza termoplástica.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Alta resistencia</h4>
                    <p className="text-sm text-slate-700">Tiene alta resistencia al envejecimiento. Conserva sus propiedades permanentemente.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Resistencia química</h4>
                    <p className="text-sm text-slate-700">Rechaza eficazmente la acción agresiva de las soluciones ácidas y alcalinas.</p>
                  </div>
                </div>
              </div>

              {/* Aplicación */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Aplicación</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-card border rounded-xl p-6 shadow-sm">
                    <h4 className="text-lg font-bold text-slate-700 mb-3">Disposición Vertical</h4>
                    <p className="text-sm text-slate-700 mb-2">Para canales, cimentaciones, ductos, albercas, muros, etc., que se colarán en dos o más etapas.</p>
                    <p className="text-sm text-slate-600">La solapa inferior de la banda deberá quedar ahogada a la mitad del espesor del primer colado. Para fijarla, se amarra con alambre recocido a través de los ojillos a la varilla.</p>
                  </div>
                  <div className="bg-card border rounded-xl p-6 shadow-sm">
                    <h4 className="text-lg font-bold text-slate-700 mb-3">Disposición Horizontal</h4>
                    <p className="text-sm text-slate-700 mb-2">Se emplea en losas, bases de albercas o en pavimentos de concreto.</p>
                    <p className="text-sm text-slate-600">Fijar el bulbo central entre dos tramos de la cimbra que contendrá el concreto. Amarrar las solapas (interna y externa) a través de los ojillos al acero y a la cimbra.</p>
                  </div>
                </div>
              </div>

              {/* Especificaciones Técnicas + Presentación side by side */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Especificaciones Técnicas</h3>
                  <div className="overflow-hidden rounded-xl border shadow-sm">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="text-left p-4">Prueba</th>
                          <th className="text-left p-4">Especificación</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-slate-200">
                          <td className="p-4 font-medium text-slate-700">Consistencia</td>
                          <td className="p-4 text-slate-600">Banda Flexible</td>
                        </tr>
                        <tr className="border-b border-slate-200 bg-slate-50">
                          <td className="p-4 font-medium text-slate-700">Color</td>
                          <td className="p-4 text-slate-600">Negro</td>
                        </tr>
                        <tr className="border-b border-slate-200">
                          <td className="p-4 font-medium text-slate-700">Dureza Shore A</td>
                          <td className="p-4 text-slate-600">75 – 85</td>
                        </tr>
                        <tr className="border-b border-slate-200 bg-slate-50">
                          <td className="p-4 font-medium text-slate-700">Resistencia a la Tensión</td>
                          <td className="p-4 text-slate-600">120 kg/cm² mínimo</td>
                        </tr>
                        <tr className="border-b border-slate-200">
                          <td className="p-4 font-medium text-slate-700">Porcentaje de Elongación</td>
                          <td className="p-4 text-slate-600">280% mínimo</td>
                        </tr>
                        <tr>
                          <td className="p-4 font-medium text-slate-700">% Absorción de Agua</td>
                          <td className="p-4 text-slate-600">10.0% máxima</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Presentación y Rendimiento</h3>
                    <div className="bg-card border rounded-xl p-6 shadow-sm">
                      <ul className="space-y-3 text-sm text-slate-700">
                        <li className="flex items-start gap-3">
                          <span className="text-blue-600 font-bold text-lg leading-none mt-0.5">•</span>
                          <span>Disponible en medidas de <strong>4", 6", 7.5", 9" y 12"</strong> de ancho.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-blue-600 font-bold text-lg leading-none mt-0.5">•</span>
                          <span>Se vende por rollo de <strong>25 metros lineales</strong>.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-blue-600 font-bold text-lg leading-none mt-0.5">•</span>
                          <span>Rendimiento: <strong>25 mts. lineales por rollo</strong>.</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
                      <h4 className="text-base font-bold text-amber-800 mb-2">Recomendaciones</h4>
                      <p className="text-sm text-slate-700">No debe ser traslapada, debe unirse perfectamente entre sí, mediante fusión por calor.</p>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-xl p-5">
                      <h4 className="text-base font-bold text-green-800 mb-2">Almacenaje</h4>
                      <p className="text-sm text-slate-700">Conserva sus propiedades permanentemente. Almacénelo estibado sobre tarima y bajo techo.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Medidas de Seguridad */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                <h3 className="text-lg font-bold text-red-800 mb-3">Medidas de Seguridad</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold mt-0.5">⚠</span>
                    <span>Al hacer la unión con calor, deberá cuidar de no inhalar los gases de combustión, ni tener contacto con la piel para evitar quemaduras.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold mt-0.5">⚠</span>
                    <span>No se deje al alcance de los niños.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* Tubo para Barra Roscada - Detailed info sections below the grid */}
          {product.slug === 'tubo-para-barra-roscada' && (
            <div className="mt-16 space-y-12">
              {/* Descripción extendida */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">Protección para barra roscada de 5/8&quot;</h3>
                <p className="text-sm md:text-base text-slate-800">
                  Con un diámetro interior de 22 mm, facilita la correcta alineación y separación de la cimbra, garantizando precisión en los espesores. Se corta fácilmente a la medida del elemento a colar y se instala entre conos de cimbra en cada extremo, quedando integrada en el concreto tras el descimbrado.
                </p>
              </div>

              {/* Especificaciones tecnicas */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Especificaciones Técnicas</h3>
                <div className="overflow-hidden rounded-xl border shadow-sm">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-blue-600 text-white">
                        <th className="text-left p-4">Característica</th>
                        <th className="text-left p-4">Especificación</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Diámetro interior', '22 mm'],
                        ['Compatibilidad', 'Barra roscada de 5/8"'],
                        ['Función', 'Proteger la barra roscada durante el colado'],
                        ['Instalación', 'Se coloca entre conos de cimbra en cada extremo'],
                        ['Presentaciones', 'Tubo de 2 M. de 5/8" y Tubo de 3 M. de 5/8"'],
                        ['Corte', 'Se corta fácilmente a la medida del elemento a colar'],
                        ['Reutilizable', 'Permite la recuperación de la barra para usos posteriores'],
                      ].map(([caracteristica, especificacion], index) => (
                        <tr key={caracteristica} className={`border-b border-slate-200 ${index % 2 === 1 ? 'bg-slate-50' : ''}`}>
                          <td className="p-4 font-medium text-slate-700 align-top whitespace-nowrap">{caracteristica}</td>
                          <td className="p-4 text-slate-600">{especificacion}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* ¿Cómo se instala? */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">¿Cómo se instala?</h3>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
                  <ul className="space-y-3 text-sm md:text-base text-slate-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold mt-0.5">1.</span>
                      <span>Se corta el tubo a la medida del espesor del elemento de concreto a colar.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold mt-0.5">2.</span>
                      <span>Se coloca sobre la barra roscada, entre los <strong>conos de cimbra</strong> en cada extremo.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold mt-0.5">3.</span>
                      <span>Se fija el sistema con <strong>tuercas mariposa con base</strong> para asegurar la separación.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold mt-0.5">4.</span>
                      <span>Tras el descimbrado, el tubo queda integrado en el concreto y la barra roscada se recupera limpia para reutilizar.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Usos */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">Usos</h3>
                <p className="text-muted-foreground mb-6">Protección de la barra roscada en el colado de:</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {['Muros', 'Columnas', 'Trabes', 'Elementos de gran espesor'].map((uso) => (
                    <div key={uso} className="bg-card border rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow">
                      <span className="text-sm font-semibold text-slate-700">{uso}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Presentación */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Presentación</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Tubo de 2 M. de 5/8&quot;</h4>
                    <p className="text-sm text-slate-700">Tubo de 2 metros de largo con diámetro interior de 22 mm, compatible con barra roscada de 5/8&quot;.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Tubo de 3 M. de 5/8&quot;</h4>
                    <p className="text-sm text-slate-700">Tubo de 3 metros de largo con diámetro interior de 22 mm, compatible con barra roscada de 5/8&quot;.</p>
                  </div>
                </div>
              </div>

              {/* Ficha tecnica */}
              {fichaTecnicaUrls && (
                <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-2">Ficha técnica en PDF</h3>
                    <p className="text-sm md:text-base text-muted-foreground">Descarga la ficha completa con especificaciones del tubo para barra roscada.</p>
                  </div>
                  <Button
                    size="lg"
                    asChild
                    className="h-auto py-4 px-6 bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-lg shadow-amber-500/40 transition-transform hover:scale-[1.02]"
                  >
                    <a
                      href={fichaTecnicaUrls[0]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 whitespace-nowrap"
                    >
                      <FileText className="w-6 h-6 shrink-0" />
                      Descargar ficha técnica
                      <Download className="w-5 h-5 shrink-0" />
                    </a>
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Tuerca Mariposa con Base - Detailed info sections below the grid */}
          {product.slug === 'tuerca-mariposa-con-base' && (
            <div className="mt-16 space-y-12">
              {/* Descripción extendida */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">Accesorio para barra roscada de 5/8&quot;</h3>
                <p className="text-sm md:text-base text-slate-800">
                  Es un accesorio complementario de la barra roscada, utilizado para el aseguramiento de sistemas de cimbra en elementos de concreto como muros, columnas y trabes. Además, es reutilizable, resistente a cargas superiores a 22,000 lb y de fácil instalación y desmontaje.
                </p>
              </div>

              {/* Cualidades */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Cualidades</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Instalación rápida y segura</h4>
                    <p className="text-sm text-slate-700">El diseño de mariposa permite un ajuste eficiente sin herramientas especializadas.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Reutilizable y rentable</h4>
                    <p className="text-sm text-slate-700">Ideal para múltiples usos sin comprometer la resistencia ni el rendimiento.</p>
                  </div>
                </div>
              </div>

              {/* Especificaciones tecnicas */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Especificaciones Técnicas</h3>
                <div className="overflow-hidden rounded-xl border shadow-sm">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-blue-600 text-white">
                        <th className="text-left p-4">Característica</th>
                        <th className="text-left p-4">Especificación</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Compatibilidad', 'Diseñada para usar con barra roscada de 5/8"'],
                        ['Material', 'Acero de alta resistencia, forjado en una sola pieza'],
                        ['Resistencia', 'Hasta 22,000 libras de carga'],
                        ['Función', 'Complemento de fijación para sistemas de cimbra'],
                        ['Usos recomendados', 'Construcción de muros, columnas, trabes y elementos de gran espesor'],
                      ].map(([caracteristica, especificacion], index) => (
                        <tr key={caracteristica} className={`border-b border-slate-200 ${index % 2 === 1 ? 'bg-slate-50' : ''}`}>
                          <td className="p-4 font-medium text-slate-700 align-top whitespace-nowrap">{caracteristica}</td>
                          <td className="p-4 text-slate-600">{especificacion}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* ¿Cómo se instala? */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">¿Cómo se instala?</h3>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
                  <p className="text-sm md:text-base text-slate-700">
                    La barra roscada se introduce atravesando la cimbra de madera y se fija con <strong>tuercas mariposa con base</strong> en ambos extremos para regular la separación entre las caras de la cimbra. Este sistema permite un ajuste preciso y seguro del espesor del elemento a colar.
                  </p>
                </div>
              </div>

              {/* Usos */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">Usos</h3>
                <p className="text-muted-foreground mb-6">Construcción de elementos de concreto que requieren cimbra con separación precisa:</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {['Muros', 'Columnas', 'Trabes', 'Elementos de gran espesor'].map((uso) => (
                    <div key={uso} className="bg-card border rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow">
                      <span className="text-sm font-semibold text-slate-700">{uso}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ficha tecnica */}
              {fichaTecnicaUrls && (
                <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-2">Ficha técnica en PDF</h3>
                    <p className="text-sm md:text-base text-muted-foreground">Descarga la ficha completa con especificaciones de la tuerca mariposa con base de 5/8&quot;.</p>
                  </div>
                  <Button
                    size="lg"
                    asChild
                    className="h-auto py-4 px-6 bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-lg shadow-amber-500/40 transition-transform hover:scale-[1.02]"
                  >
                    <a
                      href={fichaTecnicaUrls[0]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 whitespace-nowrap"
                    >
                      <FileText className="w-6 h-6 shrink-0" />
                      Descargar ficha técnica
                      <Download className="w-5 h-5 shrink-0" />
                    </a>
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Tubo para cimbra (Sonotubo) - Detailed info sections below the grid */}
          {product.slug === 'tubo-cimbra3-mts-redondo' && (
            <div className="mt-16 space-y-12">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">¿Cómo está fabricado el sonotubo?</h3>
                <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm">
                  <p className="text-sm md:text-base text-slate-700">
                    El sonotubo se fabrica mediante el enrollado en espiral de múltiples capas de papel y cartón, unidas con adhesivos especiales mediante un proceso de laminado que proporciona rigidez y resistencia. Su estructura está diseñada para soportar las condiciones de uso durante el colado del concreto.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">Aplicaciones</h3>
                <p className="text-muted-foreground mb-6">El sonotubo se utiliza principalmente en la construcción de columnas circulares de concreto:</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {['Obras residenciales', 'Edificaciones comerciales', 'Columnas arquitectónicas', 'Infraestructura'].map((uso) => (
                    <div key={uso} className="bg-card border rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow">
                      <span className="text-sm font-semibold text-slate-700">{uso}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Información técnica</h3>
                <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                  <table className="w-full text-sm">
                    <tbody className="divide-y">
                      <tr className="bg-slate-50"><td className="px-4 py-3 font-medium text-slate-700 w-1/2">Material</td><td className="px-4 py-3 text-slate-600">Capas de papel y cartón laminadas</td></tr>
                      <tr><td className="px-4 py-3 font-medium text-slate-700">Proceso de fabricación</td><td className="px-4 py-3 text-slate-600">Enrollado en espiral y unión mediante adhesivos</td></tr>
                      <tr className="bg-slate-50"><td className="px-4 py-3 font-medium text-slate-700">Función principal</td><td className="px-4 py-3 text-slate-600">Molde para colado de columnas circulares</td></tr>
                      <tr><td className="px-4 py-3 font-medium text-slate-700">Presentación</td><td className="px-4 py-3 text-slate-600">Pieza individual</td></tr>
                      <tr className="bg-slate-50"><td className="px-4 py-3 font-medium text-slate-700">Medidas disponibles</td><td className="px-4 py-3 text-slate-600">Diámetros de 15 a 100 cm, todos de 3 metros de alto</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Capuchones para Varilla - Detailed info sections below the grid */}
          {product.slug === 'capuchon-de-seguridad' && (
            <div className="mt-16 space-y-12">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">Aplicaciones</h3>
                <p className="text-sm md:text-base text-slate-800 mb-4">
                  Ideales para cubrir las terminaciones laterales de las varillas expuestas en zonas de tránsito de trabajadores, contribuyendo a mantener espacios de trabajo más seguros y ordenados.
                </p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Precauciones de uso</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">
                    <p className="text-sm text-slate-700">No están diseñados para brindar protección contra impactos severos ni para detener lesiones por empalamiento.</p>
                  </div>
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">
                    <p className="text-sm text-slate-700">No deben utilizarse como protección en las salientes verticales de las varillas expuestas.</p>
                  </div>
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-5 md:col-span-2">
                    <p className="text-sm text-slate-700">Su uso no sustituye otras medidas de seguridad, señalización ni los sistemas de protección requeridos en obra.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Especificaciones técnicas</h3>
                <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                  <table className="w-full text-sm">
                    <tbody className="divide-y">
                      <tr className="bg-slate-50"><td className="px-4 py-3 font-medium text-slate-700 w-1/2">Material</td><td className="px-4 py-3 text-slate-600">Polietileno con protección UV</td></tr>
                      <tr><td className="px-4 py-3 font-medium text-slate-700">Rango de temperatura</td><td className="px-4 py-3 text-slate-600">-5°C a 55°C</td></tr>
                      <tr className="bg-slate-50"><td className="px-4 py-3 font-medium text-slate-700">Reutilizable</td><td className="px-4 py-3 text-slate-600">Sí, siempre que conserven su forma y ajuste</td></tr>
                      <tr><td className="px-4 py-3 font-medium text-slate-700">Color</td><td className="px-4 py-3 text-slate-600">Alta visibilidad (naranja)</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Preguntas frecuentes</h3>
                <div className="space-y-4">
                  <div className="bg-card border rounded-xl p-6 shadow-sm">
                    <h4 className="text-base font-bold text-slate-800 mb-2">¿Los capuchones para varilla son reutilizables?</h4>
                    <p className="text-sm text-slate-700">Sí, pueden reutilizarse siempre que conserven su forma, mantengan un ajuste adecuado y no presenten daños visibles. Se recomienda inspeccionarlos antes de cada uso.</p>
                  </div>
                  <div className="bg-card border rounded-xl p-6 shadow-sm">
                    <h4 className="text-base font-bold text-slate-800 mb-2">¿Cuántas piezas se necesitan por obra?</h4>
                    <p className="text-sm text-slate-700">La cantidad depende del número de varillas expuestas que requieran protección. Se recomienda considerar una pieza por cada terminación lateral que se deba cubrir.</p>
                  </div>
                  <div className="bg-card border rounded-xl p-6 shadow-sm">
                    <h4 className="text-base font-bold text-slate-800 mb-2">¿De qué material están fabricados?</h4>
                    <p className="text-sm text-slate-700">Están fabricados en polietileno con protección UV, diseñado para ofrecer resistencia y durabilidad en condiciones habituales de obra.</p>
                  </div>
                  <div className="bg-card border rounded-xl p-6 shadow-sm">
                    <h4 className="text-base font-bold text-slate-800 mb-2">¿En qué rango de temperatura pueden utilizarse?</h4>
                    <p className="text-sm text-slate-700">Su rango de resistencia térmica indicado es de -5°C a 55°C.</p>
                  </div>
                </div>
              </div>

              {fichaTecnicaUrls && (
                <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-2">Ficha técnica en PDF</h3>
                    <p className="text-sm md:text-base text-muted-foreground">Descarga la ficha completa con especificaciones de los capuchones para varilla.</p>
                  </div>
                  <Button
                    size="lg"
                    asChild
                    className="h-auto py-4 px-6 bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-lg shadow-amber-500/40 transition-transform hover:scale-[1.02]"
                  >
                    <a
                      href={fichaTecnicaUrls[0]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 whitespace-nowrap"
                    >
                      <FileText className="w-6 h-6 shrink-0" />
                      Descargar ficha técnica
                      <Download className="w-5 h-5 shrink-0" />
                    </a>
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Cono para Cimbra - Detailed info sections below the grid */}
          {product.slug === 'cono-para-cimbra' && (
            <div className="mt-16 space-y-12">
              {/* Descripción extendida */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">¿Dónde se utiliza?</h3>
                <p className="text-sm md:text-base text-slate-800 mb-4">
                  Principalmente en sistemas de cimbra para elementos de concreto, como muros, trabes y columnas. El cono debe corresponder al tipo de tirante, a sus dimensiones y al procedimiento de montaje del sistema.
                </p>
              </div>

              {/* Ventajas */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Ventajas</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Control preciso del espesor del muro</h4>
                    <p className="text-sm text-slate-700">Mantiene la separación adecuada entre las placas de cimbra, permitiendo obtener espesores uniformes y colados de alta calidad.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Ayuda a prevenir filtraciones</h4>
                    <p className="text-sm text-slate-700">Su diseño contribuye a proteger los orificios generados por la barra roscada, siendo una solución adecuada para estructuras con contacto con agua, como albercas, cisternas y muros de contención.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Instalación y retiro sencillos</h4>
                    <p className="text-sm text-slate-700">Se coloca fácilmente sobre la barra roscada y permite un retiro práctico durante el proceso de descimbrado.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Protección de la barra roscada</h4>
                    <p className="text-sm text-slate-700">Reduce el contacto directo de la barra con el concreto, facilitando su recuperación y reutilización en diferentes proyectos.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 md:col-span-2">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Resistencia y durabilidad</h4>
                    <p className="text-sm text-slate-700">Fabricado con materiales de alta resistencia, soporta las condiciones generadas por el concreto fresco, manteniendo su integridad durante el proceso de colado.</p>
                  </div>
                </div>
              </div>

              {/* Especificaciones técnicas */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Especificaciones técnicas</h3>
                <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                  <table className="w-full text-sm">
                    <tbody className="divide-y">
                      <tr className="bg-slate-50"><td className="px-4 py-3 font-medium text-slate-700 w-1/2">Material</td><td className="px-4 py-3 text-slate-600">Polipropileno o plástico de alta resistencia</td></tr>
                      <tr><td className="px-4 py-3 font-medium text-slate-700">Diámetro interior</td><td className="px-4 py-3 text-slate-600">Compatible con barra roscada de 5/8&quot;</td></tr>
                      <tr className="bg-slate-50"><td className="px-4 py-3 font-medium text-slate-700">Reutilizable</td><td className="px-4 py-3 text-slate-600">Sí, siempre que no presente daños visibles</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* ¿Cómo se instala? */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">¿Cómo se instala el cono para cimbra?</h3>
                <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm">
                  <p className="text-sm md:text-base text-slate-700">
                    Se coloca entre la cimbra y la tuerca mariposa con base, cubriendo el extremo del tubo para barra roscada.
                  </p>
                </div>
              </div>

              {/* Usos */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">Usos</h3>
                <p className="text-muted-foreground mb-6">Es especialmente útil en estructuras que requieren impermeabilidad y acabados uniformes.</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {['Muros', 'Columnas', 'Cisternas', 'Albercas'].map((uso) => (
                    <div key={uso} className="bg-card border rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow">
                      <span className="text-sm font-semibold text-slate-700">{uso}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ficha tecnica */}
              {fichaTecnicaUrls && (
                <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-2">Ficha técnica en PDF</h3>
                    <p className="text-sm md:text-base text-muted-foreground">Descarga la ficha completa con especificaciones del cono para cimbra.</p>
                  </div>
                  <Button
                    size="lg"
                    asChild
                    className="h-auto py-4 px-6 bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-lg shadow-amber-500/40 transition-transform hover:scale-[1.02]"
                  >
                    <a
                      href={fichaTecnicaUrls[0]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 whitespace-nowrap"
                    >
                      <FileText className="w-6 h-6 shrink-0" />
                      Descargar ficha técnica
                      <Download className="w-5 h-5 shrink-0" />
                    </a>
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Barra Roscada - Detailed info sections below the grid */}
          {product.slug === 'barra-roscada-2' && (
            <div className="mt-16 space-y-12">
              {/* Usos */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">Usos</h3>
                <p className="text-muted-foreground mb-6">La barra roscada para cimbra de 5/8&quot; se emplea principalmente para la colocación y aseguramiento de cimbras de madera en la construcción de muros, trabes y columnas, especialmente en proyectos donde los espesores de colado son grandes y se requiere una sujeción robusta y precisa.</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {['Muros', 'Trabes', 'Columnas', 'Colados de gran espesor'].map((uso) => (
                    <div key={uso} className="bg-card border rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow">
                      <span className="text-sm font-semibold text-slate-700">{uso}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cualidades */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Cualidades</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Cimbrado más rápido</h4>
                    <p className="text-sm text-slate-700">Permite una mayor rapidez en el cimbrado y descimbrado de muros y columnas.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Alta resistencia</h4>
                    <p className="text-sm text-slate-700">Está rolada en frío, por lo que tiene una resistencia mayor a 20,000 lb con un factor de seguridad de 2.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Espesores uniformes</h4>
                    <p className="text-sm text-slate-700">Se obtienen espesores más uniformes en las piezas coladas y prolonga la vida útil de la cimbra evitando abocardamientos.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Modulable y reutilizable</h4>
                    <p className="text-sm text-slate-700">Disponible en longitudes de 6 m, se corta fácilmente para modularla a la necesidad de la obra y es reutilizable.</p>
                  </div>
                </div>
              </div>

              {/* Especificaciones tecnicas */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Especificaciones Técnicas</h3>
                <div className="overflow-hidden rounded-xl border shadow-sm">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-blue-600 text-white">
                        <th className="text-left p-4">Característica</th>
                        <th className="text-left p-4">Especificación</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Diámetro', '5/8”'],
                        ['Fabricación', 'Rolado en frío (cold rolled)'],
                        ['Resistencia', 'Mayor a 20,000 lb (factor de seguridad 2)'],
                        ['Longitud', '6.00 metros'],
                        ['Material', 'Acero de alta resistencia'],
                        ['Compatibilidad', 'Tuerca mariposa con base + tubo plástico + cono separador'],
                        ['Aplicación', 'Para cimbras en muros, trabes y columnas'],
                        ['Reutilizable', 'Sí'],
                        ['Corte recomendado', 'Con disco de acero para no dañar la cuerda'],
                        ['Condiciones de almacenaje', 'Bajo techo, en lugar seco y ventilado, entarimado y en posición horizontal'],
                      ].map(([caracteristica, especificacion], index) => (
                        <tr key={caracteristica} className={`border-b border-slate-200 ${index % 2 === 1 ? 'bg-slate-50' : ''}`}>
                          <td className="p-4 font-medium text-slate-700 align-top whitespace-nowrap">{caracteristica}</td>
                          <td className="p-4 text-slate-600">{especificacion}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Recomendaciones */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Recomendaciones de uso</h3>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
                  <ul className="space-y-3 text-sm md:text-base text-slate-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold mt-0.5">•</span>
                      <span>El corte de la barra debe hacerse con disco de acero para no lastimar la cuerda.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold mt-0.5">•</span>
                      <span>El aseguramiento debe hacerse con <strong>tuerca mariposa con base</strong>, para garantizar el posicionamiento adecuado de la cimbra.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold mt-0.5">•</span>
                      <span>La longitud de la barra roscada para cimbra debe ser suficiente para colocarle una tuerca mariposa con base en cada extremo, dejando <strong>5 cm libres de barra como mínimo</strong>.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Ficha tecnica */}
              {fichaTecnicaUrls && (
                <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-2">Ficha técnica en PDF</h3>
                    <p className="text-sm md:text-base text-muted-foreground">Descarga la ficha completa con descripción, usos, cualidades y recomendaciones de la barra roscada para cimbra de 5/8&quot;.</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    {fichaTecnicaUrls.map((url, i) => (
                      <Button
                        key={url}
                        size="lg"
                        asChild
                        className="h-auto py-4 px-6 bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-lg shadow-amber-500/40 transition-transform hover:scale-[1.02]"
                      >
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-3 whitespace-nowrap"
                        >
                          <FileText className="w-6 h-6 shrink-0" />
                          Descargar ficha {fichaTecnicaUrls.length > 1 ? i + 1 : 'técnica'}
                          <Download className="w-5 h-5 shrink-0" />
                        </a>
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Puntal - Detailed info sections below the grid */}
          {product.slug === 'puntal-metalico-extensible-italiano' && (
            <div className="mt-16 space-y-12">
              {/* Características del Producto */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Características del Producto</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Acero de Alta Resistencia</h4>
                    <p className="text-sm text-slate-700">Fabricado con acero S235JRH para máxima durabilidad.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Normas de Producción</h4>
                    <p className="text-sm text-slate-700">Cumple con la estricta norma europea UNI EN 729-2: 1996.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Sistema Anti-Cizallamiento</h4>
                    <p className="text-sm text-slate-700">Diseño de mano segura para prevenir accidentes durante el ajuste.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Placas de Distribución</h4>
                    <p className="text-sm text-slate-700">Bases planas y reforzadas para una óptima distribución de la carga.</p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* Torre LUX S11 - Detailed info */}
          {product.slug === 'torre-iluminacion-lux-s11' && (
            <div className="mt-16 space-y-12">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Especificaciones Técnicas</h3>
                <div className="overflow-hidden rounded-xl border shadow-sm">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-blue-600 text-white">
                        <th className="text-left p-4">Característica</th>
                        <th className="text-left p-4">Especificación</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Tipo de iluminación', '6 lámparas LED de 80W cada una'],
                        ['Cobertura', '3,600 m²'],
                        ['Altura máxima del mástil', '4.5 metros'],
                        ['Disponibilidad', 'Bajo pedido'],
                      ].map(([caracteristica, especificacion], index) => (
                        <tr key={caracteristica} className={`border-b border-slate-200 ${index % 2 === 1 ? 'bg-slate-50' : ''}`}>
                          <td className="p-4 font-medium text-slate-700">{caracteristica}</td>
                          <td className="p-4 text-slate-600">{especificacion}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Aplicaciones</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {['Obras de construcción', 'Mantenimiento vial', 'Eventos', 'Iluminación industrial'].map((uso) => (
                    <div key={uso} className="bg-card border rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow">
                      <span className="text-sm font-semibold text-slate-700">{uso}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Torre LUXM11 - Detailed info */}
          {product.slug === 'torre-iluminacion-luxm11' && (
            <div className="mt-16 space-y-12">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Especificaciones Técnicas</h3>
                <div className="overflow-hidden rounded-xl border shadow-sm">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-blue-600 text-white">
                        <th className="text-left p-4">Característica</th>
                        <th className="text-left p-4">Especificación</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Tipo de iluminación', '4 lámparas LED de 240W'],
                        ['Flujo luminoso', '176,000 lúmenes'],
                        ['Cobertura', '9,300 m²'],
                        ['Altura máxima del mástil', '8.5 metros'],
                        ['Generador', 'Diésel 5.5 kVA'],
                        ['Autonomía', '80 horas'],
                        ['Consumo', '0.35 L/h'],
                        ['Nivel de ruido', '65 dB'],
                        ['Rotación', '360°'],
                        ['Protección', 'IP65'],
                        ['Remolcable', 'Sí'],
                        ['Origen', 'Italia'],
                      ].map(([caracteristica, especificacion], index) => (
                        <tr key={caracteristica} className={`border-b border-slate-200 ${index % 2 === 1 ? 'bg-slate-50' : ''}`}>
                          <td className="p-4 font-medium text-slate-700">{caracteristica}</td>
                          <td className="p-4 text-slate-600">{especificacion}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Ventajas</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Generador diésel integrado</h4>
                    <p className="text-sm text-slate-700">Motor diésel de 5.5 kVA con autonomía de 80 horas y consumo ultra bajo de 0.35 L/h.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Remolcable</h4>
                    <p className="text-sm text-slate-700">Diseñada para transportarse fácilmente a cualquier sitio de trabajo.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Rotación 360°</h4>
                    <p className="text-sm text-slate-700">Las lámparas giran 360° para dirigir la luz exactamente donde se necesita.</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-blue-800 mb-2">Protección IP65</h4>
                    <p className="text-sm text-slate-700">Resistente al polvo y a chorros de agua, ideal para condiciones de obra.</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Aplicaciones</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {['Obras de construcción', 'Mantenimiento vial', 'Minería', 'Eventos y rescate'].map((uso) => (
                    <div key={uso} className="bg-card border rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow">
                      <span className="text-sm font-semibold text-slate-700">{uso}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Torre B.ONE - Detailed info */}
          {product.slug === 'torre-iluminacion-bone' && (
            <div className="mt-16 space-y-12">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Especificaciones Técnicas</h3>
                <div className="overflow-hidden rounded-xl border shadow-sm">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-green-600 text-white">
                        <th className="text-left p-4">Característica</th>
                        <th className="text-left p-4">Especificación</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Tipo de iluminación', '4 lámparas LED de 160W'],
                        ['Flujo luminoso', '88,000 lúmenes'],
                        ['Cobertura', '2,650 m²'],
                        ['Altura máxima del mástil', '7 metros'],
                        ['Fuente de energía', 'Baterías de litio LiFePO4'],
                        ['Autonomía', '36 horas'],
                        ['Emisiones', 'Cero emisiones'],
                        ['Sistema', 'Plug & Play'],
                        ['Protección', 'IP65'],
                        ['Origen', 'Italia'],
                      ].map(([caracteristica, especificacion], index) => (
                        <tr key={caracteristica} className={`border-b border-slate-200 ${index % 2 === 1 ? 'bg-slate-50' : ''}`}>
                          <td className="p-4 font-medium text-slate-700">{caracteristica}</td>
                          <td className="p-4 text-slate-600">{especificacion}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Ventajas</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="bg-green-50 border border-green-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-green-800 mb-2">Cero emisiones</h4>
                    <p className="text-sm text-slate-700">Funciona 100% con baterías de litio LiFePO4. Sin combustibles fósiles, sin emisiones contaminantes.</p>
                  </div>
                  <div className="bg-green-50 border border-green-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-green-800 mb-2">Silenciosa</h4>
                    <p className="text-sm text-slate-700">Sin motor de combustión, opera de forma silenciosa. Ideal para zonas urbanas y eventos.</p>
                  </div>
                  <div className="bg-green-50 border border-green-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-green-800 mb-2">Plug &amp; Play</h4>
                    <p className="text-sm text-slate-700">Lista para usar. Se conecta y enciende sin configuración adicional.</p>
                  </div>
                  <div className="bg-green-50 border border-green-100 rounded-xl p-5">
                    <h4 className="text-base font-bold text-green-800 mb-2">36 horas de autonomía</h4>
                    <p className="text-sm text-slate-700">Baterías LiFePO4 de larga duración para jornadas completas sin recarga.</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Aplicaciones</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {['Obras de construcción', 'Zonas urbanas', 'Eventos', 'Áreas protegidas'].map((uso) => (
                    <div key={uso} className="bg-card border rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow">
                      <span className="text-sm font-semibold text-slate-700">{uso}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {product.slug === 'cabezal-para-puntal' && (
            <div className="mt-16 space-y-12">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <span className="w-8 h-1 bg-blue-600 rounded-full"></span>
                  Principales Ventajas
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { title: 'Acero Galvanizado', desc: 'Resistencia y durabilidad para uso en obra' },
                    { title: '4 Vías', desc: 'Orientar las vigas en diferentes direcciones' },
                    { title: 'Compatible con H20', desc: 'Apoyo de una o dos vigas según configuración' },
                    { title: 'Sin Clavos', desc: 'Reducción de perforaciones o daños en las vigas' },
                    { title: 'Montaje Rápido', desc: 'Optimiza tiempos y mano de obra en el armado' },
                    { title: 'Apoyo Simple o Solape', desc: 'Diferentes configuraciones según necesidad' },
                    { title: 'Estabilización', desc: 'Mantiene vigas correctamente posicionadas' },
                    { title: 'Versátil', desc: 'Para diferentes configuraciones de encofrado' },
                  ].map((item) => (
                    <div key={item.title} className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                      <h3 className="text-sm font-bold text-blue-800 mb-1">{item.title}</h3>
                      <p className="text-xs text-slate-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <span className="w-8 h-1 bg-blue-600 rounded-full"></span>
                  Aplicaciones
                </h2>
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                  <p className="text-sm md:text-base text-slate-700">
                    Ideal para sistemas de cimbrado y encofrado con puntales metálicos telescópicos, especialmente en configuraciones que requieren apoyar y estabilizar una o dos vigas H20.
                  </p>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                <p className="text-xs md:text-sm text-amber-800">
                  <strong>Nota:</strong> El cabezal es un elemento de apoyo y posicionamiento; la capacidad de carga del sistema depende de factores como el puntal utilizado, separación entre apoyos, configuración de las vigas, geometría de la cimbra y condiciones específicas de la obra.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
      {productVideos && productVideos.length > 0 && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
                <Play className="w-5 h-5" />
                <span className="font-semibold text-sm">Videos del producto</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-headline">Mira el producto en acción</h2>
              <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">Videos demostrativos de uso, instalación y características técnicas</p>
            </div>
            <div className={`grid gap-5 ${productVideos.length === 1 ? 'max-w-xs mx-auto' : 'grid-cols-2 md:grid-cols-4'}`}>
              {productVideos.map((video) => (
                <div key={video.src} className="group">
                  <div className="relative rounded-xl overflow-hidden shadow-lg">
                    <video
                      controls
                      preload="metadata"
                      className="w-full rounded-lg"
                    >
                      <source src={video.src} type="video/mp4" />
                      Tu navegador no soporta la reproducción de video.
                    </video>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-center">{video.title}</h3>
                </div>
              ))}
            </div>
            <SocialVideoLinks className="mt-10" />
          </div>
        </section>
      )}

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline uppercase tracking-wider">Proyectos que <span className="text-primary">inspiran</span></h2>
          </div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {galleryImages.map((image, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <div className="overflow-hidden rounded-lg shadow-lg">
                      <Image src={image.src} alt={image.alt} width={400} height={300} className="w-full h-auto object-cover aspect-[4/3] transition-transform duration-300" data-ai-hint={image.hint} />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10 text-white bg-black/30 hover:bg-white hover:text-primary border-none" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10 text-white bg-black/30 hover:bg-white hover:text-primary border-none" />
          </Carousel>
        </div>
      </section>
      <RelatedProducts products={relatedProducts} searchParams={searchParams} />
      <section className="py-16 bg-background">
        <ContactSection />
      </section>
    </>
  );
}


// This is now a Server Component
export default async function ProductDetailPage({ params, searchParams }: { params: Promise<{ slug: string }>, searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;

  // Fetch all products data on the server
  const jsonDirectory = path.join(process.cwd(), 'public', 'data');
  const fileContents = await fs.readFile(path.join(jsonDirectory, 'products.json'), 'utf8');
  const products: any[] = JSON.parse(fileContents);

  const foundProductData = products.find((p: any) => p.slug === slug);

  let product: Product | null = null;
  let relatedProducts: Product[] = [];

  if (foundProductData) {
    product = {
      id: String(foundProductData.id),
      name: foundProductData.name,
      slug: foundProductData.slug,
      price: (Number(foundProductData.prices?.price) || 0) / 100,
      description: foundProductData.description,
      image: foundProductData.images?.[0]?.src || 'https://placehold.co/400x300.png',
      images: foundProductData.images,
      category: foundProductData.categories?.[0]?.name || 'Accesorios',
      attributes: foundProductData.attributes,
      variations: foundProductData.variations,
    };

    // Find related products (same category, not the same product)
    if (product) {
      relatedProducts = products
        .filter(p => p.categories?.[0]?.name === product?.category && p.slug !== product.slug)
        .slice(0, 3) // Get up to 3 related products
        .map(p => ({
          id: String(p.id),
          name: p.name,
          slug: p.slug,
          price: (Number(p.prices?.price) || 0) / 100,
          description: p.description,
          image: p.images?.[0]?.src || 'https://placehold.co/400x300.png',
          images: p.images,
          category: p.categories?.[0]?.name || 'Accesorios',
        }));
    }
  }

  // Pass the fetched data to the client component
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <ProductDetailsClient product={product!} relatedProducts={relatedProducts} searchParams={resolvedSearchParams} />
    </Suspense>
  );
}

