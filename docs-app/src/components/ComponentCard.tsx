import { Link } from "react-router"
import { componentPath, type ComponentEntry } from "../lib/registry"
import { StatusBadge } from "./StatusBadge"

export function ComponentCard({ page }: { page: ComponentEntry }) {
  return (
    <Link
      to={componentPath(page.slug)}
      className="grid content-start gap-1 rounded-lg border border-border-card p-4 no-underline transition-colors hover:bg-muted/40"
    >
      <span className="flex items-center gap-2 text-foreground">
        {page.title} <StatusBadge status={page.status} />
      </span>
      <span className="text-xs text-muted-foreground">{page.description}</span>
    </Link>
  )
}
