import * as React from "react"
import { Input } from "../../../src"
import { ComponentCard } from "../components/ComponentCard"
import { PageFooter } from "../components/PageFooter"
import { PageHeader } from "../components/PageHeader"
import { CATEGORY_DESCRIPTIONS, COMPONENT_CATEGORIES, COMPONENT_PAGES, componentPath, searchPages } from "../lib/registry"
import { sectionId } from "../lib/sections"

export function ComponentsIndexPage() {
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState("Todas")
  const visible = React.useMemo(() => {
    const matches = new Set(searchPages(query).map((r) => r.path))
    return COMPONENT_PAGES.filter(
      (p) => matches.has(componentPath(p.slug)) && (category === "Todas" || p.category === category)
    )
  }, [category, query])

  return (
    <div>
      <PageHeader eyebrow="Catálogo" title="Componentes" description="Todos los componentes de @caeher/ui, agrupados por lo que resuelven y con ejemplos en vivo.">
        <div className="mt-2 flex flex-wrap gap-2" data-copy-page-ignore>
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar componentes…"
            aria-label="Buscar componentes"
            className="max-w-sm"
          />
          <label className="sr-only" htmlFor="component-category">Filtrar por categoría</label>
          <select
            id="component-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filtrar por categoría"
            className="h-9 rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <option value="Todas">Todas las categorías</option>
            {COMPONENT_CATEGORIES.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        <p className="text-xs text-muted-foreground" aria-live="polite" data-copy-page-ignore>
          {visible.length} {visible.length === 1 ? "componente" : "componentes"}
        </p>
      </PageHeader>
      {visible.length === 0 && <p className="py-8 text-sm text-muted-foreground">Sin resultados.</p>}
      {COMPONENT_CATEGORIES.map((category) => {
        const items = visible.filter((p) => p.category === category)
        if (!items.length) return null
        return (
          <section key={category} aria-labelledby={sectionId(category)} className="grid gap-4 border-b border-border py-8">
            <div className="grid gap-1">
              <h2 id={sectionId(category)} data-toc className="scroll-mt-20 text-lg font-normal tracking-[-0.02em] text-foreground">
                {category}
              </h2>
              <p className="max-w-2xl text-sm text-muted-foreground">{CATEGORY_DESCRIPTIONS[category]}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <ComponentCard key={p.slug} page={p} />
              ))}
            </div>
          </section>
        )
      })}
      <PageFooter title="Componentes" sourcePath="docs-app/src/pages/ComponentsIndexPage.tsx" />
    </div>
  )
}
