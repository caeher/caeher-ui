import * as React from "react"

import { usePresence } from "../../hooks/use-presence"
import { cn } from "../../lib/utils"

type PresenceVariant = "fade" | "scale" | "slide-up" | "slide-left" | "slide-right"

const PRESENCE: Record<PresenceVariant, { in: string; out: string }> = {
  fade: { in: "caeher-fade-in", out: "caeher-fade-out" },
  scale: { in: "caeher-scale-in", out: "caeher-scale-out" },
  "slide-up": { in: "caeher-slide-up-in", out: "caeher-slide-up-out" },
  "slide-left": { in: "caeher-slide-l-in", out: "caeher-slide-l-out" },
  "slide-right": { in: "caeher-slide-r-in", out: "caeher-slide-r-out" },
}

type PresenceProps = React.ComponentProps<"div"> & {
  /** Muestra u oculta; el elemento sigue montado hasta terminar la salida. */
  show: boolean
  variant?: PresenceVariant
  /** Duración en ms. */
  duration?: number
  as?: React.ElementType
}

/** Monta y desmonta con animación de entrada y salida. */
function Presence({ show, variant = "fade", duration = 200, as: Comp = "div", className, style, ...props }: PresenceProps) {
  const mounted = usePresence(show, duration)
  if (!mounted) return null
  const a = PRESENCE[variant]
  return (
    <Comp
      data-slot="presence"
      data-state={show ? "open" : "closed"}
      className={cn(
        show
          ? "animate-[var(--caeher-in)_var(--caeher-d)_var(--ease-out-caeher)_both]"
          : "animate-[var(--caeher-out)_var(--caeher-d)_cubic-bezier(0.4,0,1,1)_both]",
        className
      )}
      style={{ "--caeher-in": a.in, "--caeher-out": a.out, "--caeher-d": `${duration}ms`, ...style } as React.CSSProperties}
      {...props}
    />
  )
}

type RevealVariant = "up" | "fade" | "scale" | "left" | "right"

const REVEAL: Record<RevealVariant, string> = {
  up: "caeher-rise",
  fade: "caeher-fade-in",
  scale: "caeher-scale-in",
  left: "caeher-slide-l-in",
  right: "caeher-slide-r-in",
}

type RevealProps = React.ComponentProps<"div"> & {
  variant?: RevealVariant
  /** Retraso en ms. */
  delay?: number
  /** Espera a que entre en pantalla; por defecto anima al montar. */
  onView?: boolean
}

/** Entrada con fundido y desplazamiento de 16px. */
function Reveal({ variant = "up", delay = 0, onView = false, className, style, ...props }: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [on, setOn] = React.useState(!onView)

  React.useEffect(() => {
    if (!onView || on) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") {
      setOn(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setOn(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [onView, on])

  return (
    <div
      ref={ref}
      data-slot="reveal"
      className={cn(on ? "animate-[var(--caeher-reveal)_300ms_var(--ease-out-caeher)_both]" : "opacity-0", className)}
      style={{ "--caeher-reveal": REVEAL[variant], animationDelay: `${delay}ms`, ...style } as React.CSSProperties}
      {...props}
    />
  )
}

type StaggerProps = React.ComponentProps<"div"> & {
  variant?: RevealVariant
  /** Retraso entre hijos en ms. */
  step?: number
  delay?: number
  as?: React.ElementType
}

/** Escalona la entrada de sus hijos con `Reveal`. */
function Stagger({ variant, step = 70, delay = 0, as: Comp = "div", children, ...props }: StaggerProps) {
  let i = 0
  return (
    <Comp data-slot="stagger" {...props}>
      {React.Children.map(children, (child) => {
        if (child === null || child === undefined || child === false) return null
        return (
          <Reveal variant={variant} delay={delay + step * i++}>
            {child}
          </Reveal>
        )
      })}
    </Comp>
  )
}

type MarqueeProps = React.ComponentProps<"div"> & {
  items: React.ReactNode[]
  /** Segundos por vuelta. */
  speed?: number
  /** Separación en px. */
  gap?: number
}

/** Cinta de texto en bucle; se detiene al pasar el cursor y con `prefers-reduced-motion`. */
function Marquee({ items, speed = 30, gap = 40, className, ...props }: MarqueeProps) {
  const row = (suffix: string, hidden: boolean) =>
    items.map((x, i) => (
      <span key={suffix + i} aria-hidden={hidden || undefined} className="font-mono text-sm whitespace-nowrap text-text-soft">
        {x}
      </span>
    ))
  return (
    <div
      data-slot="marquee"
      className={cn("group/marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]", className)}
      {...props}
    >
      <div
        className="flex w-max animate-[caeher-marquee_var(--speed)_linear_infinite] group-hover/marquee:[animation-play-state:paused]"
        style={{ gap, "--speed": `${speed}s` } as React.CSSProperties}
      >
        {row("a", false)}
        {row("b", true)}
      </div>
    </div>
  )
}

export { Presence, Reveal, Stagger, Marquee }
export type { PresenceProps, PresenceVariant, RevealProps, RevealVariant, StaggerProps, MarqueeProps }
