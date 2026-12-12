export type ConfettiOptions = {
  /** Número de papelitos. */
  count?: number
  /** Dirección en grados: 90 hacia arriba, 0 a la derecha. */
  angle?: number
  /** Apertura del abanico en grados. */
  spread?: number
  /** Velocidad inicial en px por fotograma (a 60 fps). */
  velocity?: number
  gravity?: number
  /** Punto de salida en fracciones de la ventana, o un elemento desde cuyo centro sale. */
  origin?: { x?: number; y?: number } | Element | null
  /** Colores CSS. Admite `var(--token)`. */
  colors?: string[]
  /** Duración en ms. */
  duration?: number
}

type Piece = {
  x: number
  y: number
  vx: number
  vy: number
  tilt: number
  spin: number
  width: number
  color: string
  round: boolean
  gravity: number
  age: number
  life: number
}

const DEFAULT_COLORS = ["var(--primary)", "#ffb199", "#e8b44c", "#1f7a4d", "#1f4c8a"]

let canvas: HTMLCanvasElement | null = null
let pieces: Piece[] = []
let waiting: { pieces: Piece[]; resolve: () => void }[] = []

function resolveColors(colors: string[]) {
  const probe = document.createElement("span")
  document.body.appendChild(probe)
  const result = colors.map((color) => {
    probe.style.color = ""
    probe.style.color = color
    return getComputedStyle(probe).color
  })
  probe.remove()
  return result
}

function run(ctx: CanvasRenderingContext2D, target: HTMLCanvasElement) {
  let last = performance.now()
  const frame = (now: number) => {
    const elapsed = Math.min(now - last, 50)
    const step = elapsed / (1000 / 60)
    last = now
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    const width = Math.round(window.innerWidth * ratio)
    const height = Math.round(window.innerHeight * ratio)
    if (target.width !== width || target.height !== height) {
      target.width = width
      target.height = height
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    const drag = 0.95 ** step
    pieces = pieces.filter((p) => {
      p.age += elapsed
      p.vx *= drag
      p.vy = p.vy * drag + p.gravity * step
      p.x += p.vx * step
      p.y += p.vy * step
      p.tilt += p.spin * step
      if (p.age >= p.life || p.y > window.innerHeight + 20) return false
      ctx.save()
      ctx.globalAlpha = Math.min(1, 2 * (1 - p.age / p.life))
      ctx.translate(p.x, p.y)
      ctx.rotate(p.tilt)
      ctx.scale(1, Math.cos(p.tilt * 1.7))
      ctx.fillStyle = p.color
      if (p.round) {
        ctx.beginPath()
        ctx.arc(0, 0, p.width / 2, 0, Math.PI * 2)
        ctx.fill()
      } else ctx.fillRect(-p.width / 2, -p.width / 3, p.width, p.width / 1.5)
      ctx.restore()
      return true
    })
    const alive = new Set(pieces)
    waiting = waiting.filter((shot) => {
      if (shot.pieces.some((p) => alive.has(p))) return true
      shot.resolve()
      return false
    })
    if (pieces.length) requestAnimationFrame(frame)
    else {
      target.remove()
      canvas = null
    }
  }
  requestAnimationFrame(frame)
}

/**
 * Lanza confeti sobre la página. La promesa se cumple cuando cae el último papelito.
 * No hace nada en el servidor ni con `prefers-reduced-motion`.
 */
export function confetti({
  count = 90,
  angle = 90,
  spread = 70,
  velocity = 26,
  gravity = 0.45,
  origin,
  colors = DEFAULT_COLORS,
  duration = 3200,
}: ConfettiOptions = {}): Promise<void> {
  if (typeof document === "undefined" || count <= 0 || !colors.length) return Promise.resolve()
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return Promise.resolve()

  let x = window.innerWidth / 2
  let y = window.innerHeight * 0.65
  if (origin instanceof Element) {
    const box = origin.getBoundingClientRect()
    x = box.left + box.width / 2
    y = box.top + box.height / 2
  } else if (origin) {
    x = window.innerWidth * (origin.x ?? 0.5)
    y = window.innerHeight * (origin.y ?? 0.65)
  }

  if (!canvas) {
    const next = document.createElement("canvas")
    const ctx = next.getContext("2d")
    if (!ctx) return Promise.resolve()
    next.setAttribute("aria-hidden", "true")
    next.dataset.slot = "confetti"
    next.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:200"
    document.body.appendChild(next)
    canvas = next
    run(ctx, next)
  }

  const palette = resolveColors(colors)
  const shot = Array.from({ length: count }, (_, i): Piece => {
    const direction = ((angle + (Math.random() - 0.5) * spread) * Math.PI) / 180
    const speed = velocity * (0.5 + Math.random() * 0.7)
    return {
      x,
      y,
      vx: Math.cos(direction) * speed,
      vy: -Math.sin(direction) * speed,
      tilt: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.3,
      width: 6 + Math.random() * 5,
      color: palette[i % palette.length]!,
      round: i % 4 === 0,
      gravity,
      age: 0,
      life: duration * (0.7 + Math.random() * 0.3),
    }
  })
  pieces.push(...shot)
  return new Promise((resolve) => waiting.push({ pieces: shot, resolve }))
}
