import { cn } from "../../../src/lib/utils"
import { CATALOG_SECTIONS, sectionId } from "../lib/sections"

type CatalogNavProps = {
  className?: string
}

export function CatalogNav({ className }: CatalogNavProps) {
  return (
    <nav aria-label="Secciones del catálogo" className={cn("sticky top-24 grid gap-1 text-sm", className)}>
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.7px] text-text-dim">Componentes</p>
      {CATALOG_SECTIONS.map((title) => (
        <a
          key={title}
          href={`#${sectionId(title)}`}
          className="rounded-md px-2 py-1 text-[#bdbdb3] no-underline transition-colors hover:bg-muted/40 hover:text-foreground"
        >
          {title}
        </a>
      ))}
    </nav>
  )
}