import { StatusBadge } from "@caeher/ui"

export default function StatusBadgeCustom() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <StatusBadge label="Horas validadas" tone="success" />
      <StatusBadge status="pendiente" label="Falta carta de aceptación" />
      <StatusBadge status="aprobado" size="sm" />
      <StatusBadge status="rechazado" showIcon={false} />
    </div>
  )
}
