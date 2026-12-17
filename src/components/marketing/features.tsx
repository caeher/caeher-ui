import * as React from "react"
import { cn } from "../../lib/utils"
import { Eyebrow } from "../caeher/portfolio"

type FeatureItem = {
  icon?: React.ReactNode
  title: React.ReactNode
  description: React.ReactNode
  href?: string
  /** Texto del enlace si hay `href`. */
  linkLabel?: React.ReactNode
}

type FeatureGridProps = React.ComponentProps<"div"> & {
  items: FeatureItem[]
  columns?: 2 | 3 | 4
  /** `plain`: ícono y texto bajo una línea superior; `card`: cada prestación en una tarjeta; `inline`: ícono a la izquierda. */
  variant?: "plain" | "card" | "inline"
}

const COLUMNS = { 2: "@2xl:grid-cols-2", 3: "@2xl:grid-cols-2 @4xl:grid-cols-3", 4: "@2xl:grid-cols-2 @4xl:grid-cols-4" }

/** Rejilla de prestaciones con ícono, título, texto y enlace opcional. */
function FeatureGrid({ items, columns = 3, variant = "plain", className, ...props }: FeatureGridProps) {
  return (
    <div data-slot="feature-grid" data-variant={variant} className={cn("grid gap-x-8 gap-y-10", variant === "card" && "gap-4", COLUMNS[columns], className)} {...props}>
      {items.map((item, index) => (
        <div
          key={index}
          className={cn(
            "grid content-start gap-3",
            variant === "plain" && "border-t border-border-strong pt-6",
            variant === "card" && "rounded-lg border border-border-card bg-card p-6 transition-colors duration-200 hover:border-input",
            variant === "inline" && "grid-cols-[auto_1fr] gap-x-4"
          )}
        >
          {item.icon && (
            <span aria-hidden className={cn("grid size-9 place-items-center rounded-md border border-brand-muted bg-brand-subtle text-brand-foreground [&_svg]:size-[18px]", variant === "inline" && "row-span-3")}>
              {item.icon}
            </span>
          )}
          <h3 className="text-lg/7 font-normal tracking-[-0.4px]">{item.title}</h3>
          <p className="text-sm/[22.4px] text-text-soft">{item.description}</p>
          {item.href && (
            <a href={item.href} className="text-sm text-brand-foreground underline-offset-4 hover:underline">
              {item.linkLabel ?? "Saber más"} <span aria-hidden>→</span>
            </a>
          )}
        </div>
      ))}
    </div>
  )
}

/** Rejilla de seis columnas para mosaicos de distinto tamaño. */
function BentoGrid({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="bento-grid" className={cn("grid auto-rows-[minmax(10rem,auto)] gap-4 @3xl:grid-cols-6", className)} {...props} />
}

type BentoCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Ilustración o vista previa; ocupa la parte superior de la tarjeta. */
  media?: React.ReactNode
  /** Columnas que ocupa en la rejilla de seis. */
  span?: 2 | 3 | 4 | 6
  /** Filas que ocupa. */
  rows?: 1 | 2
}

const SPANS = { 2: "@3xl:col-span-2", 3: "@3xl:col-span-3", 4: "@3xl:col-span-4", 6: "@3xl:col-span-6" }

/** Mosaico de un `BentoGrid`. */
function BentoCard({ eyebrow, title, description, media, span = 2, rows = 1, className, children, ...props }: BentoCardProps) {
  return (
    <div
      data-slot="bento-card"
      className={cn(
        "flex flex-col overflow-hidden rounded-lg border border-border-card bg-card transition-colors duration-200 hover:border-input",
        SPANS[span],
        rows === 2 && "@3xl:row-span-2",
        className
      )}
      {...props}
    >
      {media && <div className="relative min-h-32 flex-1 border-b border-border-card bg-surface-editor">{media}</div>}
      <div className="grid gap-2 p-6">
        {eyebrow && <Eyebrow className="text-[11px]">{eyebrow}</Eyebrow>}
        <h3 className="text-xl/[30px] font-normal tracking-[-0.4px]">{title}</h3>
        {description && <p className="text-sm/[22.4px] text-text-soft">{description}</p>}
        {children}
      </div>
    </div>
  )
}

export { FeatureGrid, BentoGrid, BentoCard }
export type { FeatureItem, FeatureGridProps, BentoCardProps }
