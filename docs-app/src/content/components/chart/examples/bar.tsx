import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@caeher/ui"

const data = [
  { mes: "Ene", web: 40, oss: 24 },
  { mes: "Feb", web: 55, oss: 30 },
  { mes: "Mar", web: 48, oss: 42 },
  { mes: "Abr", web: 70, oss: 51 },
  { mes: "May", web: 62, oss: 58 },
]

const config = {
  web: { label: "Web", color: "var(--chart-1)" },
  oss: { label: "Open source", color: "var(--chart-2)" },
} satisfies ChartConfig

export default function ChartBar() {
  return (
    <ChartContainer config={config} className="h-[260px] w-full">
      <BarChart data={data} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="mes" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="web" fill="var(--color-web)" radius={3} />
        <Bar dataKey="oss" fill="var(--color-oss)" radius={3} />
      </BarChart>
    </ChartContainer>
  )
}
