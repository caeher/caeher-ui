/**
 * Registro de bloques. Para añadir uno: crea `content/blocks/<slug>.tsx` con un
 * componente por defecto y añade aquí su entrada. Los títulos no se repiten,
 * porque de ellos salen las anclas.
 */
export type BlockGroup = { slug: string; title: string; description: string }

export type BlockEntry = { slug: string; group: string; title: string; description: string }

export const BLOCK_GROUPS: BlockGroup[] = [
  { slug: "marketing", title: "Marketing", description: "Secciones para páginas públicas armadas con los componentes de marketing: portada, prestaciones, precios, opiniones y pie." },
  { slug: "aplicacion", title: "Aplicación", description: "Piezas de interfaz de aplicación: tarjetas de contenido, listas apiladas, formularios por secciones y paneles de acción." },
  { slug: "comercio", title: "Comercio", description: "Componentes de tienda: producto, categorías, carrito y resumen del pedido." },
  { slug: "pantallas", title: "Pantallas", description: "Composiciones completas: inicio de sesión, panel, ajustes, precios, presentación y chat con IA." },
]

export const BLOCKS: BlockEntry[] = [
  { slug: "mk-hero-split", group: "marketing", title: "Hero con producto", description: "HeroSection en dos columnas con anuncio y ProductFrame." },
  { slug: "mk-hero-centered", group: "marketing", title: "Hero centrado", description: "HeroSection centrado sobre el tono de marca, con LogoCloud." },
  { slug: "mk-features", group: "marketing", title: "Rejilla de prestaciones", description: "FeatureGrid en sus variantes plana y en línea." },
  { slug: "mk-bento", group: "marketing", title: "Mosaico bento", description: "BentoGrid de seis columnas con BentoCard de distintos tamaños." },
  { slug: "mk-pricing", group: "marketing", title: "Planes con ciclo de pago", description: "PricingTiers con selector mensual/anual y plan destacado." },
  { slug: "mk-stats", group: "marketing", title: "Cifras de impacto", description: "MarketingStats divididas y en tarjetas sobre fondo invertido." },
  { slug: "mk-testimonials", group: "marketing", title: "Muro de opiniones", description: "TestimonialHighlight y TestimonialGrid en columnas." },
  { slug: "mk-cta", group: "marketing", title: "Paneles de llamada a la acción", description: "CtaPanel de marca y sutil con imagen." },
  { slug: "mk-faq-newsletter", group: "marketing", title: "Dudas y boletín", description: "FaqList en acordeón y en columnas, y NewsletterForm." },
  { slug: "mk-team", group: "marketing", title: "Personas del equipo", description: "TeamGrid en tarjetas y compacto." },
  { slug: "mk-footer", group: "marketing", title: "Pie de sitio y franja de anuncio", description: "MarketingFooter con columnas y AnnouncementBar descartable." },
  { slug: "appui-lists", group: "aplicacion", title: "Listas apiladas", description: "ContentCard con StackedList de personas y archivos." },
  { slug: "appui-form-sections", group: "aplicacion", title: "Formulario por secciones", description: "FormSection en dos columnas y ActionPanel normal y de peligro." },
  { slug: "appui-grid-list", group: "aplicacion", title: "Rejilla de proyectos", description: "GridList con distintivo y acciones." },
  { slug: "shop-product-grid", group: "comercio", title: "Rejilla de productos", description: "ProductGrid con ProductCard, valoración y precio rebajado." },
  { slug: "shop-categories", group: "comercio", title: "Categorías e incentivos", description: "CategoryTile en mosaico y ventajas de compra." },
  { slug: "shop-cart", group: "comercio", title: "Carrito con resumen", description: "CartLineItem editable y OrderSummary con total calculado." },
  { slug: "shop-quick-view", group: "comercio", title: "Vista rápida de producto", description: "Price, RatingStars, tallas y QuantityStepper." },
  { slug: "login", group: "pantallas", title: "Login", description: "Formulario de inicio de sesión adaptable." },
  { slug: "dashboard", group: "pantallas", title: "Dashboard", description: "Panel de control con navegación, métricas y actividad." },
  { slug: "settings", group: "pantallas", title: "Ajustes", description: "Pantalla de preferencias y configuración de cuenta." },
  { slug: "pricing", group: "pantallas", title: "Pricing", description: "Planes de precios con comparación de prestaciones." },
  { slug: "hero", group: "pantallas", title: "Hero", description: "Sección de presentación para una página de producto." },
  { slug: "chat", group: "pantallas", title: "Chat IA", description: "Interfaz de conversación con un asistente de IA." },
]

export function blockGroupPath(group: string) {
  return `/blocks/${group}`
}

export function blocksOf(group: string) {
  return BLOCKS.filter((block) => block.group === group)
}
