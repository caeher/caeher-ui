import * as React from "react"
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import {
  ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, ContentCard, PageHeader, StatCard, Table, TableBody, TableCell,
  TableHead, TableHeader, TableRow, ToggleGroup, ToggleGroupItem, type ChartConfig,
} from "@caeher/ui"

type Period = "7d" | "4s"

const periods: Record<Period, { label: string; data: { date: string; current: number; previous: number }[] }> = {
  "7d": {
    label: "7 días",
    data: [
      { date: "Lun", current: 1240, previous: 1010 }, { date: "Mar", current: 1580, previous: 1190 }, { date: "Mié", current: 1490, previous: 1320 },
      { date: "Jue", current: 1820, previous: 1280 }, { date: "Vie", current: 1690, previous: 1410 }, { date: "Sáb", current: 940, previous: 860 },
      { date: "Dom", current: 880, previous: 790 },
    ],
  },
  "4s": {
    label: "4 semanas",
    data: [
      { date: "Sem 1", current: 7820, previous: 7110 }, { date: "Sem 2", current: 8460, previous: 7390 },
      { date: "Sem 3", current: 8210, previous: 7680 }, { date: "Sem 4", current: 9640, previous: 7860 },
    ],
  },
}

const config = {
  current: { label: "Periodo actual", color: "var(--ring)" },
  previous: { label: "Periodo anterior", color: "var(--text-dim)" },
} satisfies ChartConfig

const channels = [
  { name: "Búsqueda", share: 46 },
  { name: "Directo", share: 27 },
  { name: "Redes sociales", share: 15 },
  { name: "Referencias", share: 12 },
]

const pages = [
  { path: "/precios", views: 3120, time: "2 min 14 s" },
  { path: "/plantillas", views: 2480, time: "3 min 02 s" },
  { path: "/blog/sistema-de-diseno", views: 1905, time: "4 min 41 s" },
  { path: "/contacto", views: 640, time: "58 s" },
]

const number = new Intl.NumberFormat("es")
const percent = new Intl.NumberFormat("es", { style: "percent", maximumFractionDigits: 1 })

export default function AnalyticsBlock() {
  const [period, setPeriod] = React.useState<Period>("7d")
  const { data } = periods[period]
  const current = data.reduce((sum, item) => sum + item.current, 0)
  const previous = data.reduce((sum, item) => sum + item.previous, 0)

  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="grid gap-5 p-4 @2xl:p-6">
        <PageHeader
          eyebrow="studio.caeher.dev"
          title="Analítica web"
          actions={
            <ToggleGroup type="single" variant="outline" size="sm" value={period} onValueChange={(value) => value && setPeriod(value as Period)} aria-label="Periodo">
              {Object.entries(periods).map(([id, item]) => <ToggleGroupItem key={id} value={id}>{item.label}</ToggleGroupItem>)}
            </ToggleGroup>
          }
        />
        <div className="grid gap-3 @xl:grid-cols-3">
          <StatCard label="Visitas" value={number.format(current)} trend={{ value: percent.format(current / previous - 1), direction: "up" }} />
          <StatCard label="Páginas por visita" value="3,4" trend={{ value: "0,2", direction: "up" }} />
          <StatCard label="Rebote" value="38 %" trend={{ value: "4 %", direction: "down", positive: true }} />
        </div>
        <ContentCard title="Visitas" description="Comparadas con el periodo anterior">
          <ChartContainer config={config} className="aspect-auto h-[280px] w-full">
            <LineChart data={data} margin={{ left: 0, right: 12, top: 8 }} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis width={52} tickLine={false} axisLine={false} tickCount={4} tickFormatter={(value: number) => number.format(value)} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Line dataKey="previous" type="monotone" stroke="var(--color-previous)" strokeWidth={2} strokeDasharray="4 4" dot={false} />
              <Line dataKey="current" type="monotone" stroke="var(--color-current)" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            </LineChart>
          </ChartContainer>
        </ContentCard>
        <div className="grid items-start gap-4 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <ContentCard title="Canales" description="Porcentaje de visitas">
            <ul className="grid gap-4">
              {channels.map((channel) => (
                <li key={channel.name} className="grid gap-1.5 text-sm">
                  <span className="flex justify-between gap-3"><span>{channel.name}</span><span className="tabular text-text-soft">{channel.share} %</span></span>
                  <span aria-hidden className="h-2 overflow-hidden rounded-sm bg-muted"><span className="block h-full rounded-r-sm bg-ring" style={{ width: `${channel.share}%` }} /></span>
                </li>
              ))}
            </ul>
          </ContentCard>
          <ContentCard title="Páginas más vistas" flush>
            <Table>
              <TableHeader>
                <TableRow><TableHead className="pl-5">Página</TableHead><TableHead className="text-right">Vistas</TableHead><TableHead className="pr-5 text-right">Tiempo medio</TableHead></TableRow>
              </TableHeader>
              <TableBody>
                {pages.map((page) => (
                  <TableRow key={page.path}>
                    <TableCell className="pl-5 font-mono text-[13px]">{page.path}</TableCell>
                    <TableCell className="tabular text-right">{number.format(page.views)}</TableCell>
                    <TableCell className="tabular pr-5 text-right text-text-soft">{page.time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ContentCard>
        </div>
      </div>
    </div>
  )
}
