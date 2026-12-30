/**
 * Registro de bloques. Para añadir uno: crea `content/blocks/<grupo>/<slug>.tsx`
 * con un componente por defecto y añade aquí su entrada. Los títulos no se
 * repiten, porque de ellos salen las anclas.
 */
export type BlockGroup = { slug: string; title: string; description: string }

export type BlockEntry = { slug: string; group: string; title: string; description: string }

export const BLOCK_GROUPS: BlockGroup[] = [
  { slug: "marketing", title: "Marketing", description: "Secciones para páginas públicas: portada, prestaciones, prueba social, precios, artículos, contacto y pie." },
  { slug: "autenticacion", title: "Autenticación", description: "Acceso a la cuenta de principio a fin: inicio de sesión, registro, verificación y recuperación de contraseña." },
  { slug: "paneles", title: "Paneles", description: "Pantallas de datos con métricas, gráficas, tablas y tableros de trabajo." },
  { slug: "aplicacion", title: "Aplicación", description: "Piezas de interfaz de aplicación: listas, formularios, ajustes, avisos, fichas de detalle y estados vacíos." },
  { slug: "comercio", title: "Comercio", description: "Recorrido de compra completo: catálogo, producto, carrito, pago y seguimiento del pedido." },
  { slug: "ia", title: "IA", description: "Interfaces para asistentes: conversación, pantalla de inicio y agentes que usan herramientas y piden permiso." },
]

