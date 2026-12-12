import { Particles, drawShape } from "@caeher/ui"

const octopus = drawShape((ctx) => {
  ctx.lineCap = "round"
  ctx.lineWidth = 26
  // Tentáculos: cuatro por lado, en espejo
  for (const side of [-1, 1]) {
    for (const [x, reach, drop] of [[14, 22, 150], [38, 70, 135], [60, 120, 100], [76, 160, 50]] as const) {
      ctx.beginPath()
      ctx.moveTo(200 + side * x, 200)
      ctx.bezierCurveTo(200 + side * x, 250 + drop / 2, 200 + side * reach, 250 + drop, 200 + side * (reach + 18), 215 + drop)
      ctx.stroke()
    }
  }
  ctx.beginPath()
  ctx.ellipse(200, 130, 88, 108, 0, 0, Math.PI * 2)
  ctx.fill()
  // Ojos: se recortan de la cabeza
  ctx.globalCompositeOperation = "destination-out"
  for (const x of [162, 238]) {
    ctx.beginPath()
    ctx.arc(x, 165, 21, 0, Math.PI * 2)
    ctx.fill()
  }
})

export default function ParticlesOctopus() {
  return (
    <div className="dark w-full rounded-xl bg-background text-foreground">
      <Particles shape={octopus} count={7000} radius={40} className="h-96" aria-label="Pulpo formado por partículas" />
    </div>
  )
}
