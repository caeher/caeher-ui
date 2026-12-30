// @ts-expect-error El cargador nativo de configuración de Vite exige la extensión.
import { BLOCK_GROUPS, blockGroupPath } from "./blocks.ts"
// @ts-expect-error El cargador nativo de configuración de Vite exige la extensión.
import { sectionId } from "./sections.ts"

/**
 * Registro central de páginas de la documentación.
 * Alimenta el header, el sidebar, el buscador, el índice de componentes y las rutas.
 */

export type PageStatus = "new" | "beta"

export type DocCategory = "Primeros pasos" | "Fundamentos" | "Guías prácticas" | "Recursos"

/** Los componentes se agrupan por lo que resuelven, no por la carpeta o librería de la que salen. */
export type ComponentCategory =
  | "Acciones y menús"
  | "Formularios"
  | "Campos"
  | "Navegación"
  | "Superposiciones"
  | "Estructura"
  | "Estados y avisos"
  | "Datos"
  | "IA"
  | "Contenido y marca"
  | "Movimiento y efectos"
  | "Complementos"

export type RegistryEntry<C extends string = string> = {
  slug: string
  title: string
  description: string
  category: C
  status?: PageStatus
}

/**
 * Página de componente. El contenido (anatomía, ejemplos, API) vive en
 * `content/components/<slug>/`; aquí solo lo necesario para navegar y buscar.
 */
export type ComponentEntry = RegistryEntry<ComponentCategory>

export const DOC_PAGES: RegistryEntry<DocCategory>[] = [
  {
    slug: "introduction",
    title: "Introducción",
    description: "Qué es Caeher UI y cómo está construido.",
    category: "Primeros pasos",
  },
  {
    slug: "installation",
    title: "Instalación",
    description: "Instala el paquete y configura los estilos, con o sin Tailwind.",
    category: "Primeros pasos",
  },
  {
    slug: "theming",
    title: "Tematización",
    description: "Carga @caeher/ui/theme.css y adapta sus variables CSS.",
    category: "Fundamentos",
  },
  {
    slug: "colors",
    title: "Colores",
    description: "Paleta oscura, tokens semánticos y sus valores CSS.",
    category: "Fundamentos",
  },
  {
    slug: "typography",
    title: "Tipografía",
    description: "Escala tipográfica y componentes de caeher/typography.",
    category: "Fundamentos",
  },
  {
    slug: "forms",
    title: "Formularios",
    description: "Guía de los campos Field, props comunes y accesibilidad integrada.",
    category: "Guías prácticas",
  },
  {
    slug: "skill",
    title: "Skill para agentes",
    description: "Instala la skill de Caeher UI para que los agentes de IA usen la librería correctamente.",
    category: "Guías prácticas",
  },
  {
    slug: "changelog",
    title: "Changelog",
    description: "Historial de versiones del paquete.",
    category: "Recursos",
  },
]

/** Orden de los grupos de guías en el sidebar y la paginación. */
export const DOC_CATEGORIES: DocCategory[] = ["Primeros pasos", "Fundamentos", "Guías prácticas", "Recursos"]

/** Qué reúne cada categoría de componentes. El orden es el del sidebar, el índice y la paginación. */
export const CATEGORY_DESCRIPTIONS: Record<ComponentCategory, string> = {
  "Acciones y menús": "Botones, conmutadores y menús que disparan una acción.",
  Formularios: "Controles básicos para componer un formulario a medida.",
  Campos: "Campos completos: etiqueta, control, ayuda y error en un solo componente.",
  Navegación: "Moverse entre páginas, vistas y pasos.",
  Superposiciones: "Contenido que aparece sobre la página: diálogos, paneles y ayudas.",
  Estructura: "Contenedores y divisores que ordenan el contenido.",
  "Estados y avisos": "Carga, progreso, estados vacíos y mensajes para el usuario.",
  Datos: "Tablas, gráficas, métricas y fichas de información.",
  IA: "Piezas para chats y asistentes: mensajes, prompt, razonamiento y herramientas.",
  "Contenido y marca": "Tipografía, íconos, identidad Caeher y piezas de portafolio.",
  "Movimiento y efectos": "Animaciones de entrada, fondos y detalles decorativos.",
  Complementos: "Integraciones con dependencias propias, importadas desde un subpath.",
}

