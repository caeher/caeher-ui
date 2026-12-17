import * as React from "react"
import { CheckIcon, XIcon } from "lucide-react"
import { cn } from "../../lib/utils"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { Button } from "../ui/button"
import { Input } from "../ui/input"

/* ───────────── Llamada a la acción ───────────── */

type CtaPanelProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  actions?: React.ReactNode
  media?: React.ReactNode
  /** `brand`: superficie de editor con grano y halo dorado; `subtle`: tarjeta con borde. */
  tone?: "brand" | "subtle"
}

/** Panel de llamada a la acción, con imagen opcional a la derecha. */
function CtaPanel({ title, description, actions, media, tone = "brand", className, ...props }: CtaPanelProps) {
  return (
    <div
      data-slot="cta-panel"
      data-tone={tone}
      className={cn(
        "relative isolate grid items-center gap-8 overflow-hidden rounded-xl border px-6 py-12 @2xl:px-12",
        media && "@4xl:grid-cols-2",
        tone === "brand" ? "fx-noise border-brand-muted bg-surface-editor [--noise-opacity:0.06]" : "border-border-card bg-card",
        className
      )}
      {...props}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-28 -right-28 -z-10 size-80 rounded-full blur-3xl",
          tone === "brand" ? "bg-ring/25" : "bg-brand-subtle"
        )}
      />
      <div className={cn("relative grid gap-4", !media && "mx-auto max-w-2xl justify-items-center text-center")}>
        <h2 className="text-3xl leading-[1.16] font-normal tracking-[-0.05em] text-balance @2xl:text-4xl">{title}</h2>
        {description && <p className="leading-relaxed text-pretty text-text-soft">{description}</p>}
        {actions && <div className={cn("mt-2 flex flex-wrap gap-3", !media && "justify-center")}>{actions}</div>}
      </div>
      {media && <div className="relative min-w-0">{media}</div>}
    </div>
  )
}

/* ───────────── Cifras ───────────── */

type StatItem = { value: React.ReactNode; label: React.ReactNode; description?: React.ReactNode }

/** Cifras destacadas en rejilla (`cards`) o separadas por líneas (`divided`). */
function MarketingStats({ items, variant = "divided", className, ...props }: React.ComponentProps<"dl"> & { items: StatItem[]; variant?: "divided" | "cards" }) {
  return (
    <dl
      data-slot="marketing-stats"
      className={cn(
        "grid grid-cols-1 @xl:grid-cols-2",
        items.length >= 4 ? "@4xl:grid-cols-4" : "@4xl:grid-cols-3",
        variant === "divided" ? "gap-px overflow-hidden rounded-lg border border-border-card bg-border-card" : "gap-4",
        className
      )}
      {...props}
    >
      {items.map((item, index) => (
        <div key={index} className={cn("flex flex-col gap-1.5 bg-card p-6", variant === "cards" && "rounded-lg border border-border-card")}>
          <dt className="font-mono text-[11px] tracking-[0.7px] text-text-dim uppercase">{item.label}</dt>
          <dd className="tabular order-first text-3xl font-normal text-foreground @2xl:text-4xl">{item.value}</dd>
          {item.description && <dd className="text-xs text-text-soft">{item.description}</dd>}
        </div>
      ))}
    </dl>
  )
}

/* ───────────── Testimonios ───────────── */

type Testimonial = { quote: React.ReactNode; name: string; role?: React.ReactNode; avatar?: string }

function initialsOf(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
}

function Author({ name, role, avatar, size = "default" }: Omit<Testimonial, "quote"> & { size?: "default" | "lg" }) {
  return (
    <figcaption className="flex items-center gap-3">
      <Avatar className={size === "lg" ? "size-11" : "size-9"}>
        {avatar && <AvatarImage src={avatar} alt="" />}
        <AvatarFallback className="bg-tag text-xs text-tag-foreground">{initialsOf(name)}</AvatarFallback>
      </Avatar>
      <div className="text-sm text-left">
        <div className="text-foreground">{name}</div>
        {role && <div className="font-mono text-[11px] tracking-[0.4px] text-text-dim">{role}</div>}
      </div>
    </figcaption>
  )
}

/** Una cita grande centrada. */
function TestimonialHighlight({ quote, name, role, avatar, className, ...props }: Testimonial & Omit<React.ComponentProps<"figure">, "children">) {
  return (
    <figure data-slot="testimonial-highlight" className={cn("mx-auto grid max-w-3xl justify-items-center gap-8 text-center", className)} {...props}>
      <span aria-hidden className="font-mono text-4xl leading-none text-ring">“</span>
      <blockquote className="-mt-4 text-xl leading-relaxed font-normal tracking-[-0.03em] text-balance @2xl:text-2xl">
        <p>{quote}</p>
      </blockquote>
      <Author name={name} role={role} avatar={avatar} size="lg" />
    </figure>
  )
}

