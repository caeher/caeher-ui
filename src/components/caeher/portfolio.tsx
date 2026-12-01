import * as React from "react"

import { cn } from "../../lib/utils"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Wordmark } from "./logo"

type EyebrowProps = React.ComponentProps<"p"> & {
  /** Punto dorado antes del texto. */
  dot?: boolean
}

/** Texto mono en mayúsculas sobre un título. Numera («01 / …») solo secuencias reales. */
function Eyebrow({ dot = false, className, children, ...props }: EyebrowProps) {
  return (
    <p
      data-slot="eyebrow"
      className={cn("inline-flex items-center gap-2.5 font-mono text-xs/[18px] tracking-[0.7px] text-text-soft uppercase", className)}
      {...props}
    >
      {dot && <span className="inline-block size-1.5 bg-ring" aria-hidden />}
      {children}
    </p>
  )
}

type SectionHeadingProps = Omit<React.ComponentProps<"div">, "title"> & {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  /** Nota alineada a la derecha. */
  aside?: React.ReactNode
}

function SectionHeading({ eyebrow, title, aside, className, ...props }: SectionHeadingProps) {
  return (
    <div data-slot="section-heading" className={cn("flex flex-wrap items-end justify-between gap-6", className)} {...props}>
      <div className="flex flex-col gap-5">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="text-[clamp(30px,3.6vw,48px)]/[1.16] font-normal tracking-[-0.05em] text-foreground">{title}</h2>
      </div>
      {aside && <p className="max-w-80 text-right text-[15px]/6 text-[#a4a498]">{aside}</p>}
    </div>
  )
}

type ProjectCardProps = Omit<React.ComponentProps<"a">, "title"> & {
  title: React.ReactNode
  /** Número de la secuencia («01»). */
  num?: string
  description?: React.ReactNode
  tags?: string[]
  /** Etiqueta mono arriba a la izquierda de la zona visual. */
  kind?: string
  /** Icono arriba a la derecha de la zona visual. */
  icon?: React.ReactNode
  /** Contenido de la zona visual (178px de alto). */
  visual?: React.ReactNode
  visualClassName?: string
  cta?: string
  external?: boolean
}

function ProjectCard({
  title,
  num,
  description,
  tags,
  kind,
  icon,
  visual,
  visualClassName,
  cta = "Explorar proyecto",
  external = false,
  href = "#",
  className,
  ...props
}: ProjectCardProps) {
  return (
    <a
      data-slot="project-card"
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group/project flex flex-col overflow-hidden rounded-lg border border-border-card bg-card text-foreground no-underline transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#4a4a42] hover:bg-[#1e1e1b] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
        className
      )}
      {...props}
    >
      <div className={cn("relative h-[178px] overflow-hidden bg-surface-editor", visualClassName)}>
        {kind && <span className="absolute top-3.5 left-4 font-mono text-[11px] text-[#a6a69a]">{kind}</span>}
        {icon && <span className="absolute top-3 right-4 text-[#a6a69a] [&_svg]:size-4">{icon}</span>}
        {visual}
      </div>
      <div className="flex flex-col gap-3 px-6 pt-5">
        <div className="flex items-baseline justify-between">
          <h3 className="text-[23px]/[34.5px] font-normal tracking-[-0.6px]">{title}</h3>
          {num && <span className="font-mono text-[11px] text-[#767866]">{num}</span>}
        </div>
        {description && <p className="text-sm/[22.4px] text-text-soft">{description}</p>}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        )}
      </div>
      <div className="mx-6 mt-5 flex justify-between border-t border-border py-4 text-[13px] text-[#d7d5c7]">
        <span>{cta}</span>
        <span className="text-[#767866] transition-[transform,color] duration-200 group-hover/project:rotate-90 group-hover/project:text-foreground" aria-hidden>
          +
        </span>
      </div>
    </a>
  )
}

type PrincipleCardProps = Omit<React.ComponentProps<"article">, "title"> & {
  title: React.ReactNode
  num?: string
  icon?: React.ReactNode
}

