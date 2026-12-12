import { ProgressRing } from "@caeher/ui"

export default function ProgressRingBasic() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-10">
      <ProgressRing value={312} max={500} label="312 de 500 horas" />
      <ProgressRing value={100} size={120} thickness={9} label="Completado" />
    </div>
  )
}
