import { StatCard, StatGrid } from "@caeher/ui"

export default function StatCardTrend() {
  return (
    <StatGrid className="w-full">
      <StatCard label="Solicitudes" value="128" trend={{ value: "+12 %", direction: "up" }} sub="vs. ciclo anterior" />
      <StatCard label="Aprobadas" value="94" trend={{ value: "+4 %", direction: "up" }} sub="73 % del total" />
      <StatCard label="Rechazadas" value="11" trend={{ value: "+3", direction: "up", positive: false }} sub="Subir es malo" />
      <StatCard label="Días de revisión" value="3,2" trend={{ value: "0 %", direction: "flat" }} sub="Promedio" />
    </StatGrid>
  )
}
