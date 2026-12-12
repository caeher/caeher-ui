import { useState } from "react"
import { Particles, ToggleGroup, ToggleGroupItem, curveShape, implicitShape } from "@caeher/ui"

const { PI, cos, sin, exp } = Math

const CURVES = {
  eliptica: {
    label: "Elíptica",
    formula: "y² = x³ − 2x + 1",
    shape: implicitShape((x, y) => y ** 2 - (x ** 3 - 2 * x + 1)),
  },
  pascal: {
    label: "Caracol de Pascal",
    formula: "r = 1 + 2 cos θ",
    shape: curveShape((t) => [(1 + 2 * cos(t)) * cos(t), (1 + 2 * cos(t)) * sin(t)]),
  },
  espiral: {
    label: "Espiral logarítmica",
    formula: "r = e^(0.15 θ)",
    shape: curveShape((t) => [exp(0.15 * t) * cos(t), exp(0.15 * t) * sin(t)], { to: 8 * PI }),
  },
  rosa: {
    label: "Rosa polar",
    formula: "r = cos 4θ",
    shape: curveShape((t) => [cos(4 * t) * cos(t), cos(4 * t) * sin(t)]),
  },
  corazon: {
    label: "Corazón",
    formula: "(x² + y² − 1)³ = x² y³",
    shape: implicitShape((x, y) => (x ** 2 + y ** 2 - 1) ** 3 - x ** 2 * y ** 3, { x: [-1.5, 1.5], y: [-1.5, 1.5] }),
  },
}

type CurveName = keyof typeof CURVES

export default function ParticlesMath() {
  const [name, setName] = useState<CurveName>("eliptica")
  const { shape, label, formula } = CURVES[name]
  return (
    <div className="grid w-full justify-items-center gap-3">
      <Particles shape={shape} scatter={3} className="h-80" aria-label={`${label}: ${formula}`} />
      <code className="font-mono text-sm">{formula}</code>
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        spacing={1}
        className="flex-wrap justify-center"
        aria-label="Curva"
        value={name}
        onValueChange={(value) => value && setName(value as CurveName)}
      >
        {Object.entries(CURVES).map(([key, curve]) => (
          <ToggleGroupItem key={key} value={key}>{curve.label}</ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}
