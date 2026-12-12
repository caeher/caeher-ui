import * as React from "react"
import {
  AlertTriangleIcon, ArrowDownIcon, ChevronLeftIcon, ChevronRightIcon, FileIcon, ImageIcon, RefreshCwIcon,
  ShareIcon, ThumbsDownIcon, ThumbsUpIcon, XIcon,
} from "lucide-react"

import { useControllableState } from "../../hooks/use-controllable-state"
import { cn } from "../../lib/utils"
import { Presence } from "../caeher/motion"
import { Logo } from "../caeher/logo"
import { Button } from "../ui/button"
import { Spinner } from "../ui/spinner"
import { AI_IN, AiStreamingContext, CARET, CheckIcon, CopyIcon, IconButton, SHIMMER, useCopied } from "./shared"

type AiLoaderProps = React.ComponentProps<"span"> & {
  variant?: "shimmer" | "caret" | "dots" | "ring" | "skeleton"
  label?: string
}

/** Indicador de carga para respuestas. */
function AiLoader({ variant = "shimmer", label = "Pensando…", className, ...props }: AiLoaderProps) {
  if (variant === "shimmer")
    return <span role="status" className={cn(SHIMMER, className)} {...props}>{label}</span>
  if (variant === "caret")
    return <span role="status" aria-label={label} className={cn(CARET, className)} {...props} />
  if (variant === "dots")
    return (
      <span role="status" aria-label={label} className={cn("inline-flex h-5 items-center gap-1", className)} {...props}>
        {[0, 150, 300].map((d) => (
          <i key={d} className="size-1.5 animate-[caeher-ai-dot_1.2s_infinite] rounded-full bg-text-soft" style={{ animationDelay: `${d}ms` }} />
        ))}
      </span>
    )
  if (variant === "ring")
    return (
      <span role="status" className={cn("inline-flex items-center gap-2 text-sm text-muted-foreground", className)} {...props}>
        <Spinner className="size-4" />
        <span>{label}</span>
      </span>
    )
  return (
    <span role="status" aria-label={label} className={cn("flex w-full max-w-[420px] flex-col gap-2", className)} {...props}>
      {["92%", "78%", "54%"].map((w) => (
        <i key={w} className="h-2.5 animate-[caeher-shimmer_1.4s_linear_infinite] rounded-[5px] bg-[linear-gradient(90deg,var(--muted),var(--accent),var(--muted))] bg-[length:200%_100%]" style={{ width: w }} />
      ))}
    </span>
  )
}

type AiMessageProps = Omit<React.ComponentProps<"div">, "role"> & {
  role?: "user" | "assistant" | "system" | "error"
  /** Nombre sobre la respuesta del asistente. */
  name?: string
  avatar?: React.ReactNode
  /** Muestra el estado «pensando» en lugar del contenido. `string` cambia la etiqueta. */
  thinking?: boolean | string
  /** Añade el cursor parpadeante al final. */
  streaming?: boolean
  /** Adjuntos del mensaje del usuario. */
  attachments?: React.ReactNode
  /** Contenido bajo el texto (fuentes, acciones…). */
  footer?: React.ReactNode
  onRetry?: () => void
}

