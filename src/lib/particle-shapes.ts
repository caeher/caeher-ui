/**
 * Formas para `Particles`. Una forma es una función que reparte `count` puntos;
 * las unidades son libres (el componente encuadra el resultado) y la `y` crece hacia abajo.
 */

/** Coordenadas intercaladas: `[x0, y0, x1, y1, …]`. */
type ParticlePoints = Float32Array | number[]

type ParticleShape = (count: number) => ParticlePoints | Promise<ParticlePoints>

type Point = readonly [x: number, y: number]

type Segment = readonly [x0: number, y0: number, x1: number, y1: number]

/** Azar con semilla fija: la misma forma da siempre los mismos puntos. */
function createRandom(seed = 1) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Reparte los puntos de forma uniforme según la longitud de cada segmento. */
function sampleSegments(segments: Segment[], count: number) {
  const ends = new Float64Array(segments.length)
  let total = 0
  segments.forEach(([x0, y0, x1, y1], i) => {
    total += Math.hypot(x1 - x0, y1 - y0)
    ends[i] = total
  })
  if (!total) return new Float32Array(0)
  const random = createRandom()
  const points = new Float32Array(count * 2)
  for (let i = 0; i < count; i++) {
    const at = random() * total
    let low = 0
    let high = ends.length - 1
    while (low < high) {
      const mid = (low + high) >> 1
      if (ends[mid]! < at) low = mid + 1
      else high = mid
    }
    const [x0, y0, x1, y1] = segments[low]!
    const t = random()
    points[i * 2] = x0 + (x1 - x0) * t
    points[i * 2 + 1] = y0 + (y1 - y0) * t
  }
  return points
}

/** Reparte los puntos entre los píxeles opacos de un dibujo. */
function sampleCanvas(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void, count: number) {
  const canvas = document.createElement("canvas")
  canvas.width = Math.max(1, Math.ceil(width))
  canvas.height = Math.max(1, Math.ceil(height))
  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  if (!ctx) return new Float32Array(0)
  ctx.fillStyle = ctx.strokeStyle = "#000"
  draw(ctx)
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const filled: number[] = []
  for (let i = 3; i < data.length; i += 4) if (data[i]! > 127) filled.push((i - 3) / 4)
  if (!filled.length) return new Float32Array(0)
  const random = createRandom()
  const points = new Float32Array(count * 2)
  for (let i = 0; i < count; i++) {
    const pixel = filled[Math.floor(random() * filled.length)]!
    points[i * 2] = (pixel % canvas.width) + random()
    points[i * 2 + 1] = Math.floor(pixel / canvas.width) + random()
  }
  return points
}

/** Puntos ya calculados; se repiten si hay más partículas que puntos. */
function pointsShape(points: readonly Point[]): ParticleShape {
  return (count) => {
    const result = new Float32Array(points.length ? count * 2 : 0)
    for (let i = 0; i < result.length / 2; i++) result.set(points[i % points.length]!, i * 2)
    return result
  }
}

type CurveShapeOptions = {
  /** Inicio del parámetro (0). */
  from?: number
  /** Final del parámetro (2π). */
  to?: number
  /** Tramos en que se divide la curva (2000). */
  steps?: number
}

/** Curva paramétrica `t → [x, y]`, con la `y` hacia arriba. Devuelve `null` para cortar el trazo. */
function curveShape(
  fn: (t: number) => Point | null,
  { from = 0, to = Math.PI * 2, steps = 2000 }: CurveShapeOptions = {}
): ParticleShape {
  return (count) => {
    const segments: Segment[] = []
    let previous: Point | null = null
    for (let i = 0; i <= steps; i++) {
      const value = fn(from + ((to - from) * i) / steps)
      const point: Point | null = value && Number.isFinite(value[0]) && Number.isFinite(value[1]) ? value : null
      if (previous && point) segments.push([previous[0], -previous[1], point[0], -point[1]])
      previous = point
    }
    return sampleSegments(segments, count)
  }
}

type ImplicitShapeOptions = {
  /** Intervalo de x ([-3, 3]). */
  x?: Point
  /** Intervalo de y ([-3, 3]). */
  y?: Point
  /** Celdas por lado de la malla (240). */
  resolution?: number
}