function PrincipleCard({ title, num, icon, className, children, ...props }: PrincipleCardProps) {
  return (
    <article data-slot="principle-card" className={cn("flex flex-col gap-3.5 border-t border-[#3a3a34] pt-6", className)} {...props}>
      <div className="flex justify-between text-text-soft">
        {icon ? <span className="[&_svg]:size-[18px]">{icon}</span> : <span />}
        {num && <small className="font-mono text-[11px] text-[#767866]">{num}</small>}
      </div>
      <h3 className="text-xl/[30px] font-normal tracking-[-0.4px] text-foreground">{title}</h3>
      <p className="text-sm/[23.8px] text-[#a4a498]">{children}</p>
    </article>
  )
}

type SkillGroupProps = React.ComponentProps<"div"> & {
  label: string
  items: string[]
}

function SkillGroup({ label, items, className, ...props }: SkillGroupProps) {
  return (
    <div data-slot="skill-group" className={cn("flex flex-col gap-1.5", className)} {...props}>
      <small className="font-mono text-[10px] tracking-[0.7px] text-text-dim uppercase">{label}</small>
      <span className="text-sm/[23.8px] text-[#c2c1b4]">{items.join(" · ")}</span>
    </div>
  )
}

type NavBarProps = React.ComponentProps<"header"> & {
  links?: { label: string; href: string }[]
  cta?: { label: string; href: string }
  homeHref?: string
  /** Sustituye al `Wordmark` por defecto (logo, versión, botón de menú…). */
  brand?: React.ReactNode
  /** Contenido extra a la derecha, antes del `cta` (búsqueda, tema, iconos…). */
  actions?: React.ReactNode
  /** Clases para el `<nav>` de enlaces (p. ej. `hidden md:flex`). */
  linksClassName?: string
}

/** Cabecera de 75px con Wordmark, enlaces centrados y una píldora de acción. */
function NavBar({ links = [], cta, homeHref, brand, actions, linksClassName, className, ...props }: NavBarProps) {
  return (
    <header
      data-slot="nav-bar"
      className={cn(
        "flex min-h-[75px] flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-[#2a2a26] bg-background/90 px-10 backdrop-blur-sm",
        className
      )}
      {...props}
    >
      {brand ?? <Wordmark href={homeHref} />}
      <nav aria-label="Principal" className={cn("flex gap-8 text-sm", linksClassName)}>
        {links.map((l) => (
          <a key={l.label} href={l.href} className="text-[#bdbdb3] no-underline transition-colors duration-150 hover:text-foreground">
            {l.label}
          </a>
        ))}
      </nav>
      {(actions || cta) && (
        <div data-slot="nav-bar-actions" className="flex items-center gap-1">
          {actions}
          {cta && (
            <Button asChild size="sm">
              <a href={cta.href}>{cta.label}</a>
            </Button>
          )}
        </div>
      )}
    </header>
  )
}

const KEYWORD = /(\/\/.*$|"[^"]*"|\b(?:const|export|default|import|from|return|let)\b)/g

function highlightLine(line: string): React.ReactNode[] {
  const out: React.ReactNode[] = []
  let last = 0
  let k = 0
  for (const m of line.matchAll(KEYWORD)) {
    const index = m.index ?? 0
    if (index > last) out.push(line.slice(last, index))
    const t = m[0]
    const cls = t.startsWith("//") ? "text-[#6f6f64]" : t.startsWith('"') ? "text-[#9fc9a2]" : "text-ring"
    out.push(
      <span key={k++} className={cls}>
        {t}
      </span>
    )
    last = index + t.length
  }
  if (last < line.length) out.push(line.slice(last))
  return out
}

type CodeWindowProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: string
  files?: string[]
  /** Archivo activo (controlado). */
  activeFile?: string
  defaultFile?: string
  onFileChange?: (file: string) => void
  lines: string[]
  /** Muestra el cursor parpadeante al final. */
  caret?: boolean
  statusLeft?: string
  statusRight?: string
  /** Panel lateral derecho opcional. */
  aside?: React.ReactNode
}

