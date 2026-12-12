import { useState } from "react"
import { Particles, ToggleGroup, ToggleGroupItem, drawShape, textShape } from "@caeher/ui"

type Atom = [symbol: string, x: number, y: number]
type Bond = [from: number, to: number, order?: 1 | 2]

/** Estructura molecular: los carbonos son vértices y los demás átomos llevan su símbolo. */
function moleculeShape(atoms: Atom[], bonds: Bond[]) {
  return drawShape((ctx) => {
    ctx.translate(250, 250)
    ctx.scale(90, 90)
    ctx.lineWidth = 0.07
    ctx.lineCap = "round"
    for (const [from, to, order = 1] of bonds) {
      const [, x0, y0] = atoms[from]!
      const [, x1, y1] = atoms[to]!
      const length = Math.hypot(x1 - x0, y1 - y0)
      const [nx, ny] = [(y1 - y0) / length, (x0 - x1) / length]
      for (const offset of order === 2 ? [-0.09, 0.09] : [0]) {
        ctx.beginPath()
        ctx.moveTo(x0 + nx * offset, y0 + ny * offset)
        ctx.lineTo(x1 + nx * offset, y1 + ny * offset)
        ctx.stroke()
      }
    }
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    for (const [symbol, x, y] of atoms) {
      if (symbol === "C") continue
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(0.01, 0.01)
      // Hueco en el enlace para que se lea el símbolo
      ctx.globalCompositeOperation = "destination-out"
      ctx.beginPath()
      ctx.arc(0, 0, 32, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalCompositeOperation = "source-over"
      ctx.font = "700 50px sans-serif"
      ctx.fillText(symbol, 0, 3)
      ctx.restore()
    }
  }, 500)
}

const caffeine = moleculeShape(
  [
    ["N", -1.37, -0.5], ["C", -0.5, -1], ["C", 0.37, -0.5], ["C", 0.37, 0.5], ["N", -0.5, 1], ["C", -1.37, 0.5],
    ["N", 1.32, -0.81], ["C", 1.91, 0], ["N", 1.32, 0.81],
    ["O", -0.5, -2], ["O", -2.24, 1], ["C", -2.24, -1], ["C", -0.5, 2], ["C", 1.63, -1.76],
  ],
  [
    [0, 1], [1, 2], [2, 3, 2], [3, 4], [4, 5], [5, 0], [2, 6], [6, 7], [7, 8, 2], [8, 3],
    [1, 9, 2], [5, 10, 2], [0, 11], [4, 12], [6, 13],
  ]
)

const SHAPES = {
  cafeina: { label: "Cafeína", shape: caffeine },
  glucosa: { label: "C₆H₁₂O₆", shape: textShape("C₆H₁₂O₆") },
  agua: { label: "2H₂ + O₂ → 2H₂O", shape: textShape("2H₂ + O₂\n→ 2H₂O") },
}

type ShapeName = keyof typeof SHAPES

export default function ParticlesChemistry() {
  const [name, setName] = useState<ShapeName>("cafeina")
  return (
    <div className="grid w-full justify-items-center gap-3">
      <Particles shape={SHAPES[name].shape} count={6000} scatter={0.6} drift={0.6} className="h-80" aria-label={SHAPES[name].label} />
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        spacing={1}
        className="flex-wrap justify-center"
        aria-label="Compuesto"
        value={name}
        onValueChange={(value) => value && setName(value as ShapeName)}
      >
        {Object.entries(SHAPES).map(([key, { label }]) => (
          <ToggleGroupItem key={key} value={key}>{label}</ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}
