import * as React from "react"
import { ArrowUpIcon, CheckIcon, ChevronDownIcon, PaperclipIcon, SparklesIcon, SquareIcon, TriangleAlertIcon } from "lucide-react"

import { useControllableState } from "../../hooks/use-controllable-state"
import { cn } from "../../lib/utils"
import { Button } from "../ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { IconButton } from "./shared"

type AiPromptInputProps = Omit<React.ComponentProps<"form">, "onSubmit" | "onChange"> & {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  /** Se llama con el texto al pulsar Enter o «Enviar». */
  onSubmit?: (value: string) => void
  /** `streaming` y `submitted` muestran «Detener»; `disabled` bloquea el campo. */
  status?: "idle" | "submitted" | "streaming" | "disabled"
  onStop?: () => void
  /** Si se define, muestra el botón de adjuntar. */
  onAttach?: () => void
  placeholder?: string
  busyPlaceholder?: string
  /** Chips de adjuntos sobre el campo. */
  attachments?: React.ReactNode
  /** Controles junto al botón de adjuntar. */
  tools?: React.ReactNode
  /** Selector de modelo (p. ej. `AiModelSelector`). */
  model?: React.ReactNode
  maxHeight?: number
  label?: string
}

/** Campo de entrada con autoajuste, adjuntos, modelo y envío/detener. */
function AiPromptInput({
  value, defaultValue = "", onChange, onSubmit, status = "idle", onStop, onAttach, placeholder = "Pregunta lo que quieras…",
  busyPlaceholder = "Generando respuesta…", attachments, tools, model, maxHeight = 200, label = "Mensaje", className, ...props
}: AiPromptInputProps) {
  const [text, setText] = useControllableState(value, defaultValue, onChange)
  const ta = React.useRef<HTMLTextAreaElement>(null)
  const [focus, setFocus] = React.useState(false)
  const busy = status === "streaming" || status === "submitted"
  const off = status === "disabled"

  React.useEffect(() => {
    const el = ta.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`
  }, [text, maxHeight])

  const submit = () => {
    if (busy || off || !text.trim()) return
    onSubmit?.(text)
    if (value === undefined) setText("")
  }

  return (
    <form
      data-slot="ai-prompt-input"
      onSubmit={(e) => { e.preventDefault(); submit() }}
      className={cn(
        "flex flex-col gap-1.5 rounded-[14px] border border-input bg-card py-2.5 pr-2.5 pl-3.5 pb-2 transition-[border-color,box-shadow] duration-150",
        focus && "border-ring shadow-[0_0_0_3px_rgba(203,168,121,0.18)]",
        off && "opacity-60",
        className
      )}
      {...props}
    >
      {attachments && <div className="flex flex-wrap gap-2">{attachments}</div>}
      <textarea
        ref={ta}
        rows={1}
        value={text}
        disabled={off}
        aria-label={label}
        placeholder={busy ? busyPlaceholder : placeholder}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault()
            submit()
          }
        }}
        className="w-full resize-none border-0 bg-transparent py-1 text-[15px]/6 text-foreground outline-0 placeholder:text-text-dim"
      />
      <div className="flex items-center gap-1">
        {onAttach && <IconButton label="Adjuntar archivo" disabled={off} onClick={onAttach}><PaperclipIcon /></IconButton>}
        {tools}
        <span className="flex-1" />
        {model}
        {busy ? (
          <Button type="button" variant="outline" size="icon-sm" aria-label="Detener" onClick={onStop}><SquareIcon className="size-3.5" /></Button>
        ) : (
          <Button type="submit" size="icon-sm" aria-label="Enviar" disabled={off || !text.trim()} className="disabled:opacity-35"><ArrowUpIcon strokeWidth={2} /></Button>
        )}
      </div>
      <span className="sr-only" aria-live="polite">{busy ? "Generando respuesta" : ""}</span>
    </form>
  )
}

type AiModel = { id: string; name: string; description?: string; badge?: string }
type AiModelSelectorProps = {
  models: AiModel[]
  value?: string
  defaultValue?: string
  onChange?: (id: string) => void
  side?: "top" | "bottom"
  align?: "start" | "center" | "end"
  className?: string
}

/** Selector de modelo en un popover. */
function AiModelSelector({ models, value, defaultValue, onChange, side = "top", align = "end", className }: AiModelSelectorProps) {
  const [id, setId] = useControllableState(value, defaultValue ?? models[0]?.id ?? "", onChange)
  const [open, setOpen] = React.useState(false)
  const current = models.find((m) => m.id === id)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-haspopup="listbox"
          className={cn("inline-flex h-[30px] cursor-pointer items-center gap-1.5 rounded-full border-0 bg-transparent px-2.5 text-[13px] font-medium text-text-soft hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none", className)}
        >
          <SparklesIcon className="size-3.5" />
          <span>{current?.name ?? "Modelo"}</span>
          <ChevronDownIcon className="size-3" />
        </button>
      </PopoverTrigger>
      <PopoverContent side={side} align={align} className="w-[280px] p-1">
        <div role="listbox" aria-label="Modelo">
          {models.map((m) => (
            <button
              key={m.id}
              type="button"
              role="option"
              aria-selected={m.id === id}
              onClick={() => { setId(m.id); setOpen(false) }}
              className="flex w-full cursor-pointer items-start gap-2.5 rounded-md border-0 bg-transparent px-2.5 py-2 text-left text-foreground hover:bg-accent focus-visible:bg-accent focus-visible:outline-none"
            >
              <span className="min-w-0 flex-1">
                <b className="flex items-center gap-1.5 text-sm/5 font-medium">
                  {m.name}
                  {m.badge && <span className="rounded-full bg-tag px-1.5 py-px font-mono text-[10px]/[14px] font-medium tracking-[0.06em] text-tag-foreground uppercase">{m.badge}</span>}
                </b>
                {m.description && <small className="block text-xs/[17px] text-muted-foreground">{m.description}</small>}
              </span>
              {m.id === id && <CheckIcon className="size-3.5" />}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}

const fmtK = (n: number) => (n >= 1000 ? `${(Math.round(n / 100) / 10).toString().replace(".", ",")} k` : String(n))

type AiContextProps = {
  /** Tokens usados. */
  used: number
  /** Ventana máxima de contexto. */
  max: number
  breakdown?: { label: string; value: number }[]
  /** Muestra la tarjeta en línea en lugar del botón con popover. */
  inline?: boolean
  className?: string
}

/** Uso de la ventana de contexto: anillo de progreso y desglose. */
function AiContext({ used, max, breakdown = [], inline = false, className }: AiContextProps) {
  const pct = Math.min(100, Math.round((used / (max || 1)) * 100))
  const warn = pct >= 80
  const r = 9
  const C = 2 * Math.PI * r
  const ring = (
    <svg width={22} height={22} viewBox="0 0 22 22" aria-hidden>
      <circle cx={11} cy={11} r={r} fill="none" stroke="var(--secondary)" strokeWidth={3} />
      <circle
        cx={11} cy={11} r={r} fill="none" strokeWidth={3} strokeLinecap="round"
        stroke={warn ? "var(--ring)" : "var(--foreground)"}
        strokeDasharray={`${(C * pct) / 100} ${C}`}
        transform="rotate(-90 11 11)"
        style={{ transition: "stroke-dasharray 300ms var(--ease-out-caeher)" }}
      />
    </svg>
  )
  const row = "flex items-center justify-between gap-2.5 text-[13px]/[18px] text-secondary-foreground"
  const detail = (
    <div className="flex flex-col gap-2">
      <div className={row}><b className="text-lg font-semibold text-foreground">{pct} %</b><span>{fmtK(used)} / {fmtK(max)} tokens</span></div>
      <div role="progressbar" aria-label="Contexto usado" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full transition-[width] duration-300" style={{ width: `${pct}%`, background: warn ? "var(--ring)" : "var(--foreground)" }} />
      </div>
      {breakdown.map((b, i) => (
        <div key={i} className={cn(row, "text-text-dim")}><span>{b.label}</span><span>{fmtK(b.value)}</span></div>
      ))}
      {warn && <p className="mt-1 flex items-start gap-1.5 text-xs/[17px] text-ring"><TriangleAlertIcon className="size-[13px]" />Queda poco contexto. Resume o empieza un hilo nuevo.</p>}
    </div>
  )

  if (inline)
    return (
      <div data-slot="ai-context" className={cn("flex w-[260px] flex-col gap-2.5 rounded-[10px] border border-border-card bg-card p-3.5", className)}>
        <div className={row}>{ring}<span>Contexto</span></div>
        {detail}
      </div>
    )

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={`Contexto usado: ${pct} %`}
          className={cn("inline-flex h-[30px] cursor-pointer items-center gap-1.5 rounded-full border-0 bg-transparent px-2 font-mono text-xs font-medium text-text-soft hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none", className)}
        >
          {ring}
          <span>{pct} %</span>
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" align="end" className="w-[260px]">{detail}</PopoverContent>
    </Popover>
  )
}

export { AiPromptInput, AiModelSelector, AiContext }
export type { AiPromptInputProps, AiModel, AiModelSelectorProps, AiContextProps }