/** Mensaje de la conversación: usuario, asistente, sistema o error. */
function AiMessage({ role = "assistant", name, avatar, thinking, streaming, attachments, footer, onRetry, className, children, ...props }: AiMessageProps) {
  if (role === "system")
    return <div data-slot="ai-message" className={cn("text-center font-mono text-xs/[18px] tracking-[0.04em] text-text-dim", AI_IN, className)} {...props}>{children}</div>

  if (role === "user")
    return (
      <div data-slot="ai-message" data-role="user" className={cn("flex flex-col items-end gap-2", AI_IN, className)} {...props}>
        {attachments && <div className="flex flex-wrap gap-2">{attachments}</div>}
        <div className="max-w-[min(78%,520px)] rounded-[14px_14px_4px_14px] border border-border bg-secondary px-3.5 py-2.5 text-[15px]/6 [overflow-wrap:anywhere] whitespace-pre-wrap text-secondary-foreground">
          {children}
        </div>
      </div>
    )

  const error = role === "error"
  return (
    <div data-slot="ai-message" data-role={role} aria-busy={!!(thinking || streaming) || undefined} className={cn("flex items-start gap-3", AI_IN, className)} {...props}>
      <span
        aria-hidden
        className={cn(
          "grid size-[30px] flex-none place-items-center rounded-lg border border-border-card bg-card",
          error && "border-destructive bg-destructive/10 text-[#ff6b6b]"
        )}
      >
        {error ? <AlertTriangleIcon className="size-4" /> : (avatar ?? <Logo size={22} />)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2.5 pt-1">
        {name && <div className="font-mono text-xs/4 font-medium tracking-[0.06em] text-text-dim uppercase">{name}</div>}
        {thinking ? (
          <AiLoader variant="shimmer" label={typeof thinking === "string" ? thinking : "Pensando…"} />
        ) : (
          <div className={cn("text-[15px]/[25px] [overflow-wrap:anywhere] text-secondary-foreground [&_code]:rounded-sm [&_code]:bg-tag [&_code]:px-1.5 [&_code]:py-px [&_code]:font-mono [&_code]:text-[13px] [&_code]:text-tag-foreground [&_p]:mb-2.5 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_strong]:text-foreground", error && "text-[#ff8a80]")}>
            <AiStreamingContext value={!!streaming}>{children}</AiStreamingContext>
            {/* AiResponse dibuja su propio cursor al final del último bloque */}
            {streaming && <span className={cn(CARET, "[[data-slot=ai-response]+&]:hidden")} aria-hidden />}
          </div>
        )}
        {error && onRetry && (
          <div>
            <Button variant="outline" size="sm" onClick={onRetry}><RefreshCwIcon /> Reintentar</Button>
          </div>
        )}
        {footer}
      </div>
    </div>
  )
}

type AiConversationProps = Omit<React.ComponentProps<"div">, "children"> & {
  children?: React.ReactNode
  /** Zona fija inferior (normalmente `AiPromptInput`). */
  input?: React.ReactNode
  /** `false` desactiva el seguimiento automático al final. */
  autoScroll?: boolean
  label?: string
}

/** Lista de mensajes con scroll automático y botón «Ir al final». */
function AiConversation({ children, input, autoScroll = true, label = "Conversación", className, ...props }: AiConversationProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const stick = React.useRef(true)
  const [away, setAway] = React.useState(false)

  const toEnd = React.useCallback((smooth: boolean) => {
    ref.current?.scrollTo?.({ top: ref.current.scrollHeight, behavior: smooth ? "smooth" : "auto" })
  }, [])

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      const a = el.scrollHeight - el.scrollTop - el.clientHeight > 48
      stick.current = !a
      setAway(a)
    }
    el.addEventListener("scroll", onScroll)
    const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(() => { if (stick.current && autoScroll) toEnd(false) }) : null
    mo?.observe(el, { childList: true, subtree: true, characterData: true })
    toEnd(false)
    return () => { el.removeEventListener("scroll", onScroll); mo?.disconnect() }
  }, [autoScroll, toEnd])

  return (
    <div data-slot="ai-conversation" className={cn("relative flex h-full min-h-0 flex-col bg-background", className)} {...props}>
      <div ref={ref} role="log" aria-live="polite" aria-label={label} className="min-h-0 flex-1 overflow-auto [scrollbar-color:var(--input)_transparent] [scrollbar-width:thin]">
        <div className="mx-auto flex max-w-[680px] flex-col gap-6 px-5 py-6">{children}</div>
      </div>
      <Presence show={away} variant="slide-up" duration={150} className="absolute bottom-[calc(var(--ai-dock,120px)+8px)] left-1/2 z-[2] -translate-x-1/2">
        <Button variant="secondary" size="sm" className="shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)]" onClick={() => toEnd(true)}>
          <ArrowDownIcon /> Ir al final
        </Button>
      </Presence>
      {input && <div className="mx-auto w-full max-w-[680px] flex-none px-5 pb-5">{input}</div>}
    </div>
  )
}

type AiSuggestionItem = string | { label: string; prompt?: string; icon?: React.ReactNode }
type AiSuggestionsProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
  items: AiSuggestionItem[]
  onSelect?: (prompt: string) => void
  /** Una sola fila con scroll horizontal. */
  scroll?: boolean
}

