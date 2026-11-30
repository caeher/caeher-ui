import * as React from "react"
import { AlertTriangleIcon, BrainIcon, CheckIcon, ChevronDownIcon, LinkIcon, ShieldIcon, WrenchIcon, XIcon } from "lucide-react"

import { useControllableState } from "../../hooks/use-controllable-state"
import { cn } from "../../lib/utils"
import { Button } from "../ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible"
import { Spinner } from "../ui/spinner"
import { AI_IN, CopyIcon, SHIMMER, highlight, useCopied } from "./shared"

const HEAD =
  "group/head inline-flex cursor-pointer items-center gap-2 border-0 bg-transparent py-0.5 text-sm/[22px] text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
const CHEV = "size-[13px] transition-transform duration-200 group-data-[state=open]/head:rotate-180"

type AiReasoningProps = Omit<React.ComponentProps<"div">, "children"> & {
  children?: React.ReactNode
  /** Mientras es `true` muestra «Pensando…» y mantiene el panel abierto. */
  streaming?: boolean
  /** Segundos que tardó el razonamiento. */
  duration?: number
  defaultOpen?: boolean
}

/** Razonamiento del modelo: se abre mientras piensa y se pliega al terminar. */
function AiReasoning({ children, streaming = false, duration, defaultOpen, className, ...props }: AiReasoningProps) {
  const [open, setOpen] = React.useState(defaultOpen ?? streaming)
  const was = React.useRef(streaming)
  React.useEffect(() => {
    if (streaming) setOpen(true)
    else if (was.current) setOpen(false)
    was.current = streaming
  }, [streaming])

  return (
    <Collapsible open={open} onOpenChange={setOpen} data-slot="ai-reasoning" className={className} {...props}>
      <CollapsibleTrigger className={HEAD}>
        <BrainIcon className="size-[15px]" />
        {streaming ? <span className={SHIMMER}>Pensando…</span> : <span>{duration ? `Razonó durante ${duration} s` : "Razonamiento"}</span>}
        <ChevronDownIcon className={CHEV} />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="mt-2 mb-0.5 ml-[7px] border-l border-border py-0.5 pl-4 text-sm/[22px] text-text-soft">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  )
}

type AiCodeBlockProps = React.ComponentProps<"div"> & {
  code: string
  language?: string
  filename?: string
  showLineNumbers?: boolean
}

