import { RetroGrid } from "@caeher/ui"

export default function RetroGridBasic() {
  return (
    <div className="fx-surface grid h-96 w-full place-content-center justify-items-center gap-2 overflow-hidden rounded-xl border border-border-card bg-card p-8 text-center">
      <RetroGrid />
      <p className="text-4xl font-semibold tracking-tight">Hackatón Caeher 2027</p>
      <p className="text-sm text-muted-foreground">48 horas para resolver problemas reales.</p>
    </div>
  )
}
