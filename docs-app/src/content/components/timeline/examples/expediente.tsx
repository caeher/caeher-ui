import { CheckIcon, EyeIcon, FileUpIcon, MessageSquareWarningIcon, SendIcon } from "lucide-react"
import { StatusBadge, Timeline, TimelineItem } from "@caeher/ui"

export default function TimelineExpediente() {
  return (
    <Timeline className="w-full max-w-md">
      <TimelineItem title="Proyecto aprobado" time="28/11/2026" tone="success" icon={<CheckIcon />}>
        La Unidad de Proyección Social aprobó el proyecto. <StatusBadge status="aprobado" size="sm" />
      </TimelineItem>
      <TimelineItem title="Observaciones resueltas" time="21/11/2026" tone="info" icon={<FileUpIcon />}>
        Se adjuntó la carta de compromiso firmada.
      </TimelineItem>
      <TimelineItem title="Con observaciones" time="18/11/2026" tone="warning" icon={<MessageSquareWarningIcon />}>
        Falta la carta de compromiso de la organización.
      </TimelineItem>
      <TimelineItem title="En revisión" time="14/11/2026" tone="brand" icon={<EyeIcon />}>
        Asignado a Ing. Martínez.
      </TimelineItem>
      <TimelineItem title="Solicitud enviada" time="12/11/2026" icon={<SendIcon />} />
    </Timeline>
  )
}
