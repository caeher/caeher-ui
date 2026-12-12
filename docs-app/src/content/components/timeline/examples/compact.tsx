import { Timeline, TimelineItem } from "@caeher/ui"

export default function TimelineCompact() {
  return (
    <Timeline className="w-full max-w-sm">
      <TimelineItem title="Jornada de alfabetización digital" time="8 h" tone="success" />
      <TimelineItem title="Mantenimiento del laboratorio comunal" time="12 h" tone="success" />
      <TimelineItem title="Capacitación a docentes" time="6 h" tone="info" />
      <TimelineItem title="Informe final" time="Pendiente" />
    </Timeline>
  )
}
