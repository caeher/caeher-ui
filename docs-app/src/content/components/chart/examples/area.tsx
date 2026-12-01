import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@caeher/ui"

const data = [
  { dia: "Lun", visitas: 120, descargas: 40 },
  { dia: "Mar", visitas: 180, descargas: 62 },
  { dia: "Mié", visitas: 150, descargas: 58 },
  { dia: "Jue", visitas: 220, descargas: 90 },
  { dia: "Vie", visitas: 260, descargas: 110 },
  { dia: "Sáb", visitas: 140, descargas: 45 },
  { dia: "Dom", visitas: 100, descargas: 30 },
]

const config = {
  visitas: { label: "Visitas", color: "var(--chart-1)" },
  descargas: { label: "Descargas", color: "var(--chart-3)" },
} satisfies ChartConfig

export default function ChartArea() {
  return (
    <ChartContainer config={config} className="h-[260px] w-full">
      <AreaChart data={data} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="dia" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Area dataKey="visitas" type="natural" fill="var(--color-visitas)" fillOpacity={0.25} stroke="var(--color-visitas)" />
        <Area dataKey="descargas" type="natural" fill="var(--color-descargas)" fillOpacity={0.25} stroke="var(--color-descargas)" />
      </AreaChart>
    </ChartContainer>
  )
}
