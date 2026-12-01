import changelog from "../../../CHANGELOG.md?raw"
import { COMPONENT_PAGES, DOC_PAGES, componentPath, docPath, type PageStatus } from "./registry"
import { sectionId } from "./sections"
import type { ComponentDoc } from "../content/components/types"

export type CommandGroup = "Primeros pasos" | "Componentes" | "Bloques"

export type CommandSearchItem = {
  id: string
  path: string
  title: string
  description: string
  category: string
  status?: PageStatus
  group: CommandGroup
  kind: "page" | "heading"
  pageTitle?: string
}

const componentDocs = import.meta.glob<ComponentDoc>("../content/components/*/index.tsx", {
  eager: true,
  import: "default",
})

const DOC_HEADINGS: Record<string, string[]> = {
  introduction: ["Qué es", "Principios", "Cuándo usarla", "Siguientes pasos"],
  installation: ["Requisitos", "Instalar el paquete", "Uso rápido (sin Tailwind)", "Con Tailwind v4", "Guía para Vite", "Guía para Next.js"],
  forms: ["Campos listos para usar", "Props compartidas", "Catálogo de campos", "Controles personalizados"],
  theming: ["Instalar el tema", "Variables CSS", "Sobrescribir"],
  colors: ["Paleta"],
  typography: ["Escala", "Familias tipográficas"],
  changelog: [],
}

const BLOCK_HEADINGS = ["Login", "Dashboard", "Ajustes", "Pricing", "Hero", "Chat IA"]

function uniqueMarkdownHeadings(source: string) {
  const usedIds = new Map<string, number>()
  return [...source.matchAll(/^#{1,4}\s+(.*)$/gm)].map((match) => {
    const title = match[1].trim()
    const base = sectionId(title) || "seccion"
    const count = usedIds.get(base) ?? 0
    usedIds.set(base, count + 1)
    return { title, id: count ? `${base}-${count}` : base }
  })
}

function componentHeadings(doc: ComponentDoc) {
  return [
    { title: "Anatomía", id: sectionId("Anatomía") },
    { title: "Instalación", id: sectionId("Instalación") },
    { title: "Ejemplos", id: sectionId("Ejemplos") },
    ...doc.examples.map((example) => ({ title: example.title, id: `ejemplo-${sectionId(example.title)}` })),
    ...(doc.notes?.length ? [{ title: "Notas", id: sectionId("Notas") }] : []),
    { title: "API Reference", id: sectionId("API Reference") },
    ...doc.api.map((api) => ({ title: api.name, id: `api-${sectionId(api.name)}` })),
  ]
}

function createPageItems(): CommandSearchItem[] {
  return [
    ...DOC_PAGES.map((page) => ({
      id: `page:${docPath(page.slug)}`,
      path: docPath(page.slug),
      title: page.title,
      description: page.description,
      category: page.category,
      status: page.status,
      group: "Primeros pasos" as const,
      kind: "page" as const,
    })),
    ...COMPONENT_PAGES.map((page) => ({
      id: `page:${componentPath(page.slug)}`,
      path: componentPath(page.slug),
      title: page.title,
      description: page.description,
      category: page.category,
      status: page.status,
      group: "Componentes" as const,
      kind: "page" as const,
    })),
    {
      id: "page:/blocks",
      path: "/blocks",
      title: "Bloques",
      description: "Composiciones listas para copiar: acceso, paneles, ajustes, precios, páginas de presentación y chat de IA.",
      category: "Catálogo",
      status: "beta",
      group: "Bloques",
      kind: "page",
    },
  ]
}

function createHeadingItems(pages: CommandSearchItem[]): CommandSearchItem[] {
  const items: CommandSearchItem[] = []
  const pageByPath = new Map(pages.map((page) => [page.path, page]))

  for (const page of DOC_PAGES) {
    const entry = pageByPath.get(docPath(page.slug))!
    const source = page.slug === "changelog" ? changelog.replace(/^#\s+Changelog\s*/i, "") : undefined
    const headings = source ? uniqueMarkdownHeadings(source) : (DOC_HEADINGS[page.slug] ?? []).map((title) => ({ title, id: sectionId(title) }))
    items.push(...headings.map((heading) => ({
      id: `heading:${entry.path}#${heading.id}`,
      path: `${entry.path}#${heading.id}`,
      title: heading.title,
      description: entry.title,
      category: entry.category,
      group: entry.group,
      kind: "heading" as const,
      pageTitle: entry.title,
    })))
  }

  for (const page of COMPONENT_PAGES) {
    const entry = pageByPath.get(componentPath(page.slug))!
    const doc = componentDocs[`../content/components/${page.slug}/index.tsx`]
    if (!doc) continue
    items.push(...componentHeadings(doc).map((heading) => ({
      id: `heading:${entry.path}#${heading.id}`,
      path: `${entry.path}#${heading.id}`,
      title: heading.title,
      description: entry.title,
      category: entry.category,
      group: entry.group,
      kind: "heading" as const,
      pageTitle: entry.title,
    })))
  }

  const blocks = pageByPath.get("/blocks")!
  items.push(...BLOCK_HEADINGS.map((title) => {
    const id = sectionId(title)
    return {
      id: `heading:/blocks#${id}`,
      path: `/blocks#${id}`,
      title,
      description: blocks.title,
      category: blocks.category,
      group: blocks.group,
      kind: "heading" as const,
      pageTitle: blocks.title,
    }
  }))

  return items
}

export const COMMAND_PAGE_INDEX = createPageItems()
export const COMMAND_HEADING_INDEX = createHeadingItems(COMMAND_PAGE_INDEX)

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "")
}

export function searchCommandItems(query: string): CommandSearchItem[] {
  const normalizedQuery = normalize(query.trim())
  if (!normalizedQuery) return COMMAND_PAGE_INDEX

  const pageMatches = COMMAND_PAGE_INDEX.filter((item) =>
    normalize(`${item.title} ${item.description} ${item.category} ${item.path}`).includes(normalizedQuery)
  )
  const headingMatches = COMMAND_HEADING_INDEX.filter((item) =>
    normalize(`${item.title} ${item.pageTitle} ${item.category}`).includes(normalizedQuery)
  )
  const seen = new Set(pageMatches.map((item) => item.path))
  return [...pageMatches, ...headingMatches.filter((item) => !seen.has(item.path))]
}
