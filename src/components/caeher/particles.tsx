import * as React from "react"

import { createRandom, type ParticlePoints, type ParticleShape } from "../../lib/particle-shapes"
import { cn } from "../../lib/utils"

type ParticlesProps = Omit<React.ComponentProps<"div">, "children" | "color" | "ref"> & {
  /** Figura que forman. Créala fuera del componente o con `useMemo`; al cambiarla, las partículas se transforman. */
  shape: ParticleShape
  /** Número de partículas. */
  count?: number
  /** Lado de cada partícula en px. */
  size?: number
  /** Color CSS de las partículas. */
  color?: string
  /** Color CSS de las que rodean al cursor. */
  accentColor?: string
  /** Radio en px del hueco que abren alrededor del cursor; 0 lo desactiva. */
  radius?: number
  /** Dispersión en px respecto a la figura: da grosor a las curvas. */
  scatter?: number
  /** Amplitud en px del movimiento en reposo. */
  drift?: number
  /** Margen interior en px entre la figura y el contenedor. */
  padding?: number
}

/** Coordenadas x, y intercaladas, en px del contenedor. */
type Simulation = {
  position: Float32Array
  velocity: Float32Array
  home: Float32Array
  width: number
  height: number
}

const STIFFNESS = 60
const DAMPING = 11

