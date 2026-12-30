import { Link, useLocation } from "react-router"
import { cn } from "../../../src/lib/utils"
import { DOCS_SECTIONS, sectionFor } from "../lib/registry"

type SectionLinksProps = {
  /** `bar` para el header, `list` para el drawer móvil. */
  variant: "bar" | "list"
  label: string
  className?: string
  onNavigate?: () => void
}

/** Enlaces a las secciones del sitio (guías, componentes y bloques) con la actual marcada. */
export function SectionLinks({ variant, label, className, onNavigate }: SectionLinksProps) {
  const { pathname } = useLocation()
  const current = sectionFor(pathname)

  return (
    <nav aria-label={label} className={cn(variant === "bar" ? "flex self-stretch" : "grid gap-1 p-3", className)}>
      {DOCS_SECTIONS.map((section) => {
        const active = section === current
        return (
          <Link
            key={section.id}
            to={section.path}
            onClick={onNavigate}
            // La sección está activa en todas sus páginas, no solo en la que enlaza.
            aria-current={active ? "true" : undefined}
            className={cn(
              "text-sm no-underline transition-colors",
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              variant === "bar"
                ? cn("-mb-px flex items-center border-b-2 px-3", active ? "border-ring" : "border-transparent")
                : cn("grid gap-0.5 rounded-md px-2 py-2", active ? "bg-muted/60" : "hover:bg-muted/40")
            )}
          >
            {section.title}
            {variant === "list" && <span className="text-xs text-muted-foreground">{section.description}</span>}
          </Link>
        )
      })}
    </nav>
  )
}
