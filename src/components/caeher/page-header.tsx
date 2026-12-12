import * as React from "react"
import { cn } from "../../lib/utils"

/** Encabezado de pantalla: eyebrow + título + descripción + acciones. */
function PageHeader({
  className,
  eyebrow,
  title,
  description,
  actions,
  ...props
}: Omit<React.ComponentProps<"header">, "title"> & {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  actions?: React.ReactNode
}) {
  return (
    <header
      data-slot="page-header"
      className={cn("flex flex-wrap items-end justify-between gap-4", className)}
      {...props}
    >
      <div className="min-w-0 space-y-1">
        {eyebrow && <div className="text-eyebrow">{eyebrow}</div>}
        <h1 className="text-display text-foreground">{title}</h1>
        {description && (
          <p className="max-w-prose text-[13.5px] text-muted-foreground">{description}</p>
        )}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  )
}

/** Separador con etiqueta centrada, p. ej. «¿Eres una empresa u ONG?». */
function LabeledDivider({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="labeled-divider"
      role="separator"
      className={cn(
        "flex items-center gap-4 text-eyebrow before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export { PageHeader, LabeledDivider }