/** Bloque de código con cabecera, botón de copiar y resaltado mínimo. */
function AiCodeBlock({ code, language = "ts", filename, showLineNumbers = false, className, ...props }: AiCodeBlockProps) {
  const [copied, copy] = useCopied()
  const lines = code.split("\n")
  return (
    <div data-slot="ai-code-block" className={cn("overflow-hidden rounded-[10px] border border-border-card bg-card font-mono", className)} {...props}>
      <div className="flex items-center justify-between border-b border-border py-1.5 pr-2 pl-3.5 font-mono text-xs/[18px] text-text-dim">
        <span>{filename ?? language}</span>
        <button
          type="button"
          aria-label="Copiar código"
          onClick={() => copy(code)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border-0 bg-transparent px-2 py-1 font-sans text-xs/[18px] font-medium text-text-soft transition-colors duration-150 hover:bg-accent hover:text-foreground"
        >
          {copied ? <CheckIcon className="size-[13px]" /> : <CopyIcon className="size-[13px]" />}
          {copied ? "Copiado" : "Copiar"}
        </button>
      </div>
      <pre className="m-0 flex gap-4 overflow-auto px-4 py-3.5 font-mono text-[13px]/[22px] text-secondary-foreground">
        {showLineNumbers && (
          <span aria-hidden className="text-right whitespace-pre text-text-dim select-none">{lines.map((_, i) => `${i + 1}\n`).join("")}</span>
        )}
        <code>{highlight(code, language)}</code>
      </pre>
    </div>
  )
}

type ToolStatus = "pending" | "running" | "done" | "error" | "approval"

const TOOL_STATE: Record<ToolStatus, { label: string; cls: string }> = {
  pending: { label: "Pendiente", cls: "bg-secondary text-secondary-foreground [&_i]:border-[1.5px] [&_i]:border-current [&_i]:bg-transparent" },
  running: { label: "Ejecutando", cls: "bg-secondary text-secondary-foreground" },
  done: { label: "Completado", cls: "bg-[rgba(0,150,137,0.16)] text-[#5fd1c4]" },
  error: { label: "Error", cls: "bg-destructive/15 text-[#ff8a80]" },
  approval: { label: "Espera aprobación", cls: "bg-ring/15 text-ring" },
}

const stringify = (v: unknown) => (typeof v === "string" ? v : JSON.stringify(v, null, 2))

type AiToolProps = Omit<React.ComponentProps<"div">, "children"> & {
  name: string
  status?: ToolStatus
  input?: unknown
  output?: unknown
  error?: string
  defaultOpen?: boolean
  children?: React.ReactNode
}

/** Llamada a herramienta con estado, parámetros y resultado. */
function AiTool({ name, status = "done", input, output, error, defaultOpen, className, children, ...props }: AiToolProps) {
  const [open, setOpen] = React.useState(defaultOpen ?? (status !== "running" && status !== "pending"))
  const meta = TOOL_STATE[status]
  const pre = "m-0 block overflow-auto rounded-md border border-border bg-background px-3 py-2.5 font-mono text-[13px]/[22px] whitespace-pre-wrap text-secondary-foreground"
  const label = "mt-1.5 font-mono text-[11px]/4 font-medium tracking-[0.08em] text-text-dim uppercase"
  return (
    <Collapsible open={open} onOpenChange={setOpen} data-slot="ai-tool" className={cn("overflow-hidden rounded-[10px] border border-border-card bg-card", className)} {...props}>
      <CollapsibleTrigger className="group/head flex w-full cursor-pointer items-center gap-2.5 border-0 bg-transparent px-3.5 py-2.5 text-left text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
        <WrenchIcon className="size-[15px] text-text-soft" />
        <code className="font-mono text-[13px] font-medium">{name}</code>
        <span className="flex-1" />
        <span className={cn("inline-flex h-[22px] items-center gap-1.5 rounded-full px-2 text-xs/none font-medium", meta.cls)}>
          {status === "running" ? <Spinner className="size-[11px]" /> : <i className="size-1.5 rounded-full bg-current" />}
          {meta.label}
        </span>
        <ChevronDownIcon className={CHEV} />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="flex flex-col gap-1.5 px-3.5 pb-3.5">
          {input !== undefined && (<><p className={label}>Parámetros</p><pre className={pre}>{highlight(stringify(input), "json")}</pre></>)}
          {output !== undefined && (<><p className={label}>Resultado</p><pre className={pre}>{highlight(stringify(output), "json")}</pre></>)}
          {error && <p className="mt-1 flex items-center gap-2 text-sm/5 text-[#ff8a80]"><AlertTriangleIcon className="size-3.5" />{error}</p>}
          {children}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

type AiCitationProps = Omit<React.ComponentProps<"a">, "title"> & {
  /** Número de la fuente. */
  n: number
  title?: string
}

/** Marca numerada de cita dentro del texto. */
function AiCitation({ n, title, href = "#", className, ...props }: AiCitationProps) {
  return (
    <a
      data-slot="ai-citation"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      aria-label={`Fuente ${n}${title ? `: ${title}` : ""}`}
      className={cn("mx-0.5 inline-grid h-[18px] min-w-[18px] place-items-center rounded-full bg-ring/15 px-[5px] align-[2px] font-mono text-[11px]/none font-semibold text-ring no-underline transition-colors duration-150 hover:bg-ring/30", className)}
      {...props}
    >
      {n}
    </a>
  )
}

type AiSource = { title: string; url: string; domain?: string }
type AiSourcesProps = Omit<React.ComponentProps<"div">, "children"> & { sources: AiSource[]; defaultOpen?: boolean }

function hostname(url: string) {
  try { return new URL(url).hostname.replace(/^www\./, "") } catch { return "" }
}

/** Lista plegable de fuentes consultadas. */
function AiSources({ sources, defaultOpen = false, className, ...props }: AiSourcesProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  return (
    <Collapsible open={open} onOpenChange={setOpen} data-slot="ai-sources" className={className} {...props}>
      <CollapsibleTrigger className={HEAD}>
        <LinkIcon className="size-3.5" />
        <span>Usó {sources.length} fuente{sources.length === 1 ? "" : "s"}</span>
        <ChevronDownIcon className={CHEV} />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ol className="mt-2 grid list-none grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-2 p-0">
          {sources.map((x, i) => {
            const dom = x.domain ?? hostname(x.url)
            return (
              <li key={i}>
                <a href={x.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 rounded-lg border border-border-card bg-card px-3 py-2.5 text-inherit no-underline transition-colors duration-150 hover:border-input hover:bg-muted">
                  <span className="grid size-6 flex-none place-items-center rounded-md bg-tag font-mono text-xs font-semibold text-tag-foreground">{(dom.charAt(0) || "·").toUpperCase()}</span>
                  <span className="flex min-w-0 flex-col">
                    <b className="truncate text-[13px]/[18px] font-semibold text-foreground">{x.title}</b>
                    <span className="font-mono text-xs/4 text-text-dim">{i + 1} · {dom}</span>
                  </span>
                </a>
              </li>
            )
          })}
        </ol>
      </CollapsibleContent>
    </Collapsible>
  )
}

type AiPlanStep = { title: string; description?: string; status?: "pending" | "current" | "done" }
type AiPlanProps = Omit<React.ComponentProps<"div">, "title"> & { title?: string; steps: AiPlanStep[] }

/** Plan de pasos con progreso. */
function AiPlan({ title = "Plan", steps, className, ...props }: AiPlanProps) {
  const done = steps.filter((s) => s.status === "done").length
  return (
    <div data-slot="ai-plan" className={cn("rounded-[10px] border border-border-card bg-card px-4 py-3.5", className)} {...props}>
      <div className="mb-2.5 flex items-baseline justify-between">
        <b className="text-sm text-foreground">{title}</b>
        <span className="font-mono text-xs text-text-dim">{done} de {steps.length}</span>
      </div>
      <ol className="m-0 flex list-none flex-col p-0">
        {steps.map((x, i) => {
          const st = x.status ?? "pending"
          return (
            <li key={i} aria-current={st === "current" ? "step" : undefined} className="relative flex gap-3 py-1.5 not-last:after:absolute not-last:after:top-7 not-last:after:-bottom-1.5 not-last:after:left-[9.5px] not-last:after:w-px not-last:after:bg-border not-last:after:content-['']">
              <span className={cn("grid size-5 flex-none place-items-center rounded-full border-[1.5px] border-input text-primary-foreground transition-colors duration-200", st === "done" && "border-foreground bg-foreground", st === "current" && "border-ring")}>
                {st === "done" ? <CheckIcon className="size-3" strokeWidth={2.4} /> : st === "current" ? <i className="size-2 animate-[caeher-blink_1.2s_steps(1)_infinite] rounded-full bg-ring" /> : null}
              </span>
              <span className={cn("flex flex-col gap-0.5 text-sm/5 text-text-soft", st === "current" && "font-semibold text-foreground", st === "done" && "[&>span:first-child]:text-muted-foreground")}>
                <span>
                  {x.title}
                  <span className="sr-only">{st === "done" ? " (hecho)" : st === "current" ? " (en curso)" : " (pendiente)"}</span>
                </span>
                {x.description && <small className="text-[13px]/[18px] font-normal text-text-dim">{x.description}</small>}
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

type AiConfirmationProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: string
  description?: React.ReactNode
  /** Estado controlado. */
  status?: "pending" | "approved" | "rejected"
  defaultStatus?: "pending" | "approved" | "rejected"
  onStatusChange?: (status: "pending" | "approved" | "rejected") => void
  onApprove?: () => void
  onReject?: () => void
  approveLabel?: string
  rejectLabel?: string
  approvedText?: string
  rejectedText?: string
  /** Estilo de acción destructiva. */
  destructive?: boolean
}

/** Solicitud de aprobación antes de ejecutar una acción. */
function AiConfirmation({
  title, description, status, defaultStatus = "pending", onStatusChange, onApprove, onReject,
  approveLabel = "Aprobar", rejectLabel = "Rechazar", approvedText = "Aprobado", rejectedText = "Rechazado",
  destructive = false, className, children, ...props
}: AiConfirmationProps) {
  const [st, setSt] = useControllableState(status, defaultStatus, onStatusChange)
  if (st !== "pending")
    return (
      <div role="status" className={cn("inline-flex items-center gap-2 text-[13px]/5 font-medium text-text-soft", AI_IN, st === "approved" ? "text-[#5fd1c4]" : "text-muted-foreground", className)}>
        {st === "approved" ? <CheckIcon className="size-3.5" /> : <XIcon className="size-3.5" />}
        {st === "approved" ? approvedText : rejectedText}
        <span className="text-text-dim">· {title}</span>
      </div>
    )
  return (
    <div data-slot="ai-confirmation" role="group" aria-label={title} className={cn("flex flex-col gap-3 rounded-[10px] border bg-card px-4 py-3.5", AI_IN, destructive ? "border-destructive/50" : "border-input", className)} {...props}>
      <div className="flex gap-3">
        <span className={cn("grid size-[30px] flex-none place-items-center rounded-lg", destructive ? "bg-destructive/12 text-[#ff8a80]" : "bg-ring/15 text-ring")}><ShieldIcon className="size-4" /></span>
        <div>
          <b className="block text-sm/5 font-semibold text-foreground">{title}</b>
          {description && <p className="mt-0.5 text-sm/[21px] text-muted-foreground">{description}</p>}
        </div>
      </div>
      {children}
      <div className="flex justify-end gap-2">
        <Button variant="outline" size="sm" onClick={() => { setSt("rejected"); onReject?.() }}>{rejectLabel}</Button>
        <Button variant={destructive ? "destructive" : "default"} size="sm" onClick={() => { setSt("approved"); onApprove?.() }}>{approveLabel}</Button>
      </div>
    </div>
  )
}

export { AiReasoning, AiCodeBlock, AiTool, AiCitation, AiSources, AiPlan, AiConfirmation }
export type { AiReasoningProps, AiCodeBlockProps, AiToolProps, ToolStatus, AiCitationProps, AiSource, AiSourcesProps, AiPlanProps, AiPlanStep, AiConfirmationProps }