export const COMPONENT_CATEGORIES = Object.keys(CATEGORY_DESCRIPTIONS) as ComponentCategory[]

/**
 * Páginas de componentes. Para documentar uno nuevo: crea `content/components/<slug>/`
 * (ver `content/components/types.ts`) y añade aquí su entrada.
 */
export const COMPONENT_PAGES: ComponentEntry[] = [
  { slug: "button", title: "Button", description: "Botón con variantes, tamaños y formas.", category: "Acciones y menús" },
  { slug: "button-group", title: "ButtonGroup", description: "Agrupa botones relacionados en un solo bloque.", category: "Acciones y menús" },
  { slug: "toggle", title: "Toggle", description: "Botón de dos estados (activado / desactivado).", category: "Acciones y menús" },
  { slug: "toggle-group", title: "ToggleGroup", description: "Conjunto de toggles con selección única o múltiple.", category: "Acciones y menús" },
  { slug: "dropdown-menu", title: "DropdownMenu", description: "Menú de acciones desplegable desde un botón.", category: "Acciones y menús" },
  { slug: "context-menu", title: "ContextMenu", description: "Menú que se abre con clic derecho.", category: "Acciones y menús" },
  { slug: "menubar", title: "Menubar", description: "Barra de menús persistente al estilo de una app de escritorio.", category: "Acciones y menús" },
  { slug: "command", title: "Command", description: "Menú de comandos con búsqueda, también como paleta (Ctrl+K).", category: "Acciones y menús" },
  { slug: "gooey-menu", title: "GooeyMenu", description: "Botón flotante cuyas acciones se separan como gotas.", category: "Acciones y menús", status: "new" },
  { slug: "calendar", title: "Calendar", description: "Calendario para elegir fechas o rangos (react-day-picker).", category: "Formularios" },
  { slug: "checkbox", title: "Checkbox", description: "Casilla de verificación.", category: "Formularios" },
  { slug: "combobox", title: "Combobox", description: "Input con autocompletado y lista filtrable (Base UI).", category: "Formularios" },
  { slug: "date-picker", title: "DatePicker", description: "Botón con calendario en popover para elegir una fecha.", category: "Formularios" },
  { slug: "field", title: "Field", description: "Primitivas para componer campos: etiqueta, descripción, error y grupos.", category: "Formularios" },
  { slug: "input", title: "Input", description: "Campo de texto de una línea.", category: "Formularios" },
  { slug: "input-group", title: "InputGroup", description: "Input con iconos, textos o botones adosados.", category: "Formularios" },
  { slug: "input-otp", title: "InputOTP", description: "Código de un solo uso por casillas.", category: "Formularios" },
  { slug: "label", title: "Label", description: "Etiqueta accesible asociada a un control.", category: "Formularios" },
  { slug: "radio-group", title: "RadioGroup", description: "Opciones exclusivas donde solo una puede estar marcada.", category: "Formularios" },
  { slug: "select", title: "Select", description: "Lista desplegable de opciones.", category: "Formularios" },
  { slug: "slider", title: "Slider", description: "Selección de un valor o rango arrastrando.", category: "Formularios" },
  { slug: "switch", title: "Switch", description: "Interruptor de encendido / apagado.", category: "Formularios" },
  { slug: "textarea", title: "Textarea", description: "Campo de texto multilínea.", category: "Formularios" },
  { slug: "text-field", title: "TextField", description: "Campo de texto completo y sus variantes tipadas (email, url, búsqueda, contraseña…).", category: "Campos" },
  { slug: "number-field", title: "NumberField", description: "Número con botones − / +, límites, prefijo y sufijo.", category: "Campos" },
  { slug: "textarea-field", title: "TextareaField", description: "Texto multilínea con contador de caracteres.", category: "Campos" },
  { slug: "select-field", title: "SelectField", description: "Select con opciones planas o agrupadas.", category: "Campos" },
  { slug: "combobox-field", title: "ComboboxField", description: "Select con búsqueda.", category: "Campos" },
  { slug: "multi-select-field", title: "MultiSelectField", description: "Selección múltiple con búsqueda y etiquetas.", category: "Campos" },
  { slug: "tags-field", title: "TagsField", description: "Lista libre de etiquetas escritas por el usuario.", category: "Campos" },
  { slug: "checkbox-field", title: "CheckboxField", description: "Casilla con etiqueta y ayuda.", category: "Campos" },
  { slug: "switch-field", title: "SwitchField", description: "Interruptor con etiqueta y ayuda.", category: "Campos" },
  { slug: "checkbox-group-field", title: "CheckboxGroupField", description: "Grupo de casillas con selección múltiple.", category: "Campos" },
  { slug: "radio-group-field", title: "RadioGroupField", description: "Grupo de opciones exclusivas con descripción.", category: "Campos" },
  { slug: "toggle-group-field", title: "ToggleGroupField", description: "Botones segmentados de selección única o múltiple.", category: "Campos" },
  { slug: "slider-field", title: "SliderField", description: "Slider de valor o rango con lectura del valor.", category: "Campos" },
  { slug: "rating-field", title: "RatingField", description: "Valoración con estrellas.", category: "Campos" },
  { slug: "date-field", title: "DateField", description: "Fecha o rango de fechas con calendario.", category: "Campos" },
  { slug: "color-field", title: "ColorField", description: "Selector de color con muestra y valor hexadecimal.", category: "Campos" },
  { slug: "otp-field", title: "OTPField", description: "Código de verificación por grupos de casillas.", category: "Campos" },
  { slug: "file-field", title: "FileField", description: "Selección de archivos, con zona de arrastrar y soltar.", category: "Campos" },
  { slug: "file-upload", title: "FileUpload", description: "Zona de subida con validación, miniaturas, progreso y foto de perfil.", category: "Campos", status: "new" },
  { slug: "breadcrumb", title: "Breadcrumb", description: "Ruta jerárquica hasta la página actual.", category: "Navegación" },
  { slug: "nav-bar", title: "NavBar", description: "Barra de navegación del portafolio.", category: "Navegación" },
  { slug: "navigation-menu", title: "NavigationMenu", description: "Navegación principal con paneles desplegables.", category: "Navegación" },
  { slug: "pagination", title: "Pagination", description: "Navegación entre páginas de resultados.", category: "Navegación" },
  { slug: "sidebar", title: "Sidebar", description: "Barra lateral plegable, componible y responsive.", category: "Navegación" },
  { slug: "stepper", title: "Stepper", description: "Etapas de un trámite con el paso actual resaltado.", category: "Navegación", status: "new" },
  { slug: "tabs", title: "Tabs", description: "Pestañas para alternar entre vistas relacionadas.", category: "Navegación" },
  { slug: "alert-dialog", title: "AlertDialog", description: "Diálogo modal que interrumpe para confirmar una acción.", category: "Superposiciones" },
  { slug: "dialog", title: "Dialog", description: "Ventana modal para confirmaciones y formularios.", category: "Superposiciones" },
  { slug: "drawer", title: "Drawer", description: "Panel que se desliza desde un borde, pensado para móvil.", category: "Superposiciones" },
  { slug: "hover-card", title: "HoverCard", description: "Vista previa de contenido al pasar el cursor por un enlace.", category: "Superposiciones" },
  { slug: "popover", title: "Popover", description: "Contenido flotante anclado a un disparador.", category: "Superposiciones" },
  { slug: "sheet", title: "Sheet", description: "Panel lateral modal que complementa la pantalla.", category: "Superposiciones" },
  { slug: "tip", title: "Tip", description: "Tooltip en una línea, con opción de seguir al cursor.", category: "Superposiciones", status: "new" },
  { slug: "tooltip", title: "Tooltip", description: "Ayuda contextual al pasar el cursor o enfocar.", category: "Superposiciones" },
  { slug: "accordion", title: "Accordion", description: "Secciones plegables apiladas verticalmente.", category: "Estructura" },
  { slug: "aspect-ratio", title: "AspectRatio", description: "Mantiene una proporción fija para imágenes y vídeos.", category: "Estructura" },
  { slug: "card", title: "Card", description: "Contenedor con cabecera, contenido y pie.", category: "Estructura" },
  { slug: "carousel", title: "Carousel", description: "Carrusel deslizable construido sobre Embla.", category: "Estructura" },
  { slug: "collapsible", title: "Collapsible", description: "Muestra u oculta un bloque de contenido.", category: "Estructura" },
  { slug: "item", title: "Item", description: "Fila versátil con medios, contenido y acciones.", category: "Estructura" },
  { slug: "page-header", title: "PageHeader", description: "Encabezado de pantalla y separador con etiqueta.", category: "Estructura", status: "new" },
  { slug: "resizable", title: "Resizable", description: "Paneles redimensionables con teclado y ratón.", category: "Estructura" },
  { slug: "scroll-area", title: "ScrollArea", description: "Área con scroll y barras personalizadas.", category: "Estructura" },
  { slug: "separator", title: "Separator", description: "Separador visual horizontal o vertical.", category: "Estructura" },
  { slug: "alert", title: "Alert", description: "Mensajes destacados de información, éxito, aviso o error.", category: "Estados y avisos" },
  { slug: "badge", title: "Badge", description: "Etiquetas compactas para estados y metadatos.", category: "Estados y avisos" },
  { slug: "empty", title: "Empty", description: "Estado vacío con icono, texto y acciones.", category: "Estados y avisos" },
  { slug: "progress", title: "Progress", description: "Barra de progreso determinada.", category: "Estados y avisos" },
  { slug: "progress-ring", title: "ProgressRing", description: "Anillo de progreso, p. ej. horas de servicio social.", category: "Estados y avisos", status: "new" },
  { slug: "skeleton", title: "Skeleton", description: "Marcador de posición mientras carga el contenido.", category: "Estados y avisos" },
  { slug: "spinner", title: "Spinner", description: "Indicador de carga indeterminado.", category: "Estados y avisos" },
  { slug: "status-badge", title: "StatusBadge", description: "Estados de trámite: pendiente, en revisión, aprobado, rechazado…", category: "Estados y avisos", status: "new" },
  { slug: "toast", title: "Toast", description: "Notificaciones efímeras con sonner.", category: "Estados y avisos" },
  { slug: "avatar", title: "Avatar", description: "Imagen de perfil con iniciales de respaldo, insignia y grupos.", category: "Datos" },
  { slug: "chart", title: "Chart", description: "Contenedor de gráficas recharts con tokens del tema.", category: "Datos" },
  { slug: "data-table", title: "DataTable", description: "Tabla con búsqueda, selección, columnas y paginación (TanStack Table).", category: "Datos" },
  { slug: "description-list", title: "DescriptionList", description: "Ficha de datos clave–valor para expedientes, perfiles y organizaciones.", category: "Datos", status: "new" },
  { slug: "doc-row", title: "DocRow", description: "Fila de documento adjunto con metadatos y acciones.", category: "Datos", status: "new" },
  { slug: "stat-card", title: "StatCard", description: "KPI con etiqueta, valor tabular, tendencia y nota; StatGrid los ordena.", category: "Datos", status: "new" },
  { slug: "table", title: "Table", description: "Tabla semántica con estilos del sistema.", category: "Datos" },
  { slug: "timeline", title: "Timeline", description: "Historial cronológico de un expediente o proyecto, con tonos de estado.", category: "Datos", status: "new" },
  { slug: "ai-conversation", title: "AiConversation", description: "Contenedor de chat con scroll automático y entrada fija.", category: "IA", status: "new" },
  { slug: "ai-message", title: "AiMessage", description: "Mensaje de usuario, asistente, sistema o error.", category: "IA", status: "new" },
  { slug: "ai-response", title: "AiResponse", description: "Respuesta en Markdown con streaming, tablas, código y citas.", category: "IA", status: "new" },
  { slug: "ai-prompt-input", title: "AiPromptInput", description: "Caja de prompt con envío, parada, adjuntos y herramientas.", category: "IA", status: "new" },
  { slug: "ai-model-selector", title: "AiModelSelector", description: "Selector de modelo para el prompt.", category: "IA", status: "new" },
  { slug: "ai-context", title: "AiContext", description: "Uso de la ventana de contexto en tokens.", category: "IA", status: "new" },
  { slug: "ai-suggestions", title: "AiSuggestions", description: "Sugerencias de prompt en chips.", category: "IA", status: "new" },
  { slug: "ai-actions", title: "AiActions", description: "Copiar, valorar, regenerar y compartir una respuesta.", category: "IA", status: "new" },
  { slug: "ai-branch", title: "AiBranch", description: "Navegación entre versiones de una respuesta.", category: "IA", status: "new" },
  { slug: "ai-attachment", title: "AiAttachment", description: "Ficha de adjunto con miniatura, progreso y error.", category: "IA", status: "new" },
  { slug: "ai-loader", title: "AiLoader", description: "Indicadores de «pensando» y carga.", category: "IA", status: "new" },
  { slug: "ai-reasoning", title: "AiReasoning", description: "Panel plegable con el razonamiento del modelo.", category: "IA", status: "new" },
  { slug: "ai-tool", title: "AiTool", description: "Llamada a herramienta con estado, entrada y salida.", category: "IA", status: "new" },
  { slug: "ai-code-block", title: "AiCodeBlock", description: "Bloque de código con resaltado y copiar.", category: "IA", status: "new" },
  { slug: "ai-sources", title: "AiSources", description: "Fuentes y citas numeradas de una respuesta.", category: "IA", status: "new" },
  { slug: "ai-plan", title: "AiPlan", description: "Plan de pasos con su progreso.", category: "IA", status: "new" },
  { slug: "ai-confirmation", title: "AiConfirmation", description: "Petición de aprobación antes de una acción.", category: "IA", status: "new" },
  { slug: "code-window", title: "CodeWindow", description: "Ventana de editor decorativa con pestañas y resaltado.", category: "Contenido y marca" },
  { slug: "eyebrow", title: "Eyebrow", description: "Antetítulo mono con punto dorado opcional.", category: "Contenido y marca" },
  { slug: "icon", title: "Icon", description: "Set base de 35 íconos de línea, ampliable con IconProvider.", category: "Contenido y marca", status: "new" },
  { slug: "kbd", title: "Kbd", description: "Representa teclas y atajos de teclado.", category: "Contenido y marca" },
  { slug: "logo", title: "Logo", description: "Isotipo, lockup y wordmark de Caeher.", category: "Contenido y marca" },
  { slug: "principle-card", title: "PrincipleCard", description: "Tarjeta numerada para principios o valores.", category: "Contenido y marca" },
  { slug: "project-card", title: "ProjectCard", description: "Tarjeta de proyecto con número, tipo y etiquetas.", category: "Contenido y marca" },
  { slug: "section-heading", title: "SectionHeading", description: "Encabezado de sección con eyebrow, título y nota lateral.", category: "Contenido y marca" },
  { slug: "skill-group", title: "SkillGroup", description: "Lista de habilidades bajo una etiqueta.", category: "Contenido y marca" },
  { slug: "terminal", title: "Terminal", description: "Ventana de terminal que escribe órdenes y muestra su salida en orden.", category: "Contenido y marca", status: "new" },
  { slug: "typeset", title: "Typeset", description: "Estilo para HTML sin clases: artículos, contenido de un CMS y Markdown.", category: "Contenido y marca", status: "new" },
  { slug: "typography", title: "Typography", description: "Estilos tipográficos del sistema como componentes.", category: "Contenido y marca" },
  { slug: "reveal", title: "Reveal", description: "Animación de entrada al montar o al entrar en pantalla.", category: "Movimiento y efectos" },
  { slug: "stagger", title: "Stagger", description: "Entrada escalonada de una lista de hijos.", category: "Movimiento y efectos" },
  { slug: "presence", title: "Presence", description: "Anima la entrada y salida de un elemento.", category: "Movimiento y efectos" },
  { slug: "marquee", title: "Marquee", description: "Cinta de elementos en desplazamiento continuo.", category: "Movimiento y efectos" },
  { slug: "border-beam", title: "BorderBeam", description: "Haz de luz que recorre el borde de un contenedor.", category: "Movimiento y efectos", status: "new" },
  { slug: "confetti", title: "confetti", description: "Función que lanza confeti para celebrar un logro.", category: "Movimiento y efectos", status: "new" },
  { slug: "meteors", title: "Meteors", description: "Lluvia de meteoros para el fondo de una sección.", category: "Movimiento y efectos", status: "new" },
  { slug: "neon-card", title: "NeonCard", description: "Tarjeta con borde degradado en movimiento y resplandor.", category: "Movimiento y efectos", status: "new" },
  { slug: "noise-overlay", title: "NoiseOverlay", description: "Grano de película como capa o con la clase fx-noise sobre cualquier componente.", category: "Movimiento y efectos", status: "new" },
  { slug: "particles", title: "Particles", description: "Partículas que forman texto, ecuaciones, moléculas o imágenes y rodean al cursor.", category: "Movimiento y efectos", status: "new" },
  { slug: "retro-grid", title: "RetroGrid", description: "Rejilla en perspectiva que avanza hacia el espectador.", category: "Movimiento y efectos", status: "new" },
  { slug: "ripple", title: "Ripple", description: "Onda al pulsar un botón o cualquier superficie.", category: "Movimiento y efectos", status: "new" },
  { slug: "wave-background", title: "WaveBackground", description: "Ondas de color animadas para el fondo de tarjetas, heros y secciones.", category: "Movimiento y efectos", status: "new" },
  { slug: "rich-text-editor", title: "RichTextEditor", description: "Editor de texto enriquecido sobre Tiptap con barra de formato.", category: "Complementos", status: "new" },
  { slug: "quill-editor", title: "QuillEditor", description: "Editor de texto enriquecido sobre Quill con el tema Caeher.", category: "Complementos", status: "new" },
  { slug: "event-calendar", title: "EventCalendar", description: "Calendario de eventos sobre FullCalendar: mes, semana y agenda con el tema Caeher.", category: "Complementos", status: "new" },
]

