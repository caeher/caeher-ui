import * as React from "react"
import { cn } from "../../lib/utils"
import { MarketingHeading, MarketingSection, type MarketingSectionProps } from "./section"

type HeroSectionProps = Omit<MarketingSectionProps, "title"> & {
  /** Píldora de anuncio sobre el título (p. ej. un `HeroAnnouncement`). */
  announcement?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  actions?: React.ReactNode
  /** Texto breve bajo las acciones: garantías, condiciones, etc. */
  footnote?: React.ReactNode
  /** Imagen, captura o composición que acompaña al texto. */
  media?: React.ReactNode
  /** `split`: texto y media en dos columnas; `centered`: todo centrado y la media debajo. */
  layout?: "split" | "centered"
}

/** Sección principal de una página: titular, acciones y, opcionalmente, una imagen. */
function HeroSection({ announcement, title, description, actions, footnote, media, layout = "split", width = "wide", spacing = "loose", ...props }: HeroSectionProps) {
  const centered = layout === "centered"
  return (
    <MarketingSection width={width} spacing={spacing} data-layout={layout} {...props}>
      <div className={cn("grid items-center gap-12", !centered && media && "@4xl:grid-cols-2 @4xl:gap-10")}>
        <div className={cn("grid gap-6", centered ? "justify-items-center text-center" : "justify-items-start")}>
          {announcement}
          <MarketingHeading as="h1" size="lg" align={centered ? "center" : "start"} title={title} description={description} actions={actions} />
          {footnote && <p className="font-mono text-[11px] tracking-[0.4px] text-text-dim">{footnote}</p>}
        </div>
        {media && <div className={cn("min-w-0", centered && "mx-auto w-full max-w-5xl")}>{media}</div>}
      </div>
    </MarketingSection>
  )
}

type HeroAnnouncementProps = React.ComponentProps<"a"> & { label?: React.ReactNode }

/** Píldora enlazada para anunciar una novedad encima del titular. */
function HeroAnnouncement({ label, children, className, ...props }: HeroAnnouncementProps) {
  return (
    <a
      data-slot="hero-announcement"
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border-card bg-card py-1 pr-3 pl-1 text-xs text-text-soft no-underline transition-colors duration-150 hover:border-border-strong hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
        className
      )}
      {...props}
    >
      {label && <span className="rounded-full border border-ring/60 px-2 py-0.5 font-mono text-[10px] tracking-[0.6px] text-ring uppercase">{label}</span>}
      {children}
    </a>
  )
}

/** Marco tipo ventana de editor para mostrar una captura o una composición de producto. */
function ProductFrame({ title, className, children, ...props }: Omit<React.ComponentProps<"figure">, "title"> & { title?: React.ReactNode }) {
  return (
    <figure
      data-slot="product-frame"
      className={cn("overflow-hidden rounded-xl border border-border-card bg-surface-editor shadow-[0_30px_80px_rgba(0,0,0,0.45)]", className)}
      {...props}
    >
      <div className="grid grid-cols-[48px_1fr_48px] items-center border-b border-border-card bg-card px-4 py-2.5" aria-hidden={title ? undefined : true}>
        <span className="flex gap-[7px]" aria-hidden>
          <i className="size-[9px] rounded-full bg-border-strong" />
          <i className="size-[9px] rounded-full bg-border-strong" />
          <i className="size-[9px] rounded-full bg-border-strong" />
        </span>
        {title && <span className="truncate text-center font-mono text-[11px] text-text-dim">{title}</span>}
      </div>
      {children}
    </figure>
  )
}

export { HeroSection, HeroAnnouncement, ProductFrame }
export type { HeroSectionProps, HeroAnnouncementProps }