export const BLOCKS: BlockEntry[] = [
  // Portada
  { slug: "hero-split", group: "marketing", title: "Hero con producto", description: "HeroSection en dos columnas con anuncio y ProductFrame." },
  { slug: "hero-centered", group: "marketing", title: "Hero centrado", description: "HeroSection centrado sobre el tono de marca, con LogoCloud." },
  { slug: "hero-nav", group: "marketing", title: "Hero con navegación", description: "Primera pantalla de un sitio: NavBar, HeroSection y avance de un proyecto." },
  // Producto
  { slug: "features", group: "marketing", title: "Rejilla de prestaciones", description: "FeatureGrid en sus variantes plana y en línea." },
  { slug: "bento", group: "marketing", title: "Mosaico bento", description: "BentoGrid de seis columnas con BentoCard de distintos tamaños." },
  // Prueba social
  { slug: "stats", group: "marketing", title: "Cifras de impacto", description: "MarketingStats divididas y en tarjetas sobre fondo invertido." },
  { slug: "testimonials", group: "marketing", title: "Muro de opiniones", description: "TestimonialHighlight y TestimonialGrid en columnas." },
  { slug: "team", group: "marketing", title: "Personas del equipo", description: "TeamGrid en tarjetas y compacto." },
  // Conversión
  { slug: "pricing", group: "marketing", title: "Planes con ciclo de pago", description: "PricingTiers con selector mensual/anual y plan destacado." },
  { slug: "pricing-comparison", group: "marketing", title: "Comparativa de planes", description: "Tabla que compara las prestaciones de cada plan, agrupadas por tema." },
  { slug: "faq-newsletter", group: "marketing", title: "Dudas y boletín", description: "FaqList en acordeón y en columnas, y NewsletterForm." },
  { slug: "blog", group: "marketing", title: "Artículos recientes", description: "Artículo destacado y lista de entradas con categoría y fecha." },
  { slug: "contact", group: "marketing", title: "Contacto con formulario", description: "Datos de contacto y formulario con validación y confirmación." },
  { slug: "cta", group: "marketing", title: "Paneles de llamada a la acción", description: "CtaPanel de marca y sutil con imagen." },
  { slug: "footer", group: "marketing", title: "Pie de sitio y franja de anuncio", description: "MarketingFooter con columnas y AnnouncementBar descartable." },

  { slug: "login", group: "autenticacion", title: "Login", description: "EmailField y PasswordField con sesión recordada y acceso empresarial." },
  { slug: "signup", group: "autenticacion", title: "Registro", description: "Alta en dos columnas con requisitos de contraseña en vivo." },
  { slug: "verify-code", group: "autenticacion", title: "Verificación con código", description: "InputOTP de seis dígitos con reenvío y confirmación." },
  { slug: "recover-password", group: "autenticacion", title: "Recuperar contraseña", description: "Solicitud del enlace y aviso de correo enviado." },

  { slug: "dashboard", group: "paneles", title: "Dashboard", description: "Panel con navegación lateral, métricas, gráfica de ingresos y actividad." },
  { slug: "analytics", group: "paneles", title: "Analítica web", description: "Visitas frente al periodo anterior, canales y páginas más vistas." },
  { slug: "customers-table", group: "paneles", title: "Tabla de clientes", description: "DataTable con filtro por estado, búsqueda, orden y selección." },
  { slug: "kanban", group: "paneles", title: "Tablero de tareas", description: "Columnas por estado con tarjetas que se mueven desde un menú." },

  { slug: "lists", group: "aplicacion", title: "Listas apiladas", description: "ContentCard con StackedList de personas y archivos." },
  { slug: "grid-list", group: "aplicacion", title: "Rejilla de proyectos", description: "GridList con distintivo y acciones." },
  { slug: "detail", group: "aplicacion", title: "Ficha de detalle", description: "DescriptionList, documentos e historial de un expediente." },
  { slug: "notifications", group: "aplicacion", title: "Centro de avisos", description: "Bandeja con filtro de no leídos y marcar como leído." },
  { slug: "settings", group: "aplicacion", title: "Ajustes", description: "Perfil, seguridad y avisos en pestañas." },
  { slug: "form-sections", group: "aplicacion", title: "Formulario por secciones", description: "FormSection en dos columnas y ActionPanel normal y de peligro." },
  { slug: "onboarding", group: "aplicacion", title: "Asistente de alta", description: "Formulario por pasos con Stepper, validación y resumen." },
  { slug: "empty-states", group: "aplicacion", title: "Estados vacíos", description: "Empty para el primer uso, una búsqueda sin resultados y un error." },

  { slug: "product-grid", group: "comercio", title: "Rejilla de productos", description: "ProductGrid con ProductCard, valoración y precio rebajado." },
  { slug: "categories", group: "comercio", title: "Categorías e incentivos", description: "CategoryTile en mosaico y ventajas de compra." },
  { slug: "quick-view", group: "comercio", title: "Vista rápida de producto", description: "Price, RatingStars, tallas y QuantityStepper." },
  { slug: "cart", group: "comercio", title: "Carrito con resumen", description: "CartLineItem editable y OrderSummary con total calculado." },
  { slug: "checkout", group: "comercio", title: "Pago del pedido", description: "Contacto, entrega y pago junto al resumen, con envío que cambia el total." },
  { slug: "order-status", group: "comercio", title: "Seguimiento del pedido", description: "Estado del envío con Timeline, artículos y datos de entrega." },

  { slug: "prompt-home", group: "ia", title: "Inicio del asistente", description: "Saludo, AiPromptInput con modelo y sugerencias por tarea." },
  { slug: "chat", group: "ia", title: "Chat IA", description: "Conversación que responde en streaming, con sugerencias y acciones." },
  { slug: "agent", group: "ia", title: "Agente con herramientas", description: "AiPlan, AiTool, AiSources y AiConfirmation antes de actuar." },
]

export function blockGroupPath(group: string) {
  return `/blocks/${group}`
}

export function blocksOf(group: string) {
  return BLOCKS.filter((block) => block.group === group)
}

/** Ruta del código de un bloque dentro de `content/blocks`. */
export function blockFile(block: Pick<BlockEntry, "slug" | "group">) {
  return `${block.group}/${block.slug}.tsx`
}

/** Grupo «Pantallas», ya repartido entre los demás: ancla antigua → grupo y ancla actuales. */
export const RETIRED_GROUP = "pantallas"
const RETIRED_ANCHORS: Record<string, string> = {
  login: "autenticacion#login",
  dashboard: "paneles#dashboard",
  ajustes: "aplicacion#ajustes",
  pricing: "marketing#comparativa-de-planes",
  hero: "marketing#hero-con-navegacion",
  "chat-ia": "ia#chat-ia",
}

/** Destino de un enlace guardado a `/blocks/pantallas#…`. */
export function retiredGroupTarget(hash: string) {
  const target = RETIRED_ANCHORS[hash.replace(/^#/, "")]
  return target ? `/blocks/${target}` : "/blocks"
}