/** Slugs antiguos que ahora apuntan a otra página. */
export const LEGACY_COMPONENT_SLUGS: Record<string, string> = {
  "form-controls": "field",
  fields: "text-field",
  "fields-row": "text-field",
  "ai-chat": "ai-conversation",
}

export function findDocPage(slug: string | undefined) {
  return DOC_PAGES.find((p) => p.slug === slug)
}

export function findComponentPage(slug: string | undefined) {
  return COMPONENT_PAGES.find((p) => p.slug === slug)
}

export function docPath(slug: string) {
  return `/docs/${slug}`
}

export function componentPath(slug: string) {
  return `/components/${slug}`
}

export type SearchResult = RegistryEntry & { path: string; kind: "doc" | "component" | "block" }

export type NavGroup = {
  title: string
  items: SearchResult[]
  /** El sidebar permite plegarlo; se abre solo si contiene la página actual. */
  collapsible?: boolean
}

/** Sección principal del sitio. Cada una tiene su propio sidebar y su propia paginación. */
export type DocsSection = {
  id: "guides" | "components" | "blocks"
  title: string
  description: string
  /** Página a la que lleva el enlace del header. */
  path: string
  /** Prefijo de las rutas que pertenecen a la sección. */
  base: string
  groups: NavGroup[]
  /** Etiqueta del filtro del sidebar; sin ella no se muestra. */
  filterLabel?: string
}

