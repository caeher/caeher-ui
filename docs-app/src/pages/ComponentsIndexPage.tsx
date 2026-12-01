import * as React from "react"
import { Input } from "../../../src"
import { ComponentCard } from "../components/ComponentCard"
import { PageHeader } from "../components/PageHeader"
import { COMPONENT_CATEGORIES, COMPONENT_PAGES, componentPath, searchPages } from "../lib/registry"
import { sectionId } from "../lib/sections"

export function ComponentsIndexPage() {
  const [query, setQuery] = React.useState("")
  const visible = React.useMemo(() => {
    const matches = new Set(searchPages(query).map((r) => r.path))
    return COMPONENT_PAGES.filter((p) => matches.has(componentPath(p.slug)))
  }, [query])

  return (
    <div>
      <PageHeader eyebrow="Catálogo" title="Componentes" description="Todos los componentes de @caeher/ui con ejemplos en vivo.">
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filtrar componentes…"
          aria-label="Filtrar componentes"
          className="mt-2 max-w-sm"
        />
      </PageHeader>
      {visible.length === 0 && <p className="py-8 text-sm text-muted-foreground">Sin resultados.</p>}
      {COMPONENT_CATEGORIES.map((category) => {
        const items = visible.filter((p) => p.category === category)
        if (!items.length) return null
        return (
          <section key={category} id={sectionId(category)} className="grid scroll-mt-24 gap-4 border-b border-border py-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-text-dim">{category}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <ComponentCard key={p.slug} page={p} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
