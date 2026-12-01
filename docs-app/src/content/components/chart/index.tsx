import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/chart.tsx"],
  links: [SHADCN("chart"), { label: "Recharts", href: "https://recharts.org/en-US/api" }],
  imports: ["ChartContainer", "ChartTooltip", "ChartTooltipContent", "ChartLegend", "ChartLegendContent", "type ChartConfig"],
  anatomy: `
<ChartContainer config={config}>
  <BarChart data={data}>
    <CartesianGrid />
    <XAxis />
    <ChartTooltip content={<ChartTooltipContent />} />
    <ChartLegend content={<ChartLegendContent />} />
    <Bar dataKey="web" fill="var(--color-web)" />
  </BarChart>
</ChartContainer>`,
  examples: [
    { id: "bar", title: "Barras", description: "`config` define etiqueta y color por serie; el color queda disponible como `var(--color-<serie>)`." },
    { id: "area", title: "Área con leyenda" },
  ],
  notes: [
    "Recharts se importa directamente de `recharts`; `ChartContainer` aporta el tema, el tamaño responsive y los estilos.",
    "Fija un alto (`h-[260px]`, `aspect-video`…) en `ChartContainer`.",
  ],
  api: [
    {
      name: "ChartContainer",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "config", type: "ChartConfig", required: true },
        { name: "children", type: "ReactElement", required: true, description: "Un gráfico de Recharts." },
      ],
    },
    {
      name: "ChartConfig",
      description: "`Record<serie, { label?: ReactNode; icon?: ComponentType; color?: string } | { theme: { light: string; dark: string } }>`.",
    },
    {
      name: "ChartTooltipContent",
      props: [
        { name: "indicator", type: '"dot" | "line" | "dashed"', default: '"dot"' },
        { name: "hideLabel", type: "boolean", default: "false" },
        { name: "hideIndicator", type: "boolean", default: "false" },
        { name: "nameKey / labelKey", type: "string" },
      ],
    },
    { name: "ChartLegendContent", props: [{ name: "hideIcon", type: "boolean", default: "false" }, { name: "nameKey", type: "string" }] },
  ],
})
