import * as React from "react"
import {
  CheckIcon,
  CircleDashedIcon,
  ClockIcon,
  EyeIcon,
  LockIcon,
  PlayIcon,
  XIcon,
} from "lucide-react"
import { Badge } from "../ui/badge"

type Tone = "default" | "success" | "warning" | "info" | "brand"

type StatusDef = { label: string; tone: Tone; icon?: React.ComponentType<{ className?: string }> }

/**
 * Catálogo de estados comunes en trámites y flujos de aprobación.
 * Se puede extender pasando `statuses` a <StatusBadge/> o usando `label`/`tone` directamente.
 */
const STATUS_CATALOG = {
  borrador: { label: "Borrador", tone: "default", icon: CircleDashedIcon },
  pendiente: { label: "Pendiente", tone: "warning", icon: ClockIcon },
  en_revision: { label: "En revisión", tone: "info", icon: EyeIcon },
  aprobado: { label: "Aprobado", tone: "success", icon: CheckIcon },
  activo: { label: "Activo", tone: "success", icon: PlayIcon },
  observado: { label: "Con observaciones", tone: "warning" },
  rechazado: { label: "Rechazado", tone: "brand", icon: XIcon },
  cerrado: { label: "Cerrado", tone: "default", icon: LockIcon },
  finalizado: { label: "Finalizado", tone: "success", icon: CheckIcon },
} satisfies Record<string, StatusDef>

type StatusKey = keyof typeof STATUS_CATALOG

function StatusBadge({
  status,
  label,
  tone,
  size,
  statuses = STATUS_CATALOG,
  showIcon = true,
  ...props
}: Omit<React.ComponentProps<typeof Badge>, "variant"> & {
  status?: StatusKey | (string & {})
  label?: React.ReactNode
  tone?: Tone
  statuses?: Record<string, StatusDef>
  showIcon?: boolean
}) {
  const def: StatusDef | undefined = status ? statuses[status] : undefined
  const Icon = showIcon ? def?.icon : undefined
  return (
    <Badge variant={tone ?? def?.tone ?? "default"} size={size} data-status={status} {...props}>
      {Icon && <Icon />}
      {label ?? def?.label ?? status}
    </Badge>
  )
}

export { StatusBadge, STATUS_CATALOG, type StatusKey }
