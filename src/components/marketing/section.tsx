import * as React from "react"
import { cn } from "../../lib/utils"
import { Eyebrow } from "../caeher/portfolio"

type Tone = "default" | "muted" | "brand" | "inverted"

const TONES: Record<Tone, string> = {
  default: "bg-background text-foreground",
  muted: "bg-card text-foreground",
  /** Superficie dorada muy tenue, el acento de marca de Caeher. */
  brand: "bg-brand-subtle text-foreground",
  /** Panel claro (marfil) con texto oscuro. */
  inverted:
    "bg-primary text-primary-foreground [&_[data-slot=eyebrow]]:text-primary-foreground/70 [&_[data-slot=marketing-heading-description]]:text-primary-foreground/75",
}

type MarketingSectionProps = React.ComponentProps<"section"> & {
  /** Fondo de la sección. */
  tone?: Tone
  /** Ancho máximo del contenido interior. */
  width?: "narrow" | "default" | "wide"
  /** Relleno vertical. */
  spacing?: "compact" | "default" | "loose"
}

/**
 * Contenedor base de las secciones de marketing. Es un contenedor de consulta
 * (`@container`), así que sus hijos se adaptan al ancho de la sección, no al de la ventana.
 */
function MarketingSection({ tone = "default", width = "default", spacing = "default", className, children, ...props }: MarketingSectionProps) {
  return (
    <section data-slot="marketing-section" data-tone={tone} className={cn("@container overflow-hidden", TONES[tone], className)} {...props}>
      <div
        className={cn(
          "mx-auto px-5 @2xl:px-10",
          width === "narrow" && "max-w-3xl",
          width === "default" && "max-w-6xl",
          width === "wide" && "max-w-7xl",
          spacing === "compact" && "py-10 @2xl:py-12",
          spacing === "default" && "py-14 @2xl:py-20",
          spacing === "loose" && "py-20 @2xl:py-28"
        )}
      >
        {children}
      </div>
    </section>
  )
}

type MarketingHeadingProps = Omit<React.ComponentProps<"div">, "title"> & {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  actions?: React.ReactNode
  align?: "start" | "center"
  /** Nivel del título; usa `h1` solo en la sección principal de la página. */
  as?: "h1" | "h2" | "h3"
  size?: "default" | "lg"
}

/** Antetítulo mono con punto dorado, título de tracking cerrado, entradilla y acciones. */
function MarketingHeading({ eyebrow, title, description, actions, align = "start", as: Title = "h2", size = "default", className, ...props }: MarketingHeadingProps) {
  return (
    <div
      data-slot="marketing-heading"
      className={cn("grid gap-4", align === "center" ? "mx-auto max-w-2xl justify-items-center text-center" : "max-w-2xl justify-items-start", className)}
      {...props}
    >
      {eyebrow && <Eyebrow dot>{eyebrow}</Eyebrow>}
      <Title
        className={cn(
          "font-normal tracking-[-0.05em] text-balance",
          size === "lg" ? "text-4xl leading-[1.05] @2xl:text-5xl @4xl:text-6xl" : "text-3xl leading-[1.16] @2xl:text-4xl"
        )}
      >
        {title}
      </Title>
      {description && (
        <p data-slot="marketing-heading-description" className={cn("leading-relaxed text-pretty text-text-soft", size === "lg" ? "text-base @2xl:text-lg" : "text-sm @2xl:text-[15px]")}>
          {description}
        </p>
      )}
      {actions && <div className={cn("mt-2 flex flex-wrap items-center gap-3", align === "center" && "justify-center")}>{actions}</div>}
    </div>
  )
}

export { MarketingSection, MarketingHeading }
export type { MarketingSectionProps, MarketingHeadingProps }
