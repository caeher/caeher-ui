import * as React from "react"

import { cn } from "../../lib/utils"

/** `over`: encima del contenido. `under`: entre el fondo y el contenido (el padre necesita `fx-surface`). */
type EffectLayer = "over" | "under"

const LAYER: Record<EffectLayer, string> = { over: "z-[1]", under: "-z-[1]" }

type NoiseOverlayProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Intensidad del grano, de 0 a 1. */
  opacity?: number
  /** Lado del mosaico en px: menor = grano más fino. */
  size?: number
  /** Grano en movimiento, como película. Se detiene con `prefers-reduced-motion`. */
  animated?: boolean
  layer?: EffectLayer
  /** Cubre toda la ventana en lugar del contenedor. */
  fixed?: boolean
  /** Modo de mezcla con lo que hay debajo. */
  blend?: React.CSSProperties["mixBlendMode"]
}

/** Capa decorativa de ruido; no captura el puntero ni la leen los lectores de pantalla. */
function NoiseOverlay({
  opacity,
  size,
  animated = false,
  layer = "over",
  fixed = false,
  blend,
  className,
  style,
  ...props
}: NoiseOverlayProps) {
  return (
    <div
      aria-hidden
      data-slot="noise-overlay"
      className={cn(
        "fx-noise-layer pointer-events-none inset-0 rounded-[inherit]",
        fixed ? "fixed" : "absolute",
        fixed && layer === "over" ? "z-[100]" : LAYER[layer],
        animated && "fx-noise-animated",
        className
      )}
      style={
        {
          ...(opacity !== undefined && { "--noise-opacity": opacity }),
          ...(size !== undefined && { "--noise-size": `${size}px` }),
          mixBlendMode: blend,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

type WavePalette = "caeher" | "aurora" | "ocean" | "sunset"

/** Colores CSS de la onda: borde, medio y núcleo. */
type WaveColors = readonly [edge: string, middle: string, core: string]

const PALETTES: Record<WavePalette, WaveColors> = {
  caeher: ["#8a6a3e", "var(--ring)", "#f5e6cf"],
  aurora: ["#1d2bff", "#a79bff", "#b4f05a"],
  ocean: ["#1238c8", "#22b8e6", "#f2f59a"],
  sunset: ["#5b21d6", "#ff3d81", "#ffd0a1"],
}

type WaveEdges = "both" | "top" | "bottom"

const VERTEX = `attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`

const FRAGMENT = `precision highp float;
varying vec2 uv;
uniform float time,bands,intensity;
uniform vec2 sides;
uniform vec3 edge,middle,core;
void main(){
  vec2 q=uv-.5;
  float bend=.010*sin(q.x*7.+time*1.3)+.004*sin(q.x*13.-time*.9);
  float d=length(vec2(q.x*.62,q.y))+bend;
  float s=.5+.5*cos(6.28318*(d*bands*2.-time));
  float reach=smoothstep(.12,.46,abs(q.y))*(1.-.55*smoothstep(.25,.55,abs(q.x)));
  reach*=q.y>0.?sides.x:sides.y;
  float glow=s*mix(.72,1.,reach);
  vec3 c=mix(edge,middle,smoothstep(.3,.72,glow));
  c=mix(c,core,smoothstep(.62,.98,glow));
  float a=smoothstep(.08,.78,s)*reach*intensity;
  gl_FragColor=vec4(c*a,a);
}`

/** Resuelve cualquier color CSS (incluidas variables del tema) a RGB 0–1. */
function resolveColors(host: HTMLElement, colors: WaveColors): number[][] {
  const probe = document.createElement("span")
  probe.style.transition = "none"
  host.appendChild(probe)
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 1
  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  const result = colors.map((color) => {
    if (!ctx) return [0, 0, 0]
    probe.style.color = ""
    probe.style.color = color
    ctx.fillStyle = getComputedStyle(probe).color
    ctx.fillRect(0, 0, 1, 1)
    return Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3), (v) => v / 255)
  })
  probe.remove()
  return result
}

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  // Un solo triángulo que cubre todo el lienzo
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, "p")
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
  return program
}

/** Degradado estático para cuando no hay WebGL (y en el HTML del servidor). */
function fallbackBackground([edge, middle, core]: WaveColors, edges: WaveEdges) {
  const arc = (y: string) =>
    `radial-gradient(90% 45% at 50% ${y}, ${core}, ${middle} 35%, ${edge} 60%, transparent)`
  return [edges !== "bottom" && arc("0%"), edges !== "top" && arc("100%")].filter(Boolean).join(", ")
}

type WaveBackgroundProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Paleta incluida o tres colores CSS: borde, medio y núcleo. Admite `var(--token)`. */
  colors?: WavePalette | WaveColors
  /** Ondas por segundo aproximadas; 0 deja un fotograma fijo. */
  speed?: number
  /** Número de ondas entre el centro y el borde. */
  bands?: number
  /** Opacidad máxima, de 0 a 1. */
  intensity?: number
  /** Bordes desde los que se ven las ondas. */
  edges?: WaveEdges
  layer?: EffectLayer
}

/** Ondas de color animadas (WebGL, sin dependencias) para el fondo de cualquier contenedor. */
function WaveBackground({
  colors = "caeher",
  speed = 0.15,
  bands = 3,
  intensity = 0.9,
  edges = "both",
  layer = "under",
  className,
  style,
  ...props
}: WaveBackgroundProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const [ready, setReady] = React.useState(false)
  const [visible, setVisible] = React.useState(false)
  const [edge, middle, core] = typeof colors === "string" ? PALETTES[colors] : colors
  const time = React.useRef(0)

  React.useEffect(() => {
    const el = host.current
    if (!el || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver((entries) => setVisible(!!entries[entries.length - 1]?.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Solo hay contexto WebGL mientras se ve: los navegadores limitan cuántos pueden coexistir.
  React.useEffect(() => {
    const el = host.current
    if (!el || !visible) return
    const canvas = document.createElement("canvas")
    const gl = canvas.getContext("webgl", { antialias: false, depth: false, powerPreference: "low-power" })
    const release = () => gl?.getExtension("WEBGL_lose_context")?.loseContext()
    const program = gl && createProgram(gl)
    if (!gl || !program) return release
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%"
    el.appendChild(canvas)

    const uniform = (name: string) => gl.getUniformLocation(program, name)
    const timeUniform = uniform("time")
    gl.uniform1f(uniform("bands"), bands)
    gl.uniform1f(uniform("intensity"), intensity)
    gl.uniform2f(uniform("sides"), edges === "bottom" ? 0 : 1, edges === "top" ? 0 : 1)

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let last = 0

    const draw = () => {
      gl.uniform1f(timeUniform, time.current)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const tick = (now: number) => {
      // Tope por si la pestaña estuvo en segundo plano
      if (last) time.current += (Math.min(now - last, 100) / 1000) * speed
      last = now
      draw()
      frame = requestAnimationFrame(tick)
    }
    const play = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (speed !== 0 && !motion.matches) frame = requestAnimationFrame(tick)
      else draw()
    }
    const paint = () => {
      const rgb = resolveColors(el, [edge, middle, core])
      ;["edge", "middle", "core"].forEach((name, i) => gl.uniform3fv(uniform(name), rgb[i]!))
      draw()
    }
    const resize = () => {
      // Las ondas son difusas: un píxel CSS por píxel de lienzo basta
      canvas.width = Math.max(1, el.clientWidth)
      canvas.height = Math.max(1, el.clientHeight)
      gl.viewport(0, 0, canvas.width, canvas.height)
      draw()
    }
    const lost = () => {
      cancelAnimationFrame(frame)
      canvas.remove()
      setReady(false)
    }

    const sizes = new ResizeObserver(resize)
    sizes.observe(el)
    // El tema cambia los tokens desde <html>
    const theme = new MutationObserver(paint)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] })
    motion.addEventListener("change", play)
    canvas.addEventListener("webglcontextlost", lost)

    resize()
    paint()
    play()
    setReady(true)

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      theme.disconnect()
      motion.removeEventListener("change", play)
      canvas.removeEventListener("webglcontextlost", lost)
      canvas.remove()
      release()
      setReady(false)
    }
  }, [visible, edge, middle, core, speed, bands, intensity, edges])

  return (
    <div
      ref={host}
      aria-hidden
      data-slot="wave-background"
      data-renderer={ready ? "webgl" : "css"}
      className={cn("pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]", LAYER[layer], className)}
      style={style}
      {...props}
    >
      {!ready && (
        <div
          className="absolute inset-0"
          style={{ opacity: intensity * 0.6, backgroundImage: fallbackBackground([edge, middle, core], edges) }}
        />
      )}
    </div>
  )
}

export { NoiseOverlay, WaveBackground }
export type { EffectLayer, NoiseOverlayProps, WaveBackgroundProps, WaveColors, WaveEdges, WavePalette }
