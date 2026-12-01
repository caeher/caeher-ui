/**
 * Registro central de páginas de la documentación.
 * Alimenta el sidebar, el buscador, el índice de componentes y las rutas.
 */

export type PageStatus = "new" | "beta"

export type DocCategory = "Primeros pasos"

export type ComponentCategory =
  | "Básicos"
  | "Formularios"
  | "Contenido"
  | "Superposiciones"
  | "Datos"
  | "Portafolio"
  | "IA"

export type RegistryEntry<C extends string = string> = {
  slug: string
  title: string
  description: string
  category: C
  status?: PageStatus
}

export type ComponentEntry = RegistryEntry<ComponentCategory> & {
  /** Exportaciones de `@caeher/ui` que se muestran en el bloque de uso. */
  exports: string[]
}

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
    description: "Tokens de color, radios y cómo sobrescribirlos.",
    category: "Primeros pasos",
  },
  {
    slug: "changelog",
    title: "Changelog",
    description: "Historial de versiones del paquete.",
    category: "Primeros pasos",
  },
]

export const COMPONENT_CATEGORIES: ComponentCategory[] = [
  "Básicos",
  "Formularios",
  "Contenido",
  "Superposiciones",
  "Datos",
  "Portafolio",
  "IA",
]

export const COMPONENT_PAGES: ComponentEntry[] = [
  {
    slug: "button",
    title: "Button",
    description: "Botón con variantes, tamaños y formas.",
    category: "Básicos",
    exports: ["Button"],
  },
  {
    slug: "badge",
    title: "Badge",
    description: "Etiquetas compactas para estados y metadatos.",
    category: "Básicos",
    exports: ["Badge"],
  },
  {
    slug: "alert",
    title: "Alert",
    description: "Mensajes destacados de éxito, error o información.",
    category: "Básicos",
    exports: ["Alert", "AlertTitle", "AlertDescription"],
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    description: "Ayuda contextual al pasar el cursor o enfocar.",
    category: "Básicos",
    exports: ["Tooltip", "TooltipTrigger", "TooltipContent", "TooltipProvider"],
  },
  {
    slug: "form-controls",
    title: "Controles de formulario",
    description: "Primitivas: Field, Input, Checkbox, Switch y DatePicker.",
    category: "Formularios",
    exports: ["Field", "FieldLabel", "FieldDescription", "Input", "Checkbox", "Switch", "DatePicker"],
  },
  {
    slug: "fields",
    title: "Campos",
    description: "Campos completos con etiqueta, ayuda y error en disposición vertical.",
    category: "Formularios",
    exports: [
      "TextField",
      "PasswordField",
      "NumberField",
      "TextareaField",
      "SelectField",
      "ComboboxField",
      "MultiSelectField",
      "TagsField",
      "DateField",
      "DateRangeField",
      "RadioGroupField",
      "CheckboxGroupField",
      "ToggleGroupField",
      "SliderField",
      "RatingField",
      "OTPField",
      "FileField",
    ],
  },
  {
    slug: "fields-row",
    title: "Campos en fila",
    description: "Los mismos campos con orientation=\"row\" para formularios de ajustes.",
    category: "Formularios",
    exports: ["TextField", "SelectField", "SwitchField", "SliderField"],
  },
  {
    slug: "tabs",
    title: "Tabs",
    description: "Pestañas para alternar entre vistas relacionadas.",
    category: "Contenido",
    exports: ["Tabs", "TabsList", "TabsTrigger", "TabsContent"],
  },
  {
    slug: "card",
    title: "Card",
    description: "Contenedor con cabecera, descripción y contenido.",
    category: "Contenido",
    exports: ["Card", "CardHeader", "CardTitle", "CardDescription", "CardContent"],
  },
  {
    slug: "accordion",
    title: "Accordion",
    description: "Secciones plegables.",
    category: "Contenido",
    exports: ["Accordion", "AccordionItem", "AccordionTrigger", "AccordionContent"],
  },
  {
    slug: "progress",
    title: "Progress",
    description: "Barra de progreso determinada.",
    category: "Contenido",
    exports: ["Progress"],
  },
  {
    slug: "marquee",
    title: "Marquee",
    description: "Cinta de elementos en desplazamiento continuo.",
    category: "Contenido",
    exports: ["Marquee"],
  },
  {
    slug: "dialog",
    title: "Dialog",
    description: "Ventana modal para confirmaciones y formularios.",
    category: "Superposiciones",
    exports: ["Dialog", "DialogTrigger", "DialogContent", "DialogHeader", "DialogTitle", "DialogDescription", "DialogFooter"],
  },
  {
    slug: "toast",
    title: "Toast",
    description: "Notificaciones efímeras con sonner.",
    category: "Superposiciones",
    exports: ["Toaster"],
  },
  {
    slug: "data-table",
    title: "DataTable",
    description: "Tabla con búsqueda, selección, columnas y paginación (TanStack Table).",
    category: "Datos",
    exports: ["DataTable", "type ColumnDef"],
  },
  {
    slug: "chart",
    title: "Chart",
    description: "Contenedor de gráficas recharts con tokens del tema.",
    category: "Datos",
    exports: ["ChartContainer", "ChartTooltip", "ChartTooltipContent", "type ChartConfig"],
  },
  {
    slug: "section-heading",
    title: "SectionHeading",
    description: "Encabezado de sección con eyebrow, título y nota lateral.",
    category: "Portafolio",
    exports: ["SectionHeading", "Eyebrow"],
  },
  {
    slug: "project-card",
    title: "ProjectCard",
    description: "Tarjeta de proyecto con número, tipo y etiquetas.",
    category: "Portafolio",
    exports: ["ProjectCard"],
  },
  {
    slug: "code-window",
    title: "CodeWindow",
    description: "Ventana de editor decorativa con pestañas y resaltado.",
    category: "Portafolio",
    exports: ["CodeWindow"],
  },
  {
    slug: "ai-chat",
    title: "Chat de IA",
    description: "Conversación, mensajes, razonamiento, herramientas y prompt input.",
    category: "IA",
    status: "new",
    exports: [
      "AiConversation",
      "AiMessage",
      "AiPromptInput",
      "AiModelSelector",
      "AiSuggestions",
      "AiReasoning",
      "AiTool",
      "AiSources",
      "AiActions",
    ],
  },
]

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

export type SearchResult = RegistryEntry & { path: string; kind: "doc" | "component" }

export const SEARCH_INDEX: SearchResult[] = [
  ...DOC_PAGES.map((p) => ({ ...p, path: docPath(p.slug), kind: "doc" as const })),
  ...COMPONENT_PAGES.map((p) => ({ ...p, path: componentPath(p.slug), kind: "component" as const })),
]

function normalize(text: string) {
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
