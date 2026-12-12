import { ClipboardListIcon, ClockIcon, CircleCheckIcon, Building2Icon } from "lucide-react"
import { StatCard, StatGrid } from "@caeher/ui"

export default function StatCardGrid() {
  return (
    <StatGrid className="w-full">
      <StatCard label="Solicitudes" value="128" sub="+12 esta semana" icon={<ClipboardListIcon />} />
      <StatCard label="En revisión" value="23" sub="Tiempo medio: 3 días" icon={<ClockIcon />} />
      <StatCard label="Aprobadas" value="94" sub="73 % del total" icon={<CircleCheckIcon />} />
      <StatCard label="Organizaciones" value="41" sub="6 nuevas" icon={<Building2Icon />} />
    </StatGrid>
  )
}
