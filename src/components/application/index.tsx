import * as React from "react"
import { ChevronRightIcon } from "lucide-react"
import { cn } from "../../lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"

/* ───────────── Tarjeta de contenido ───────────── */

type ContentCardProps = Omit<React.ComponentProps<"section">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  actions?: React.ReactNode
  footer?: React.ReactNode
  /** Quita el relleno del cuerpo (útil para listas y tablas a sangre). */
  flush?: boolean
}

/** Panel con cabecera (título, descripción y acciones), cuerpo y pie opcionales. */
function ContentCard({ title, description, actions, footer, flush, className, children, ...props }: ContentCardProps) {
  const id = React.useId()
  return (
    <section
      data-slot="content-card"
      aria-labelledby={title ? id : undefined}
      className={cn("@container overflow-hidden rounded-lg border border-border-card bg-card text-card-foreground shadow-sm", className)}
      {...props}
    >
      {(title || actions) && (
        <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border-card px-5 py-4">
          <div className="grid gap-0.5">
            {title && (
              <h2 id={id} className="text-[15px] font-medium tracking-[-0.2px]">
                {title}
              </h2>
            )}
            {description && <p className="text-[13px] text-text-soft">{description}</p>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </header>
      )}
      <div className={cn(!flush && "px-5 py-4")}>{children}</div>
      {footer && <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-border-card bg-muted/50 px-5 py-3">{footer}</footer>}
    </section>
  )
}

/* ───────────── Lista apilada ───────────── */

type StackedListItem = {
  id: string
  title: React.ReactNode
  description?: React.ReactNode
  /** Imagen del avatar o iniciales si se da `avatarFallback`. */
  avatar?: string
  avatarFallback?: string
  /** Ícono en lugar del avatar. */
  icon?: React.ReactNode
  /** Contenido a la derecha: estado, fecha, importe… */
  meta?: React.ReactNode
  /** Acciones a la derecha (botones o menú). */
  actions?: React.ReactNode
  href?: string
}

/** Lista de filas con avatar o ícono, texto, metadatos y acciones. */
function StackedList({ items, divided = true, className, ...props }: React.ComponentProps<"ul"> & { items: StackedListItem[]; divided?: boolean }) {
  return (
    <ul data-slot="stacked-list" className={cn("@container", divided && "divide-y divide-border-card", className)} {...props}>
      {items.map((item) => {
        const body = (
          <>
            {item.icon ? (
              <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-md border border-border-card bg-surface-editor text-text-soft [&_svg]:size-4">
                {item.icon}
              </span>
            ) : (
              (item.avatar || item.avatarFallback) && (
                <Avatar className="size-9 shrink-0">
                  {item.avatar && <AvatarImage src={item.avatar} alt="" />}
                  <AvatarFallback className="bg-tag text-xs text-tag-foreground">{item.avatarFallback}</AvatarFallback>
                </Avatar>
              )
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-foreground">{item.title}</p>
              {item.description && <p className="truncate text-[13px] text-text-dim">{item.description}</p>}
            </div>
            {item.meta && <div className="hidden shrink-0 text-right text-[13px] text-text-soft @md:block">{item.meta}</div>}
          </>
        )
        return (
          <li key={item.id} className="flex items-center gap-3">
            {item.href ? (
              <a
                href={item.href}
                className="group/row -mx-2 flex min-w-0 flex-1 items-center gap-3 rounded-md px-2 py-3 no-underline transition-colors duration-150 outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                {body}
                <ChevronRightIcon aria-hidden className="size-4 shrink-0 text-text-dim transition-transform duration-150 group-hover/row:translate-x-0.5 group-hover/row:text-foreground" />
              </a>
            ) : (
              <div className="flex min-w-0 flex-1 items-center gap-3 py-3">{body}</div>
            )}
            {item.actions && <div className="flex shrink-0 items-center gap-1">{item.actions}</div>}
          </li>
        )
      })}
    </ul>
  )
}

/* ───────────── Sección de formulario ───────────── */

type FormSectionProps = Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
}

/** Sección de ajustes en dos columnas: explicación a la izquierda, campos a la derecha. */
function FormSection({ title, description, className, children, ...props }: FormSectionProps) {
  const id = React.useId()
  return (
    <section data-slot="form-section" aria-labelledby={id} className={cn("@container", className)} {...props}>
      <div className="grid gap-6 border-b border-border-card py-8 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] @3xl:gap-10">
        <div className="grid content-start gap-1.5">
          <h2 id={id} className="text-[15px] font-medium tracking-[-0.2px]">
            {title}
          </h2>
          {description && <p className="text-[13px] leading-relaxed text-text-soft">{description}</p>}
        </div>
        <div className="grid gap-5">{children}</div>
      </div>
    </section>
  )
}

/* ───────────── Panel de acción ───────────── */

type ActionPanelProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  action: React.ReactNode
  tone?: "default" | "danger"
}

/** Recuadro con una sola decisión: texto explicativo y su acción. */
function ActionPanel({ title, description, action, tone = "default", className, ...props }: ActionPanelProps) {
  return (
    <div
      data-slot="action-panel"
      data-tone={tone}
      className={cn(
        "@container rounded-lg border p-5",
        tone === "danger" ? "border-destructive/40 bg-destructive/[0.06]" : "border-border-card bg-card",
        className
      )}
      {...props}
    >
      <div className="flex flex-col gap-4 @xl:flex-row @xl:items-center @xl:justify-between">
        <div className="grid gap-1">
          <h3 className={cn("text-[15px] font-medium tracking-[-0.2px]", tone === "danger" && "text-destructive")}>{title}</h3>
          {description && <p className="max-w-prose text-[13px] text-text-soft">{description}</p>}
        </div>
        <div className="shrink-0">{action}</div>
      </div>
    </div>
  )
}

/* ───────────── Rejilla de entidades ───────────── */

type GridListItem = {
  id: string
  title: React.ReactNode
  description?: React.ReactNode
  /** Distintivo a la izquierda: iniciales o ícono. */
  mark?: React.ReactNode
  markClassName?: string
  meta?: React.ReactNode
  actions?: React.ReactNode
  href?: string
}

/** Rejilla de tarjetas pequeñas para proyectos, espacios o equipos. */
function GridList({ items, className, ...props }: React.ComponentProps<"ul"> & { items: GridListItem[] }) {
  return (
    <ul data-slot="grid-list" className={cn("@container grid gap-3 @xl:grid-cols-2 @4xl:grid-cols-3", className)} {...props}>
      {items.map((item) => (
        <li key={item.id} className="flex overflow-hidden rounded-lg border border-border-card bg-card transition-colors duration-200 hover:border-input">
          {item.mark && (
            <span
              aria-hidden
              className={cn(
                "grid w-14 shrink-0 place-items-center border-r border-border-card bg-surface-editor font-mono text-xs tracking-[0.7px] text-ring [&_svg]:size-5",
                item.markClassName
              )}
            >
              {item.mark}
            </span>
          )}
          <div className="flex min-w-0 flex-1 items-center gap-2 px-4 py-3">
            <div className="min-w-0 flex-1">
              {item.href ? (
                <a href={item.href} className="block truncate text-sm text-foreground underline-offset-4 hover:underline">
                  {item.title}
                </a>
              ) : (
                <p className="truncate text-sm text-foreground">{item.title}</p>
              )}
              {item.description && <p className="truncate text-[13px] text-text-soft">{item.description}</p>}
              {item.meta && <div className="mt-1 font-mono text-[11px] text-text-dim">{item.meta}</div>}
            </div>
            {item.actions}
          </div>
        </li>
      ))}
    </ul>
  )
}

export { ContentCard, StackedList, FormSection, ActionPanel, GridList }
export type { ContentCardProps, StackedListItem, FormSectionProps, ActionPanelProps, GridListItem }