export const DOCS_SECTIONS: DocsSection[] = [
  {
    id: "guides",
    title: "Guías",
    description: "Instalación, tema, formularios y versiones.",
    path: docPath("introduction"),
    base: "/docs",
    groups: DOC_CATEGORIES.map((category) => ({
      title: category,
      items: DOC_PAGES.filter((p) => p.category === category).map((p) => ({ ...p, path: docPath(p.slug), kind: "doc" as const })),
    })),
  },
  {
    id: "components",
    title: "Componentes",
    description: "Catálogo por función, con demo, código y API.",
    path: "/components",
    base: "/components",
    filterLabel: "Filtrar componentes",
    groups: [
      {
        title: "Catálogo",
        items: [
          { slug: "components", title: "Todos los componentes", description: "Índice de componentes por función.", category: "Catálogo", path: "/components", kind: "component" as const },
        ],
      },
      ...COMPONENT_CATEGORIES.map((category) => ({
        title: category,
        collapsible: true,
        items: COMPONENT_PAGES.filter((p) => p.category === category).map((p) => ({
          ...p,
          path: componentPath(p.slug),
          kind: "component" as const,
        })),
      })),
    ],
  },
  {
    id: "blocks",
    title: "Bloques",
    description: "Composiciones completas para copiar y adaptar.",
    path: "/blocks",
    base: "/blocks",
    groups: [
      {
        title: "UI Blocks",
        items: [
          { slug: "blocks", title: "Todos los bloques", description: "Índice de bloques por grupo.", category: "Bloques", path: "/blocks", kind: "block" as const },
          ...BLOCK_GROUPS.map((group: { slug: string; title: string; description: string }) => ({
            ...group,
            category: "Bloques",
            path: blockGroupPath(group.slug),
            kind: "block" as const,
          })),
        ],
      },
    ],
  },
]

