import * as React from "react"

import { cn } from "../../lib/utils"

type DecorationProps = Omit<React.ComponentProps<"div">, "children">

type BorderBeamProps = DecorationProps & {
  /** Largo del haz en px. */
  size?: number
  /** Segundos que tarda en dar la vuelta. */
  duration?: number
  /** Segundos de adelanto: separa dos haces del mismo contenedor. */
  delay?: number
  /** Colores CSS de la cabeza y la cola. Admite `var(--token)`. */
  colorFrom?: string
  colorTo?: string
  /** Grosor en px. */
  borderWidth?: number
  reverse?: boolean
}

/** Haz de luz que recorre el borde del contenedor (que debe ser `relative`). */
function BorderBeam({
  size = 80,
  duration = 6,
  delay = 0,
  colorFrom = "var(--primary)",
  colorTo = "#ffb199",
  borderWidth = 1.5,
  reverse = false,
  className,
  style,
  ...props
}: BorderBeamProps) {
  return (
    <div
      aria-hidden
      data-slot="border-beam"
      className={cn("pointer-events-none absolute inset-0 rounded-[inherit] border-transparent motion-reduce:hidden", className)}
      style={{
        borderStyle: "solid",
        borderWidth,
        // Solo deja ver la zona del borde
        maskImage: "linear-gradient(transparent, transparent), linear-gradient(#000, #000)",
        maskClip: "padding-box, border-box",
        maskComposite: "intersect",
        ...style,
      }}
      {...props}
    >
      <div
        className="absolute aspect-square"
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          backgroundImage: `linear-gradient(to ${reverse ? "right" : "left"}, ${colorFrom}, ${colorTo}, transparent)`,
          animation: `caeher-beam ${duration}s linear ${-delay}s infinite ${reverse ? "reverse" : "normal"}`,
        }}
      />
    </div>
  )
}

/** Pseudoaleatorio estable: el servidor y el cliente generan lo mismo. */
const noise = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453
  return x - Math.floor(x)
}

type MeteorsProps = DecorationProps & {
  count?: number
  /** Inclinación en grados; 0 cae en vertical y los positivos, hacia la izquierda. */
  angle?: number
  /** Segundos de cada caída: [mínimo, máximo]. */
  duration?: readonly [min: number, max: number]
  color?: string
}

/** Lluvia de meteoros detrás del contenido. El padre necesita `fx-surface`. */
function Meteors({ count = 20, angle = 35, duration: [min, max] = [3, 9], color = "var(--primary)", className, ...props }: MeteorsProps) {
  return (
    <div
      aria-hidden
      data-slot="meteors"
      className={cn("pointer-events-none absolute inset-0 -z-[1] overflow-hidden rounded-[inherit] motion-reduce:hidden", className)}
      {...props}
    >
      {Array.from({ length: count }, (_, i) => {
        const time = min + noise(i + 1) * (max - min)
        return (
          <span key={i} className="absolute -top-16 h-full" style={{ left: `${noise(i + 50) * 130}%`, rotate: `${angle}deg`, transformOrigin: "top" }}>
            <span
              className="block h-16 w-px rounded-full opacity-0"
              style={{
                backgroundImage: `linear-gradient(to top, ${color}, transparent)`,
                animation: `caeher-meteor ${time.toFixed(2)}s linear ${(-noise(i + 99) * time).toFixed(2)}s infinite`,
              }}
            />
          </span>
        )
      })}
    </div>
  )
}

type RetroGridProps = DecorationProps & {
  /** Inclinación del plano en grados. */
  angle?: number
  /** Lado de cada celda en px. */
  cellSize?: number
  /** Opacidad de las líneas, de 0 a 1. */
  opacity?: number
  color?: string
  /** Segundos por celda; 0 la deja fija. */
  speed?: number
}

/** Rejilla en perspectiva que avanza hacia el espectador. El padre necesita `fx-surface`. */
function RetroGrid({ angle = 65, cellSize = 56, opacity = 0.35, color = "var(--primary)", speed = 1.5, className, style, ...props }: RetroGridProps) {
  return (
    <div
      aria-hidden
      data-slot="retro-grid"
      className={cn("pointer-events-none absolute inset-0 -z-[1] overflow-hidden rounded-[inherit]", className)}
      style={{ perspective: 200, opacity, maskImage: "linear-gradient(to top, #000, transparent 90%)", ...style }}
      {...props}
    >
      <div className="absolute inset-0" style={{ transform: `rotateX(${angle}deg)` }}>
        <div
          className="absolute -inset-x-[200%] -top-full h-[300%] motion-reduce:animate-none!"
          style={
            {
              "--cell": `${cellSize}px`,
              backgroundImage: `linear-gradient(to right, ${color} 1px, transparent 0), linear-gradient(to bottom, ${color} 1px, transparent 0)`,
              backgroundSize: `${cellSize}px ${cellSize}px`,
              animation: speed > 0 ? `caeher-grid ${speed}s linear infinite` : undefined,
            } as React.CSSProperties
          }
        />
      </div>
    </div>
  )
}

