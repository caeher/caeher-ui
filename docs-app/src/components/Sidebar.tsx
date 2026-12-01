import * as React from "react"
import { NavLink } from "react-router"
import { Input } from "../../../src"
import { cn } from "../../../src/lib/utils"
import { COMPONENT_CATEGORIES, searchPages, type SearchResult } from "../lib/registry"
import { StatusBadge } from "./StatusBadge"

type SidebarProps = {
  className?: string
}

type Group = { title: string; items: SearchResult[] }

function groupResults(results: SearchResult[]): Group[] {
  const docs = results.filter((r) => r.kind === "doc")
  const groups: Group[] = docs.length ? [{ title: "Primeros pasos", items: docs }] : []
  for (const category of COMPONENT_CATEGORIES) {
    const items = results.filter((r) => r.kind === "component" && r.category === category)
    if (items.length) groups.push({ title: category, items })
  }
  return groups
}

export function Sidebar({ className }: SidebarProps) {
  const [query, setQuery] = React.useState("")
  const groups = React.useMemo(() => groupResults(searchPages(query)), [query])

  return (
    <nav aria-label="Documentación" className={cn("content-start gap-5 text-sm", className)}>
      <Input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar…"
        aria-label="Buscar en la documentación"
        className="h-8 text-xs"
      />
      {groups.length === 0 && <p className="px-2 text-xs text-muted-foreground">Sin resultados.</p>}
      {groups.map((group) => (
        <div key={group.title} className="grid gap-1">
          <p className="mb-1 px-2 font-mono text-[10px] uppercase tracking-[0.7px] text-text-dim">{group.title}</p>
          {group.items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center justify-between gap-2 rounded-md px-2 py-1 text-[#bdbdb3] no-underline transition-colors hover:bg-muted/40 hover:text-foreground",
                  isActive && "bg-muted/60 text-foreground"
                )
              }
            >
              <span className="truncate">{item.title}</span>
              <StatusBadge status={item.status} />
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  )
}
