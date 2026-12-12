import * as React from "react"

import { cn } from "../../lib/utils"

type LineState = { state: "pending" | "active" | "done"; onDone: () => void }

const LineContext = React.createContext<LineState>({ state: "done", onDone: () => {} })

type TerminalProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  /** Reproduce las líneas en orden al entrar en pantalla. */
  animated?: boolean
}

/** Ventana de terminal. Sus hijos directos (`TerminalCommand`, `TerminalOutput`) aparecen en orden. */
function Terminal({ title = "Terminal", animated = true, className, children, ...props }: TerminalProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const lines = React.Children.toArray(children)
  const [active, setActive] = React.useState(animated ? -1 : Infinity)

  React.useEffect(() => {
    if (!animated || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return setActive(Infinity)
    const start = () => setActive((a) => (a === -1 ? 0 : a))
    if (!host.current || typeof IntersectionObserver === "undefined") return start()
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) start()
    }, { threshold: 0.3 })
    io.observe(host.current)
    return () => io.disconnect()
  }, [animated])

  return (
    <div
      ref={host}
      data-slot="terminal"
      className={cn("w-full overflow-hidden rounded-xl border border-sidebar-border bg-[#1d1a17] text-[#f3f1ed] shadow-sm", className)}
      {...props}
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#e5695e]" />
          <span className="size-2.5 rounded-full bg-[#e8b44c]" />
          <span className="size-2.5 rounded-full bg-[#5fb27a]" />
        </span>
        <span className="font-mono text-xs text-white/70">{title}</span>
      </div>
      <div className="grid gap-1 overflow-x-auto p-4 font-mono text-[13px]/6">
        {lines.map((line, i) => (
          <LineContext.Provider
            key={i}
            value={{
              state: i < active ? "done" : i === active ? "active" : "pending",
              onDone: () => setActive((a) => (a === i ? i + 1 : a)),
            }}
          >
            {line}
          </LineContext.Provider>
        ))}
      </div>
    </div>
  )
}

/** Avisa al terminal cuando pasa `delay` desde que la línea se activa. */
function useLineDone({ state, onDone }: LineState, delay: number) {
  const done = React.useRef(onDone)
  done.current = onDone
  React.useEffect(() => {
    if (state !== "active") return
    const t = setTimeout(() => done.current(), delay)
    return () => clearTimeout(t)
  }, [state, delay])
}

type TerminalCommandProps = Omit<React.ComponentProps<"div">, "children" | "prompt"> & {
  children: string
  prompt?: string
  /** Milisegundos por carácter. */
  speed?: number
}

/** Orden que se escribe carácter a carácter. */
function TerminalCommand({ children, prompt = "$", speed = 45, className, ...props }: TerminalCommandProps) {
  const line = React.useContext(LineContext)
  const [typed, setTyped] = React.useState(0)
  const active = line.state === "active"
  useLineDone(line, (children.length + 1) * speed + 250)

  React.useEffect(() => {
    if (!active) return
    setTyped(0)
    const t = setInterval(() => setTyped((n) => n + 1), speed)
    return () => clearInterval(t)
  }, [active, children, speed])

  // El texto completo siempre está en la página; solo cambia la parte visible
  const shown = line.state === "done" ? children.length : active ? typed : 0
  return (
    <div data-slot="terminal-command" data-state={line.state} className={cn("whitespace-pre", line.state === "pending" && "opacity-0", className)} {...props}>
      <span aria-hidden className="mr-2 text-[#ff9c8f] select-none">{prompt}</span>
      {children.slice(0, shown)}
      {active && <span aria-hidden className="inline-block h-[1.1em] w-[7px] -mr-[7px] translate-y-[3px] bg-current" />}
      <span className="opacity-0">{children.slice(shown)}</span>
    </div>
  )
}

type TerminalOutputProps = React.ComponentProps<"div"> & {
  tone?: "default" | "muted" | "success" | "warning" | "error"
  /** Pausa en ms antes de la línea siguiente. */
  delay?: number
}

const TONE: Record<NonNullable<TerminalOutputProps["tone"]>, string> = {
  default: "",
  muted: "text-white/65",
  success: "text-[#8fd6a8]",
  warning: "text-[#f0c66e]",
  error: "text-[#ff9c8f]",
}

/** Línea de salida; aparece de golpe. */
function TerminalOutput({ tone = "default", delay = 350, className, ...props }: TerminalOutputProps) {
  const line = React.useContext(LineContext)
  useLineDone(line, delay)
  return (
    <div
      data-slot="terminal-output"
      data-state={line.state}
      className={cn("whitespace-pre transition-opacity duration-200", TONE[tone], line.state === "pending" && "opacity-0", className)}
      {...props}
    />
  )
}

export { Terminal, TerminalCommand, TerminalOutput }
export type { TerminalCommandProps, TerminalOutputProps, TerminalProps }