/** Varias opiniones en columnas tipo mosaico. */
function TestimonialGrid({ items, className, ...props }: React.ComponentProps<"div"> & { items: Testimonial[] }) {
  return (
    <div data-slot="testimonial-grid" className={cn("gap-4 @2xl:columns-2 @4xl:columns-3", className)} {...props}>
      {items.map((item, index) => (
        <figure key={index} className="mb-4 grid break-inside-avoid gap-5 rounded-lg border border-border-card bg-card p-6">
          <blockquote className="text-sm/[23.8px] text-text-soft">
            <p>“{item.quote}”</p>
          </blockquote>
          <Author name={item.name} role={item.role} avatar={item.avatar} />
        </figure>
      ))}
    </div>
  )
}

/* ───────────── Logos ───────────── */

type LogoItem = { name: string; logo?: React.ReactNode }

/** Fila de logos de clientes o aliados; si no hay logo, muestra el nombre. */
function LogoCloud({ title, items, className, ...props }: Omit<React.ComponentProps<"div">, "title"> & { title?: React.ReactNode; items: LogoItem[] }) {
  return (
    <div data-slot="logo-cloud" className={cn("grid gap-8", className)} {...props}>
      {title && <p className="text-center font-mono text-[11px] tracking-[0.7px] text-text-dim uppercase">{title}</p>}
      <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-6 @2xl:grid-cols-3 @4xl:flex @4xl:flex-wrap @4xl:justify-center @4xl:gap-x-12">
        {items.map((item) => (
          <li key={item.name} className="flex items-center justify-center gap-2 text-text-dim transition-colors duration-200 hover:text-foreground">
            {item.logo ?? <span className="text-lg tracking-[-0.04em]">{item.name}</span>}
            {item.logo && <span className="sr-only">{item.name}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ───────────── Boletín ───────────── */

type NewsletterFormProps = Omit<React.ComponentProps<"form">, "onSubmit"> & {
  /** Recibe el correo; si devuelve una promesa, el botón espera a que termine. */
  onSubscribe?: (email: string) => void | Promise<void>
  placeholder?: string
  submitLabel?: React.ReactNode
  successMessage?: React.ReactNode
  note?: React.ReactNode
}

/** Campo de correo y botón de suscripción, con mensaje de confirmación. */
function NewsletterForm({
  onSubscribe,
  placeholder = "tu@correo.com",
  submitLabel = "Suscribirme",
  successMessage = "¡Listo! Revisa tu correo para confirmar.",
  note,
  className,
  ...props
}: NewsletterFormProps) {
  const [status, setStatus] = React.useState<"idle" | "sending" | "done">("idle")
  const id = React.useId()
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = String(new FormData(event.currentTarget).get("email") ?? "")
    setStatus("sending")
    try {
      await onSubscribe?.(email)
      setStatus("done")
    } catch {
      setStatus("idle")
    }
  }
  return (
    <form data-slot="newsletter-form" onSubmit={handleSubmit} className={cn("@container grid w-full max-w-md gap-2", className)} {...props}>
      <div className="flex flex-col gap-2 @xs:flex-row">
        <label htmlFor={id} className="sr-only">
          Correo electrónico
        </label>
        <Input id={id} name="email" type="email" required autoComplete="email" placeholder={placeholder} disabled={status !== "idle"} className="flex-1" />
        <Button type="submit" disabled={status !== "idle"}>
          {submitLabel}
        </Button>
      </div>
      <p role="status" className={cn("text-xs", status === "done" ? "text-success" : "text-text-dim")}>
        {status === "done" ? successMessage : note}
      </p>
    </form>
  )
}

/* ───────────── Preguntas frecuentes ───────────── */

type FaqItem = { question: string; answer: React.ReactNode }

/** Preguntas frecuentes como acordeón (`accordion`) o en dos columnas abiertas (`columns`). */
function FaqList({ items, variant = "accordion", className, ...props }: React.ComponentProps<"div"> & { items: FaqItem[]; variant?: "accordion" | "columns" }) {
  if (variant === "columns") {
    return (
      <div data-slot="faq-list" data-variant={variant} className={cn("@container", className)} {...props}>
        <dl className="grid gap-x-10 gap-y-8 @2xl:grid-cols-2">
          {items.map((item) => (
            <div key={item.question} className="grid gap-2 border-t border-border-strong pt-5">
              <dt className="text-foreground">{item.question}</dt>
              <dd className="text-sm/[22.4px] text-text-soft">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    )
  }
  return (
    <div data-slot="faq-list" data-variant={variant} className={cn(className)} {...props}>
      <Accordion type="single" collapsible>
        {items.map((item, index) => (
          <AccordionItem key={item.question} value={String(index)} className="border-border-card">
            <AccordionTrigger className="font-normal">{item.question}</AccordionTrigger>
            <AccordionContent className="text-text-soft">{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

/* ───────────── Equipo ───────────── */

type TeamMember = {
  name: string
  role: React.ReactNode
  avatar?: string
  bio?: React.ReactNode
  links?: { label: string; href: string; icon: React.ReactNode }[]
}

/** Personas del equipo con foto, cargo y enlaces. */
function TeamGrid({ members, variant = "cards", className, ...props }: React.ComponentProps<"ul"> & { members: TeamMember[]; variant?: "cards" | "compact" }) {
  return (
    <ul data-slot="team-grid" data-variant={variant} className={cn("grid gap-6 @xl:grid-cols-2", variant === "cards" ? "@4xl:grid-cols-3" : "@4xl:grid-cols-4", className)} {...props}>
      {members.map((member) => (
        <li key={member.name} className={cn(variant === "cards" ? "grid gap-4 rounded-lg border border-border-card bg-card p-6" : "flex items-center gap-4")}>
          <Avatar className={variant === "cards" ? "size-14" : "size-11"}>
            {member.avatar && <AvatarImage src={member.avatar} alt="" />}
            <AvatarFallback className="bg-tag text-tag-foreground">{initialsOf(member.name)}</AvatarFallback>
          </Avatar>
          <div className="grid gap-1">
            <h3 className="text-foreground">{member.name}</h3>
            <p className="font-mono text-[11px] tracking-[0.6px] text-ring uppercase">{member.role}</p>
            {variant === "cards" && member.bio && <p className="mt-1 text-sm/[22.4px] text-text-soft">{member.bio}</p>}
            {member.links && member.links.length > 0 && (
              <div className="mt-2 flex gap-3">
                {member.links.map((link) => (
                  <a key={link.href} href={link.href} aria-label={`${link.label} de ${member.name}`} className="text-text-dim transition-colors hover:text-foreground [&_svg]:size-4">
                    {link.icon}
                  </a>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

/* ───────────── Precios ───────────── */

type PricingTier = {
  id: string
  name: string
  description?: React.ReactNode
  /** Precio por ciclo; usa una cadena para «A medida». */
  price: { monthly: number | string; yearly?: number | string }
  features: React.ReactNode[]
  cta: React.ReactNode
  highlighted?: boolean
  badge?: React.ReactNode
}

type PricingTiersProps = React.ComponentProps<"div"> & {
  tiers: PricingTier[]
  /** Ciclo mostrado; si se omite, el componente lo gestiona y muestra el selector. */
  billing?: "monthly" | "yearly"
  onBillingChange?: (billing: "monthly" | "yearly") => void
  currency?: string
  locale?: string
  yearlyNote?: React.ReactNode
}

/** Planes de precios con selector mensual/anual y plan destacado con borde dorado. */
function PricingTiers({ tiers, billing: billingProp, onBillingChange, currency = "USD", locale = "es", yearlyNote = "2 meses gratis", className, ...props }: PricingTiersProps) {
  const [internal, setInternal] = React.useState<"monthly" | "yearly">("monthly")
  const billing = billingProp ?? internal
  const hasYearly = tiers.some((tier) => tier.price.yearly !== undefined)
  const change = (next: "monthly" | "yearly") => {
    setInternal(next)
    onBillingChange?.(next)
  }
  const format = (value: number | string) =>
    typeof value === "number" ? new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(value) : value

  return (
    <div data-slot="pricing-tiers" className={cn("@container grid gap-8", className)} {...props}>
      {hasYearly && (
        <div role="radiogroup" aria-label="Ciclo de facturación" className="mx-auto flex items-center gap-1 rounded-full border border-border-card bg-card p-1 text-sm">
          {(["monthly", "yearly"] as const).map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={billing === option}
              onClick={() => change(option)}
              className={cn(
                "rounded-full px-4 py-1.5 transition-colors duration-150 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                billing === option ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {option === "monthly" ? "Mensual" : "Anual"}
              {option === "yearly" && yearlyNote && <span className="ml-1.5 text-xs opacity-80">· {yearlyNote}</span>}
            </button>
          ))}
        </div>
      )}
      <div className={cn("mx-auto grid w-full items-start gap-4", tiers.length >= 3 ? "@4xl:grid-cols-3" : "@3xl:grid-cols-2", tiers.length === 2 && "max-w-4xl")}>
        {tiers.map((tier) => {
          const value = billing === "yearly" && tier.price.yearly !== undefined ? tier.price.yearly : tier.price.monthly
          const titleId = `${tier.id}-title`
          return (
            <section
              key={tier.id}
              aria-labelledby={titleId}
              data-highlighted={tier.highlighted || undefined}
              className={cn(
                "relative grid gap-6 rounded-lg border bg-card p-7",
                tier.highlighted ? "border-ring shadow-[0_24px_60px_rgba(0,0,0,0.35)] @4xl:-my-3 @4xl:py-10" : "border-border-card"
              )}
            >
              <div className="grid gap-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 id={titleId} className="font-mono text-xs tracking-[0.7px] text-text-soft uppercase">
                    {tier.name}
                  </h3>
                  {tier.badge && <span className="rounded-md border border-ring px-[7px] py-[3px] text-xs leading-4 text-ring">{tier.badge}</span>}
                </div>
                {tier.description && <p className="text-sm text-text-soft">{tier.description}</p>}
              </div>
              <p className="flex items-baseline gap-1">
                <span className="text-4xl font-normal tracking-[-0.05em]">{format(value)}</span>
                {typeof value === "number" && <span className="text-sm text-text-dim">/{billing === "yearly" ? "año" : "mes"}</span>}
              </p>
              {tier.cta}
              <ul className="grid gap-2.5 border-t border-border-card pt-5 text-sm text-text-soft">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex gap-2.5">
                    <CheckIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-ring" />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}

/* ───────────── Pie y aviso ───────────── */

type FooterColumn = { title: string; links: { label: React.ReactNode; href: string }[] }

/** Pie de sitio con marca, columnas de enlaces y franja legal. */
function MarketingFooter({
  brand,
  description,
  columns,
  bottom,
  social,
  className,
  ...props
}: React.ComponentProps<"footer"> & { brand: React.ReactNode; description?: React.ReactNode; columns: FooterColumn[]; bottom?: React.ReactNode; social?: React.ReactNode }) {
  return (
    <footer data-slot="marketing-footer" className={cn("@container border-t border-border-card bg-background", className)} {...props}>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 @2xl:px-10 @4xl:grid-cols-[1.2fr_2fr]">
        <div className="grid content-start gap-3">
          {brand}
          {description && <p className="max-w-xs text-sm/[22.4px] text-text-soft">{description}</p>}
          {social && <div className="mt-2 flex gap-3 text-text-dim [&_a:hover]:text-foreground [&_svg]:size-5">{social}</div>}
        </div>
        <div className="grid grid-cols-2 gap-8 @2xl:grid-cols-4">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="grid content-start gap-3">
              <h3 className="font-mono text-[10px] tracking-[0.7px] text-text-dim uppercase">{column.title}</h3>
              <ul className="grid gap-2 text-sm">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-muted-foreground no-underline transition-colors duration-150 hover:text-foreground">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      {bottom && (
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-border-card px-5 py-6 font-mono text-[11px] text-text-dim @2xl:px-10">{bottom}</div>
      )}
    </footer>
  )
}

/** Franja de anuncio en la parte superior; descartable si se pasa `onDismiss`. */
function AnnouncementBar({ children, action, onDismiss, className, ...props }: React.ComponentProps<"div"> & { action?: React.ReactNode; onDismiss?: () => void }) {
  return (
    <div data-slot="announcement-bar" className={cn("flex items-center gap-3 border-b border-brand-muted bg-brand-subtle px-4 py-2.5 text-sm text-foreground", className)} {...props}>
      <span aria-hidden className="hidden size-1.5 shrink-0 bg-ring sm:inline-block" />
      <p className="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
        {children}
        {action}
      </p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Cerrar aviso"
          className="grid size-7 place-items-center rounded-full text-text-soft transition-colors hover:bg-brand-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <XIcon aria-hidden className="size-3.5" />
        </button>
      )}
    </div>
  )
}

export { CtaPanel, MarketingStats, TestimonialHighlight, TestimonialGrid, LogoCloud, NewsletterForm, FaqList, TeamGrid, PricingTiers, MarketingFooter, AnnouncementBar }
export type { CtaPanelProps, StatItem, Testimonial, LogoItem, NewsletterFormProps, FaqItem, TeamMember, PricingTier, PricingTiersProps, FooterColumn }