type NeonCardProps = React.ComponentProps<"div"> & {
  /** Dos colores CSS del degradado. */
  colors?: readonly [string, string]
  /** Grosor del borde en px. */
  borderSize?: number
  /** Intensidad del resplandor, de 0 a 1. */
  glow?: number
}

/** Tarjeta con borde degradado en movimiento y resplandor. */
function NeonCard({ colors = ["var(--primary)", "#ffb199"], borderSize = 2, glow = 0.35, className, children, style, ...props }: NeonCardProps) {
  const gradient: React.CSSProperties = {
    inset: -borderSize,
    borderRadius: `calc(var(--radius-xl) + ${borderSize}px)`,
    backgroundImage: `linear-gradient(0deg, ${colors[0]}, ${colors[1]}, ${colors[0]})`,
    backgroundSize: "100% 200%",
    animation: "caeher-neon 4s linear infinite",
  }
  return (
    <div data-slot="neon-card" className="relative isolate" style={{ margin: borderSize, ...style }}>
      <div aria-hidden className="absolute -z-[1] blur-2xl motion-reduce:animate-none!" style={{ ...gradient, opacity: glow }} />
      <div aria-hidden className="absolute -z-[1] motion-reduce:animate-none!" style={gradient} />
      <div className={cn("h-full rounded-xl bg-card p-6 text-card-foreground", className)} {...props}>
        {children}
      </div>
    </div>
  )
}

type RippleProps = Omit<React.ComponentProps<"span">, "children" | "color"> & {
  /** Color CSS de la onda; por defecto, el del texto. */
  color?: string
  opacity?: number
  /** Duración en ms. */
  duration?: number
  disabled?: boolean
}

/** Onda al pulsar. Va como hijo del elemento interactivo, que debe ser `relative`. */
function Ripple({ color = "currentColor", opacity = 0.25, duration = 600, disabled = false, className, ...props }: RippleProps) {
  const host = React.useRef<HTMLSpanElement>(null)
  const nextId = React.useRef(0)
  const [waves, setWaves] = React.useState<{ id: number; x: number; y: number; size: number }[]>([])

  React.useEffect(() => {
    const parent = host.current?.parentElement
    if (!parent || disabled) return
    const add = (x: number, y: number, box: DOMRect) => {
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
      const size = 2 * Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y))
      setWaves((w) => [...w, { id: nextId.current++, x, y, size }])
    }
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return
      const box = parent.getBoundingClientRect()
      add(e.clientX - box.left, e.clientY - box.top, box)
    }
    // Un clic sin puntero (`detail` 0) viene del teclado: la onda sale del centro
    const click = (e: MouseEvent) => {
      if (e.detail !== 0) return
      const box = parent.getBoundingClientRect()
      add(box.width / 2, box.height / 2, box)
    }
    parent.addEventListener("pointerdown", down)
    parent.addEventListener("click", click)
    return () => {
      parent.removeEventListener("pointerdown", down)
      parent.removeEventListener("click", click)
    }
  }, [disabled])

  return (
    <span
      ref={host}
      aria-hidden
      data-slot="ripple"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]", className)}
      {...props}
    >
      {waves.map(({ id, x, y, size }) => (
        <span
          key={id}
          data-slot="ripple-wave"
          className="absolute rounded-full"
          style={{
            left: x - size / 2,
            top: y - size / 2,
            width: size,
            height: size,
            background: color,
            opacity,
            animation: `caeher-ripple ${duration}ms ease-out forwards`,
          }}
          onAnimationEnd={() => setWaves((w) => w.filter((wave) => wave.id !== id))}
        />
      ))}
    </span>
  )
}

export { BorderBeam, Meteors, NeonCard, RetroGrid, Ripple }
export type { BorderBeamProps, MeteorsProps, NeonCardProps, RetroGridProps, RippleProps }