/** Curva implícita `f(x, y) = 0`, con la `y` hacia arriba (marching squares). */
function implicitShape(
  fn: (x: number, y: number) => number,
  { x: [x0, x1] = [-3, 3], y: [y0, y1] = [-3, 3], resolution = 240 }: ImplicitShapeOptions = {}
): ParticleShape {
  return (count) => {
    const side = resolution + 1
    const px = (i: number) => x0 + ((x1 - x0) * i) / resolution
    const py = (j: number) => y0 + ((y1 - y0) * j) / resolution
    const values = new Float64Array(side * side)
    for (let j = 0; j < side; j++) for (let i = 0; i < side; i++) values[j * side + i] = fn(px(i), py(j))

    const segments: Segment[] = []
    for (let j = 0; j < resolution; j++) {
      for (let i = 0; i < resolution; i++) {
        // Esquinas de la celda, en orden circular
        const corners = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]] as const
        const v = corners.map(([a, b]) => values[b * side + a]!)
        if (!v.every(Number.isFinite)) continue
        const crossings: Point[] = []
        for (let k = 0; k < 4; k++) {
          const n = (k + 1) % 4
          if (v[k]! >= 0 === v[n]! >= 0) continue
          const t = v[k]! / (v[k]! - v[n]!)
          const [a, b] = corners[k]!
          const [c, d] = corners[n]!
          crossings.push([px(a) + (px(c) - px(a)) * t, py(b) + (py(d) - py(b)) * t])
        }
        for (let k = 0; k + 1 < crossings.length; k += 2) {
          const a = crossings[k]!
          const b = crossings[k + 1]!
          segments.push([a[0], -a[1], b[0], -b[1]])
        }
      }
    }
    return sampleSegments(segments, count)
  }
}

/** Dibujo libre en un lienzo: las partículas ocupan los píxeles opacos. */
function drawShape(draw: (ctx: CanvasRenderingContext2D) => void, width = 400, height = width): ParticleShape {
  return (count) => sampleCanvas(width, height, draw, count)
}

type PathShapeOptions = {
  /** `viewBox` del SVG original ("0 0 24 24"). */
  viewBox?: string
  /** Grosor del trazo en unidades del `viewBox`. Sin él se rellena la figura. */
  stroke?: number
}

/** Uno o varios atributos `d` de SVG. */
function pathShape(d: string | readonly string[], { viewBox = "0 0 24 24", stroke }: PathShapeOptions = {}): ParticleShape {
  const [x = 0, y = 0, width = 24, height = 24] = viewBox.trim().split(/[\s,]+/).map(Number)
  const scale = 480 / Math.max(width, height)
  return drawShape(
    (ctx) => {
      ctx.scale(scale, scale)
      ctx.translate(-x, -y)
      ctx.lineCap = ctx.lineJoin = "round"
      if (stroke) ctx.lineWidth = stroke
      for (const path of typeof d === "string" ? [d] : d) {
        if (stroke) ctx.stroke(new Path2D(path))
        else ctx.fill(new Path2D(path))
      }
    },
    width * scale,
    height * scale
  )
}

type TextShapeOptions = {
  /** Familia CSS ("Geist Variable", sans-serif). */
  fontFamily?: string
  /** Peso de la fuente (700). */
  fontWeight?: number | string
}

/** Texto, fórmulas o emoji; admite saltos de línea con `\n`. */
function textShape(
  text: string,
  { fontFamily = '"Geist Variable", sans-serif', fontWeight = 700 }: TextShapeOptions = {}
): ParticleShape {
  return async (count) => {
    const size = 160
    const font = `${fontWeight} ${size}px ${fontFamily}`
    // Si la fuente no carga se usa la de respaldo
    await document.fonts?.load(font, text).catch(() => {})
    const lines = text.split("\n")
    const measure = document.createElement("canvas").getContext("2d")
    if (!measure) return new Float32Array(0)
    measure.font = font
    const width = Math.max(...lines.map((line) => measure.measureText(line).width)) + size / 2
    return sampleCanvas(
      width,
      size * 1.2 * lines.length + size / 2,
      (ctx) => {
        ctx.font = font
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        lines.forEach((line, i) => ctx.fillText(line, width / 2, size * (0.85 + i * 1.2)))
      },
      count
    )
  }
}

/** Silueta de una imagen con transparencia (PNG, SVG, WebP). Otro dominio debe permitir CORS. */
function imageShape(src: string): ParticleShape {
  return async (count) => {
    const image = new Image()
    image.crossOrigin = "anonymous"
    image.src = src
    await image.decode()
    const w = image.naturalWidth || 480
    const h = image.naturalHeight || 480
    const scale = 480 / Math.max(w, h)
    return sampleCanvas(w * scale, h * scale, (ctx) => ctx.drawImage(image, 0, 0, w * scale, h * scale), count)
  }
}

export { createRandom, curveShape, drawShape, imageShape, implicitShape, pathShape, pointsShape, textShape }
export type { CurveShapeOptions, ImplicitShapeOptions, ParticlePoints, ParticleShape, PathShapeOptions, TextShapeOptions }