/** Partículas que forman cualquier figura y rodean al cursor (Canvas 2D, sin dependencias). */
function Particles({
  shape,
  count = 4000,
  size = 1.5,
  color = "currentColor",
  accentColor = "var(--primary)",
  radius = 60,
  scatter = 1.5,
  drift = 1,
  padding = 24,
  className,
  ...props
}: ParticlesProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const simulation = React.useRef<Simulation | null>(null)
  const [visible, setVisible] = React.useState(false)
  const [points, setPoints] = React.useState<ParticlePoints | null>(null)

  React.useEffect(() => {
    const el = host.current
    if (!el || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver((entries) => setVisible(!!entries[entries.length - 1]?.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // La figura no se calcula hasta que hace falta
  React.useEffect(() => {
    if (!visible) return
    let current = true
    Promise.resolve()
      .then(() => shape(count))
      .then((result) => {
        if (current) setPoints(result)
      })
      .catch((error: unknown) => console.error("Particles: no se pudo generar la figura", error))
    return () => {
      current = false
    }
  }, [visible, shape, count])

  React.useEffect(() => {
    const el = host.current
    const canvas = canvasRef.current
    if (!el || !canvas || !visible || !points) return
    // Lienzo en CPU: se escriben los píxeles a mano, mucho más rápido que miles de fillRect
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return

    const total = Math.floor(points.length / 2)
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let pointer: { x: number; y: number } | null = null
    let colors = { base: 0, accent: 0 }
    let ratio = 1
    let image: ImageData
    let pixels: Uint32Array
    let frame = 0
    let last = 0

    const layout = (): Simulation => {
      const width = el.clientWidth
      const height = el.clientHeight
      ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(width * ratio))
      canvas.height = Math.max(1, Math.round(height * ratio))
      image = ctx.createImageData(canvas.width, canvas.height)
      pixels = new Uint32Array(image.data.buffer)

      // Encuadra la figura conservando su proporción
      let [minX, minY, maxX, maxY] = [Infinity, Infinity, -Infinity, -Infinity]
      for (let i = 0; i < total; i++) {
        minX = Math.min(minX, points[i * 2]!)
        maxX = Math.max(maxX, points[i * 2]!)
        minY = Math.min(minY, points[i * 2 + 1]!)
        maxY = Math.max(maxY, points[i * 2 + 1]!)
      }
      const scale = Math.max(
        0,
        Math.min((width - padding * 2) / (maxX - minX || 1e-6), (height - padding * 2) / (maxY - minY || 1e-6))
      )
      const random = createRandom(7)
      const home = new Float32Array(total * 2)
      for (let i = 0; i < total; i++) {
        const angle = random() * Math.PI * 2
        const distance = scatter * Math.sqrt(-2 * Math.log(1 - random()))
        home[i * 2] = width / 2 + (points[i * 2]! - (minX + maxX) / 2) * scale + Math.cos(angle) * distance
        home[i * 2 + 1] = height / 2 + (points[i * 2 + 1]! - (minY + maxY) / 2) * scale + Math.sin(angle) * distance
      }

      // Conserva las que ya existían; las nuevas parten dispersas por el contenedor
      const before = simulation.current
      const position = new Float32Array(total * 2)
      const velocity = new Float32Array(total * 2)
      const kept = before ? Math.min(before.position.length, position.length) : 0
      if (before) {
        position.set(before.position.subarray(0, kept))
        velocity.set(before.velocity.subarray(0, kept))
      }
      for (let i = kept; i < position.length; i += 2) {
        position[i] = random() * width
        position[i + 1] = random() * height
      }
      return { position, velocity, home, width, height }
    }

    let sim = (simulation.current = layout())

    const draw = () => {
      const { position } = sim
      const { width, height } = image
      const limit = (radius * 1.35) ** 2
      const side = Math.max(1, Math.round(size * ratio))
      pixels.fill(0)
      for (let i = 0; i < position.length; i += 2) {
        const x = position[i]!
        const y = position[i + 1]!
        const near = pointer && (x - pointer.x) ** 2 + (y - pointer.y) ** 2 < limit
        const value = near ? colors.accent : colors.base
        const left = Math.round(x * ratio - side / 2)
        const top = Math.round(y * ratio - side / 2)
        for (let row = Math.max(0, top); row < Math.min(height, top + side); row++) {
          for (let column = Math.max(0, left); column < Math.min(width, left + side); column++) {
            pixels[row * width + column] = value
          }
        }
      }
      ctx.putImageData(image, 0, 0)
    }

    const step = (now: number) => {
      const { position, velocity, home } = sim
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60
      last = now
      const friction = Math.exp(-DAMPING * dt)
      for (let i = 0; i < position.length; i += 2) {
        let x = home[i]! + Math.sin(now / 900 + i) * drift
        let y = home[i + 1]! + Math.cos(now / 1100 + i * 1.7) * drift
        if (pointer) {
          const dx = x - pointer.x
          const dy = y - pointer.y
          const distance = Math.hypot(dx, dy) || 1e-3
          if (distance < radius) {
            // Lleva el destino al anillo que rodea al cursor
            const push = (radius + distance * 0.25) / distance
            x = pointer.x + dx * push
            y = pointer.y + dy * push
          }
        }
        velocity[i] = (velocity[i]! + (x - position[i]!) * STIFFNESS * dt) * friction
        velocity[i + 1] = (velocity[i + 1]! + (y - position[i + 1]!) * STIFFNESS * dt) * friction
        position[i] = position[i]! + velocity[i]! * dt
        position[i + 1] = position[i + 1]! + velocity[i + 1]! * dt
      }
      draw()
      frame = requestAnimationFrame(step)
    }

    const play = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (motion.matches) {
        // Sin movimiento: la figura ya formada y sin reacción al cursor
        pointer = null
        sim.position.set(sim.home)
        draw()
      } else frame = requestAnimationFrame(step)
    }
    const paint = () => {
      const resolve = (value: string) => {
        canvas.style.color = value
        const computed = getComputedStyle(canvas).color
        canvas.style.color = ""
        ctx.clearRect(0, 0, 1, 1)
        ctx.fillStyle = computed
        ctx.fillRect(0, 0, 1, 1)
        return new Uint32Array(ctx.getImageData(0, 0, 1, 1).data.buffer)[0]!
      }
      colors = { base: resolve(color), accent: resolve(accentColor) }
      draw()
    }
    const resize = () => {
      if (sim.width === el.clientWidth && sim.height === el.clientHeight) return
      sim = simulation.current = layout()
      play()
    }
    // En window, para que funcione también como fondo, debajo de otros elementos
    const move = (event: PointerEvent) => {
      if (motion.matches || radius <= 0) return
      const rect = canvas.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      const inside = x > -radius && y > -radius && x < rect.width + radius && y < rect.height + radius
      pointer = inside ? { x, y } : null
    }
    const leave = () => {
      pointer = null
    }
    const up = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") leave()
    }

    paint()
    play()

    const root = document.documentElement
    const sizes = new ResizeObserver(resize)
    sizes.observe(el)
    const theme = new MutationObserver(paint)
    theme.observe(root, { attributes: true, attributeFilter: ["class", "data-theme", "style"] })
    motion.addEventListener("change", play)
    window.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", leave)
    root.addEventListener("pointerleave", leave)
    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      theme.disconnect()
      motion.removeEventListener("change", play)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", leave)
      root.removeEventListener("pointerleave", leave)
    }
  }, [visible, points, size, color, accentColor, radius, scatter, drift, padding])

  const labelled = !!(props["aria-label"] || props["aria-labelledby"])
  return (
    <div
      ref={host}
      data-slot="particles"
      role={labelled ? "img" : undefined}
      aria-hidden={labelled ? undefined : true}
      className={cn("relative h-64 w-full", className)}
      {...props}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 size-full" />
    </div>
  )
}

export { Particles }
export type { ParticlesProps }
