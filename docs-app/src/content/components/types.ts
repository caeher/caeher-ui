/**
 * Formato del contenido de cada página de componente.
 *
 * Cada componente vive en `content/components/<slug>/`:
 *
 *   <slug>/
 *     index.tsx          → `export default defineDoc({ ... })` (este tipo)
 *     examples/<id>.tsx  → `export default function …` (demo en vivo; su código se muestra tal cual)
 *
 * Para documentar un componente nuevo basta con crear esa carpeta y añadir su
 * entrada (slug, título, descripción y categoría) en `lib/registry.ts`.
 */

export type DocLink = {
  label: string
  href: string
}

export type PropDoc = {
  name: string
  type: string
  default?: string
  required?: boolean
  description?: string
  /** Librería de la que se hereda la prop (p. ej. «Radix UI»). Lo rellena el generador. */
  inheritedFrom?: string
}

/**
 * API de un componente o hook.
 *
 * Si el nombre coincide con un componente de `api.generated.json` (ver
 * `npm run docs:api`), los tipos y la lista de props salen de ahí; las props
 * escritas aquí solo aportan la descripción y el valor por defecto (en español).
 * Un nombre como `"value / defaultValue"` documenta varias props a la vez.
 * Sin datos generados (hooks, utilidades) se usa esta API tal cual.
 */
export type ApiDoc = {
  /** Nombre del componente o hook exportado. */
  name: string
  description?: string
  /** Props que hereda (p. ej. `React.ComponentProps<"button">`). Solo si no hay datos generados. */
  extends?: string
  props?: PropDoc[]
}

export type ExampleDoc = {
  /** Nombre del archivo en `examples/` sin extensión. */
  id: string
  title: string
  description?: string
  /** Alineación horizontal de la demo en la zona de preview (por defecto `center`). */
  align?: "center" | "start" | "end"
  /** Alto mínimo de la zona de preview, en px o longitud CSS. */
  minHeight?: number | string
  /** Fondo de la zona de preview (por defecto `dots`). */
  background?: "plain" | "dots" | "grid"
  /** Muestra «Reiniciar demo» (por defecto sí). */
  resettable?: boolean
  /** Clases extra para la zona de preview (p. ej. `items-start` para pegarla arriba). */
  previewClassName?: string
}

export type ComponentDoc = {
  /** Archivos del repo con la implementación (enlace «Ver código fuente»). */
  source: string[]
  /** Badges con la base del componente y su API externa. */
  links?: DocLink[]
  /** Exportaciones de `@caeher/ui` para el bloque de instalación. */
  imports: string[]
  /** Módulo del que se importan (por defecto `@caeher/ui`; los complementos usan un subpath). */
  importFrom?: string
  /** Dependencias opcionales que hay que instalar junto a `@caeher/ui` (peer dependencies). */
  peers?: string[]
  /** Snippet con la composición de subcomponentes. */
  anatomy: string
  examples: ExampleDoc[]
  api: ApiDoc[]
  /** Notas breves (accesibilidad, comportamiento) que se muestran tras los ejemplos. */
  notes?: string[]
}

export function defineDoc(doc: ComponentDoc): ComponentDoc {
  return doc
}

/* ---------- Enlaces reutilizables ---------- */

export const SHADCN = (name: string): DocLink => ({ label: "shadcn/ui", href: `https://ui.shadcn.com/docs/components/${name}` })

export const RADIX = (name: string): DocLink => ({
  label: "Radix UI",
  href: `https://www.radix-ui.com/primitives/docs/components/${name}`,
})

/* ---------- Props compartidas ---------- */

/** Props comunes de todos los campos de `fields/` (`FieldBaseProps`). */
export const FIELD_BASE_PROPS: PropDoc[] = [
  { name: "label", type: "React.ReactNode", description: "Etiqueta. No se renderiza si es vacía." },
  { name: "hint", type: "React.ReactNode", description: "Texto de ayuda; se oculta mientras hay error." },
  {
    name: "error",
    type: "React.ReactNode | string[] | true",
    description: "Mensaje de error. `true` marca el campo inválido sin mensaje.",
  },
  { name: "required", type: "boolean", description: "Marca el campo como obligatorio (asterisco y `aria-required`)." },
  { name: "disabled", type: "boolean" },
  { name: "orientation", type: '"col" | "row"', default: '"col"', description: "Etiqueta arriba o a la izquierda." },
  { name: "labelWidth", type: "string", default: '"11rem"', description: "Ancho de la etiqueta en `row`." },
  { name: "id", type: "string", description: "`id` del control; se genera uno si no se pasa." },
  { name: "fieldClassName", type: "string", description: "Clases del contenedor. `className` va al control." },
]

export const AS_CHILD: PropDoc = {
  name: "asChild",
  type: "boolean",
  default: "false",
  description: "Renderiza el hijo como elemento raíz (Radix `Slot`).",
}

export const CLASS_NAME: PropDoc = { name: "className", type: "string" }
