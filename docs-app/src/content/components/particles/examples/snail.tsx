import { Particles, curveShape } from "@caeher/ui"

const { PI, cos, sin, exp, floor } = Math

const TURNS = 3
const CHAMBERS = 32
const END = TURNS * 2 * PI
const radius = (angle: number) => exp(0.18 * angle)
const polar = (r: number, angle: number) => [r * cos(angle), r * sin(angle)] as const

// Nautilo: t de 0 a 1 recorre la espiral; después, cada unidad es el tabique de una cámara
const nautilus = curveShape(
  (t) => {
    if (t < 1) return polar(radius(t * END), t * END)
    const chamber = floor(t) - 1
    const s = t % 1
    // Corta el trazo entre un tabique y el siguiente
    if (chamber >= CHAMBERS || s < 0.01) return null
    const angle = END - 0.9 - chamber * 0.36
    const inner = radius(angle - 2 * PI)
    return polar(inner + (radius(angle) - inner) * s, angle - 0.35 * sin(PI * s))
  },
  { to: 1 + CHAMBERS, steps: 20000 }
)

export default function ParticlesSnail() {
  return <Particles shape={nautilus} count={7000} scatter={1} className="h-96" aria-label="Concha de nautilo" />
}