/** Todos los grupos, en orden de sección. */
export const NAV_GROUPS: NavGroup[] = DOCS_SECTIONS.flatMap((section) => section.groups)

/** Sección a la que pertenece una ruta; `undefined` fuera de la documentación (p. ej. la landing). */
export function sectionFor(pathname: string): DocsSection | undefined {
  return DOCS_SECTIONS.find(({ base }) => pathname === base || pathname.startsWith(`${base}/`))
}

/** Ruta de una categoría dentro del índice de componentes. */
export function categoryPath(category: ComponentCategory) {
  return `/components#${sectionId(category)}`
}

/** Todas las páginas en el orden de lectura del sidebar (alimenta anterior/siguiente). */
export const SEARCH_INDEX: SearchResult[] = NAV_GROUPS.flatMap((g) => g.items)

export function findByPath(path: string) {
  return SEARCH_INDEX.find((p) => p.path === path)
}

/** Minúsculas y sin acentos, para comparar texto escrito por el usuario. */
export function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
}

export function searchPages(query: string): SearchResult[] {
  const q = normalize(query.trim())
  if (!q) return SEARCH_INDEX
  return SEARCH_INDEX.filter((p) =>
    normalize(`${p.title} ${p.description} ${p.category} ${p.slug}`).includes(q)
  )
}
