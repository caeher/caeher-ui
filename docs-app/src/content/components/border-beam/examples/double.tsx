import { BorderBeam, Badge } from "@caeher/ui"

export default function BorderBeamDouble() {
  return (
    <div className="relative grid w-full max-w-sm justify-items-center gap-3 rounded-xl border border-border-card bg-card p-10 text-center">
      <Badge variant="success">Inscripción abierta</Badge>
      <p className="text-lg font-semibold">Ciclo I · 2027</p>
      <BorderBeam size={140} borderWidth={2} reverse />
      <BorderBeam size={140} borderWidth={2} reverse delay={3} colorFrom="var(--info)" colorTo="#9cc3ff" />
    </div>
  )
}
