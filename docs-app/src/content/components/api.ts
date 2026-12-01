import type { ApiDoc, DocLink, PropDoc } from "./types"

/** Formato de `api.generated.json` (lo escribe `scripts/generate-api.mjs`). */
export type GeneratedProp = {
  name: string
  type: string
  required?: boolean
  default?: string
  description?: string
  /** Etiqueta de la librería de la que se hereda (clave de `libraries`). */
  from?: string
}

export type GeneratedApi = {
  /** Etiqueta de librería → enlace a su documentación. */
  libraries: Record<string, string>
  components: Record<string, { props: GeneratedProp[]; html?: string }>
}

export type ResolvedApi = {
  name: string
  description?: string
  /** Texto libre de herencia (solo API manual, sin datos generados). */
  extends?: string
  /** Props visibles: propias, obligatorias y las heredadas que documenta la API manual. */
  props: PropDoc[]
  /** Resto de props heredadas de librerías, plegadas por defecto. */
  inheritedProps: PropDoc[]
  /** Librerías y elemento HTML de los que hereda props, con enlace a su documentación. */
  inherits: DocLink[]
  /** `true` si los tipos salen de `dist/index.d.ts`. */
  generated: boolean
}

export const MDN_ELEMENT = (element: string): DocLink => ({
  label: element,
  href: `https://developer.mozilla.org/es/docs/Web/API/${element}`,
})

/** Índice nombre de prop → documentación manual (`"a / b"` cubre `a` y `b`). */
function manualIndex(props: PropDoc[] = []) {
  const index = new Map<string, PropDoc>()
  for (const prop of props) {
    for (const name of prop.name.split("/")) index.set(name.trim(), prop)
  }
  return index
}

/**
 * Combina la API manual con la generada desde los tipos.
 * `links` son los enlaces de la página: si uno tiene la misma etiqueta que la
 * librería (p. ej. «Radix UI»), se usa porque apunta al componente concreto.
 */
export function resolveApi(api: ApiDoc, data: GeneratedApi, links: DocLink[] = []): ResolvedApi {
  const generated = data.components[api.name]
  if (!generated) {
    return { ...api, props: api.props ?? [], inheritedProps: [], inherits: [], generated: false }
  }

  const manual = manualIndex(api.props)
  const props: PropDoc[] = []
  const inheritedProps: PropDoc[] = []
  const libraries = new Set<string>()

  for (const prop of generated.props) {
    const doc = manual.get(prop.name)
    const row: PropDoc = {
      name: prop.name,
      type: prop.type,
      required: prop.required,
      default: doc?.default ?? prop.default,
      description: doc?.description ?? prop.description,
      inheritedFrom: prop.from,
    }
    if (prop.from) libraries.add(prop.from)
    if (!prop.from || prop.required || doc) props.push(row)
    else inheritedProps.push(row)
  }

  // Atributos HTML que la API manual documenta expresamente (p. ej. `className`):
  // el generador no los lista porque vienen de `@types/react`.
  if (generated.html) {
    const listed = new Set(generated.props.map((prop) => prop.name))
    const html = new Set((api.props ?? []).filter((prop) => !prop.name.split("/").some((n) => listed.has(n.trim()))))
    for (const prop of html) props.push({ ...prop, inheritedFrom: "HTML" })
  }

  const inherits: DocLink[] = [...libraries].map(
    (label) => links.find((link) => link.label === label) ?? { label, href: data.libraries[label] }
  )
  if (generated.html) inherits.push(MDN_ELEMENT(generated.html))

  return { name: api.name, description: api.description, props, inheritedProps, inherits, generated: true }
}

/** Props de la API manual que no existen en los tipos generados (documentación desfasada). */
export function unknownManualProps(api: ApiDoc, data: GeneratedApi): string[] {
  const generated = data.components[api.name]
  if (!generated || generated.html) return []
  const names = new Set(generated.props.map((prop) => prop.name))
  return [...manualIndex(api.props).keys()].filter((name) => !names.has(name))
}
