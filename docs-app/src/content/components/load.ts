import type * as React from "react"
import { resolveApi, type GeneratedApi, type ResolvedApi } from "./api"
import type { ComponentDoc } from "./types"

/*
 * Carga bajo demanda del contenido de `content/components/<slug>/`.
 * Cada `index.tsx` y cada ejemplo es su propio chunk: una página solo descarga lo suyo.
 */
const docModules = import.meta.glob<{ default: ComponentDoc }>("./*/index.tsx")
const exampleModules = import.meta.glob<{ default: React.ComponentType }>("./*/examples/*.tsx")
const exampleSources = import.meta.glob<string>("./*/examples/*.tsx", { query: "?raw", import: "default" })

export type LoadedExample = ComponentDoc["examples"][number] & {
  Component: React.ComponentType
  code: string
}

export type LoadedComponentDoc = Omit<ComponentDoc, "examples" | "api"> & { examples: LoadedExample[]; api: ResolvedApi[] }

let apiData: Promise<GeneratedApi> | undefined

/** Tipos generados desde `dist/index.d.ts` (un solo chunk, compartido por todas las páginas). */
export function loadGeneratedApi() {
  apiData ??= import("./api.generated.json").then((mod) => mod.default as GeneratedApi)
  return apiData
}

/** Slugs con carpeta de contenido (lo usa la prueba de cobertura del registro). */
export const CONTENT_SLUGS = Object.keys(docModules).map((path) => path.split("/")[1])

/** Quita la línea final en blanco y normaliza saltos de línea de Windows. */
function cleanSource(code: string) {
  return code.replace(/\r\n/g, "\n").trimEnd()
}

async function loadDoc(slug: string): Promise<LoadedComponentDoc | null> {
  const loadIndex = docModules[`./${slug}/index.tsx`]
  if (!loadIndex) return null
  const [{ default: doc }, generated] = await Promise.all([loadIndex(), loadGeneratedApi()])
  const examples = await Promise.all(
    doc.examples.map(async (example) => {
      const path = `./${slug}/examples/${example.id}.tsx`
      const loadModule = exampleModules[path]
      const loadSource = exampleSources[path]
      if (!loadModule || !loadSource) throw new Error(`Falta el ejemplo ${path}`)
      const [mod, code] = await Promise.all([loadModule(), loadSource()])
      return { ...example, Component: mod.default, code: cleanSource(code) }
    })
  )
  const api = doc.api.map((entry) => resolveApi(entry, generated, doc.links))
  return { ...doc, examples, api }
}

const cache = new Map<string, Promise<LoadedComponentDoc | null>>()

/** Promesa estable por slug, apta para `React.use`. */
export function loadComponentDoc(slug: string) {
  let promise = cache.get(slug)
  if (!promise) {
    promise = loadDoc(slug)
    cache.set(slug, promise)
  }
  return promise
}