/** Ventana de editor de código del hero. */
function CodeWindow({
  title = "cristian / workspace",
  files = [],
  activeFile,
  defaultFile,
  onFileChange,
  lines,
  caret = false,
  statusLeft = "TypeScript",
  statusRight = "UTF-8  ·  portfolio",
  aside,
  className,
  ...props
}: CodeWindowProps) {
  const [inner, setInner] = React.useState(defaultFile ?? files[0])
  const current = activeFile ?? inner
  const select = (f: string) => {
    if (activeFile === undefined) setInner(f)
    onFileChange?.(f)
  }

  return (
    <div
      data-slot="code-window"
      className={cn(
        "overflow-hidden rounded-xl border border-[#302f2a] bg-surface-editor text-foreground shadow-[0_30px_80px_rgba(0,0,0,0.45)]",
        className
      )}
      {...props}
    >
      <div className="grid grid-cols-[80px_1fr_80px] items-center border-b border-[#302f2a] bg-[#191917] px-4 py-3 font-mono text-[11px] text-text-dim">
        <div className="flex gap-[7px]" aria-hidden>
          <i className="size-[9px] rounded-full bg-[#3a3a34]" />
          <i className="size-[9px] rounded-full bg-[#3a3a34]" />
          <i className="size-[9px] rounded-full bg-[#3a3a34]" />
        </div>
        <span className="text-center">{title}</span>
        <span className="text-right">{current}</span>
      </div>
      <div className="flex flex-wrap">
        {files.length > 0 && (
          <div className="flex flex-[0_0_200px] flex-col gap-0.5 border-r border-[#302f2a] bg-[#181816] py-4 text-xs/[18px]">
            <div className="px-4 pb-2 font-mono text-[10px] tracking-[0.7px] text-text-dim">EXPLORER</div>
            {files.map((f) => (
              <button
                key={f}
                type="button"
                aria-current={f === current}
                onClick={() => select(f)}
                className="block w-full cursor-pointer border-0 border-l-2 border-transparent bg-transparent py-1.5 pr-4 pl-7 text-left text-text-soft transition-colors duration-150 hover:bg-[#22221f] hover:text-foreground aria-[current=true]:border-ring aria-[current=true]:bg-[#2a2a25] aria-[current=true]:text-foreground"
              >
                {f}
              </button>
            ))}
          </div>
        )}
        <div className="flex min-w-0 flex-[1_1_320px] flex-col">
          <div className="flex border-b border-[#302f2a] bg-[#191917]">
            <span className="self-start border-r border-[#302f2a] bg-surface-editor px-4 py-2 font-mono text-[11px] text-[#d7d5c7]">{current} ×</span>
          </div>
          <pre className="m-0 flex-1 overflow-x-auto px-6 py-5 font-mono text-xs/[19.8px] whitespace-pre text-[#a6b6b6]">
            {lines.map((ln, i) => (
              <React.Fragment key={i}>
                <span className="inline-block w-[26px] text-[#5f5f56] select-none">{String(i + 1).padStart(2, "0")}</span>
                {highlightLine(ln)}
                {i < lines.length - 1 ? "\n" : caret ? (
                  <span className="ml-px inline-block h-3.5 w-[7px] animate-[caeher-blink_1.1s_steps(1)_infinite] bg-ring align-text-bottom" />
                ) : null}
              </React.Fragment>
            ))}
          </pre>
          <div className="flex justify-between border-t border-[#302f2a] bg-[#191917] px-4 py-1.5 font-mono text-[10px] text-text-dim">
            <span>{statusLeft}</span>
            <span>{statusRight}</span>
          </div>
        </div>
        {aside && <div className="flex-[0_0_300px] border-l border-[#302f2a] bg-[#1a1a17] p-6">{aside}</div>}
      </div>
    </div>
  )
}

export { Eyebrow, SectionHeading, ProjectCard, PrincipleCard, SkillGroup, NavBar, CodeWindow }
export type { EyebrowProps, SectionHeadingProps, ProjectCardProps, PrincipleCardProps, SkillGroupProps, NavBarProps, CodeWindowProps }