/** Sugerencias de prompt como chips. */
function AiSuggestions({ items, onSelect, scroll = false, className, ...props }: AiSuggestionsProps) {
  return (
    <div data-slot="ai-suggestions" role="list" className={cn("flex gap-2", scroll ? "overflow-x-auto" : "flex-wrap", className)} {...props}>
      {items.map((s, i) => {
        const item = typeof s === "string" ? { label: s } : s
        return (
          <button
            key={i}
            type="button"
            role="listitem"
            onClick={() => onSelect?.(("prompt" in item && item.prompt) || item.label)}
            style={{ animationDelay: `${i * 50}ms` }}
            className="inline-flex h-8 flex-none animate-[caeher-ai-in_200ms_var(--ease-out-caeher)_both] cursor-pointer items-center gap-1.5 rounded-full border border-input bg-transparent px-3.5 text-[13px] whitespace-nowrap text-muted-foreground transition-colors duration-150 hover:bg-secondary hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none [&_svg]:size-3.5"
          >
            {"icon" in item && item.icon}
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

type AiActionsProps = Omit<React.ComponentProps<"div">, "onCopy"> & {
  /** Texto que copia el botón «Copiar». */
  text?: string
  rating?: "up" | "down" | null
  defaultRating?: "up" | "down" | null
  onRate?: (rating: "up" | "down" | null) => void
  onCopy?: () => void
  onRegenerate?: () => void
  onShare?: () => void
}

/** Copiar, valorar, regenerar y compartir una respuesta. */
function AiActions({ text, rating, defaultRating = null, onRate, onCopy, onRegenerate, onShare, className, children, ...props }: AiActionsProps) {
  const [copied, copy] = useCopied()
  const [value, setValue] = useControllableState<"up" | "down" | null>(rating, defaultRating, onRate)
  return (
    <div data-slot="ai-actions" role="toolbar" aria-label="Acciones de la respuesta" className={cn("flex items-center gap-0.5", className)} {...props}>
      {text !== undefined && (
        <IconButton label={copied ? "Copiado" : "Copiar"} onClick={() => { copy(text); onCopy?.() }}>
          {copied ? <CheckIcon /> : <CopyIcon />}
        </IconButton>
      )}
      <IconButton label="Buena respuesta" aria-pressed={value === "up"} onClick={() => setValue(value === "up" ? null : "up")}><ThumbsUpIcon /></IconButton>
      <IconButton label="Mala respuesta" aria-pressed={value === "down"} onClick={() => setValue(value === "down" ? null : "down")}><ThumbsDownIcon /></IconButton>
      {onRegenerate && <IconButton label="Regenerar" onClick={onRegenerate}><RefreshCwIcon /></IconButton>}
      {onShare && <IconButton label="Compartir" onClick={onShare}><ShareIcon /></IconButton>}
      {children}
    </div>
  )
}

type AiBranchProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  total: number
  index?: number
  defaultIndex?: number
  onChange?: (index: number) => void
}

/** Navegador entre versiones de una respuesta. */
function AiBranch({ total, index, defaultIndex = 0, onChange, className, ...props }: AiBranchProps) {
  const [i, setI] = useControllableState(index, defaultIndex, onChange)
  return (
    <div data-slot="ai-branch" role="group" aria-label="Versiones de la respuesta" className={cn("inline-flex items-center gap-0.5 font-mono text-xs text-text-soft", className)} {...props}>
      <IconButton label="Versión anterior" disabled={i === 0} onClick={() => setI(Math.max(0, i - 1))}><ChevronLeftIcon /></IconButton>
      <span aria-live="polite">{i + 1} / {total}</span>
      <IconButton label="Versión siguiente" disabled={i >= total - 1} onClick={() => setI(Math.min(total - 1, i + 1))}><ChevronRightIcon /></IconButton>
    </div>
  )
}

type AiAttachmentProps = React.ComponentProps<"span"> & {
  name?: string
  /** `image` muestra una miniatura; otro valor, una ficha de archivo. */
  type?: "image" | "file"
  src?: string
  size?: string
  /** 0–100; muestra la barra de subida mientras sea menor que 100. */
  progress?: number
  error?: string
  onRemove?: () => void
}

/** Adjunto: miniatura de imagen o ficha de archivo con progreso y error. */
function AiAttachment({ name, type = "file", src, size, progress, error, onRemove, className, ...props }: AiAttachmentProps) {
  if (type === "image")
    return (
      <span
        data-slot="ai-attachment"
        title={name}
        className={cn("relative grid size-16 place-items-center overflow-hidden rounded-[10px] border border-border-card bg-card bg-cover bg-center text-text-dim", error && "border-destructive", className)}
        style={src ? { backgroundImage: `url(${src})` } : undefined}
        {...props}
      >
        {!src && <ImageIcon className="size-[18px]" />}
        {onRemove && (
          <button type="button" aria-label={`Quitar ${name ?? "imagen"}`} onClick={onRemove} className="absolute top-1 right-1 grid size-[18px] cursor-pointer place-items-center rounded-full border-0 bg-black/70 text-white">
            <XIcon className="size-[11px]" />
          </button>
        )}
      </span>
    )
  const uploading = progress !== undefined && progress < 100 && !error
  return (
    <span data-slot="ai-attachment" className={cn("relative inline-flex max-w-[260px] min-w-[180px] items-center gap-2.5 rounded-[10px] border border-border-card bg-card p-2 pr-8", error && "border-destructive", className)} {...props}>
      <span className="grid size-[34px] flex-none place-items-center rounded-lg bg-tag text-tag-foreground">{error ? <AlertTriangleIcon className="size-4" /> : <FileIcon className="size-4" />}</span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <b className="truncate text-[13px]/[18px] font-medium text-foreground">{name}</b>
        <small className={cn("text-xs text-text-dim", error && "text-[#ff8a80]")}>{error ?? (uploading ? `Subiendo… ${progress} %` : size)}</small>
        {uploading && (
          <span role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} className="mt-1 block h-[3px] overflow-hidden rounded-full bg-secondary">
            <i className="block h-full bg-foreground transition-[width] duration-300" style={{ width: `${progress}%` }} />
          </span>
        )}
      </span>
      {onRemove && (
        <button type="button" aria-label={`Quitar ${name}`} onClick={onRemove} className="absolute top-1/2 right-2 grid size-5 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-text-soft hover:bg-accent hover:text-foreground">
          <XIcon className="size-3" />
        </button>
      )}
    </span>
  )
}

export { AiLoader, AiMessage, AiConversation, AiSuggestions, AiActions, AiBranch, AiAttachment }
export type { AiLoaderProps, AiMessageProps, AiConversationProps, AiSuggestionsProps, AiSuggestionItem, AiActionsProps, AiBranchProps, AiAttachmentProps }
