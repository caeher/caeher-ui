import { ChartNoAxesCombinedIcon, CreditCardIcon, DownloadIcon, LayoutDashboardIcon, SettingsIcon, UsersIcon } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Button, ChartContainer, ChartTooltip, ChartTooltipContent, ContentCard, PageHeader, Progress, StackedList, StatCard, Wordmark, cn, formatMoney,
  type ChartConfig,
} from "@caeher/ui"

const nav = [
  { label: "Resumen", href: "#resumen", Icon: LayoutDashboardIcon, current: true },
  { label: "Analítica", href: "#analitica", Icon: ChartNoAxesCombinedIcon },
  { label: "Clientes", href: "#clientes", Icon: UsersIcon },
  { label: "Facturación", href: "#facturacion", Icon: CreditCardIcon },
  { label: "Configuración", href: "#configuracion", Icon: SettingsIcon },
]

const revenue = [
  { day: "17 nov", total: 2980 }, { day: "18 nov", total: 3420 }, { day: "19 nov", total: 3150 }, { day: "20 nov", total: 3890 },
  { day: "21 nov", total: 4210 }, { day: "22 nov", total: 2740 }, { day: "23 nov", total: 2510 }, { day: "24 nov", total: 3660 },
  { day: "25 nov", total: 4080 }, { day: "26 nov", total: 3940 }, { day: "27 nov", total: 4520 }, { day: "28 nov", total: 4870 },
  { day: "29 nov", total: 3310 }, { day: "30 nov", total: 3020 },
]
const total = revenue.reduce((sum, item) => sum + item.total, 0)

const config = { total: { label: "Ingresos", color: "var(--ring)" } } satisfies ChartConfig

const activity = [
  { id: "1", title: "Estudio Norte", description: "+240 US$ · Suscripción nueva", avatarFallback: "EN" },
  { id: "2", title: "Lucía Paredes", description: "+89 US$ · Pago recibido", avatarFallback: "LP" },
  { id: "3", title: "Taller Lumen", description: "−120 US$ · Reembolso procesado", avatarFallback: "TL" },
  { id: "4", title: "Andrés Molina", description: "+180 US$ · Cambio a plan anual", avatarFallback: "AM" },
]

export default function DashboardBlock() {
  return (
    <div className="@container overflow-hidden rounded-xl border border-border-card bg-background">
      <div className="grid grid-cols-[minmax(0,1fr)] @4xl:grid-cols-[200px_minmax(0,1fr)]">
        <aside className="flex flex-col gap-6 border-b border-border-card bg-card p-4 @4xl:border-r @4xl:border-b-0">
          <Wordmark name="Caeher" logo href="#inicio" />
          <nav aria-label="Panel" className="-mx-1 flex gap-1 overflow-x-auto px-1 text-sm @4xl:flex-col @4xl:overflow-visible">
            {nav.map(({ label, href, Icon, current }) => (
              <a
                key={href}
                href={href}
                aria-current={current ? "page" : undefined}
                className={cn("flex shrink-0 items-center gap-2.5 rounded-md px-2.5 py-2 no-underline transition-colors hover:bg-accent hover:text-foreground", current ? "bg-accent text-foreground" : "text-muted-foreground")}
              >
                <Icon aria-hidden className="size-4" /> {label}
              </a>
            ))}
          </nav>
          <div className="mt-auto hidden gap-2 rounded-lg border border-border-card bg-background p-3 text-xs @4xl:grid">
            <p className="text-foreground">Plan Pro</p>
            <Progress value={72} aria-label="Uso del plan" />
            <p className="text-text-soft">72 % usado · se renueva en 12 días</p>
          </div>
        </aside>

        <div className="grid min-w-0 content-start gap-5 p-4 @2xl:p-6">
          <PageHeader eyebrow="Últimos 14 días" title="Resumen" actions={<Button variant="outline" size="sm"><DownloadIcon /> Exportar</Button>} />
          <section aria-label="Indicadores clave" className="grid gap-3 @xl:grid-cols-3">
            <StatCard label="Ingresos" value={formatMoney(total)} trend={{ value: "12,8 %", direction: "up" }} />
            <StatCard label="Suscripciones" value="2405" trend={{ value: "8,2 %", direction: "up" }} />
            <StatCard label="Reembolsos" value={formatMoney(1204)} trend={{ value: "2,1 %", direction: "down", positive: true }} />
          </section>
          <div className="grid items-start gap-4 @5xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
            <ContentCard title="Ingresos por día" description="Del 17 al 30 de noviembre, en dólares">
              <ChartContainer config={config} className="aspect-auto h-[260px] w-full">
                <AreaChart data={revenue} margin={{ left: 0, right: 8, top: 8 }} accessibilityLayer>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} minTickGap={32} />
                  <YAxis width={44} tickLine={false} axisLine={false} tickCount={4} tickFormatter={(value: number) => `${(value / 1000).toLocaleString("es")} k`} />
                  <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
                  <Area dataKey="total" type="monotone" stroke="var(--color-total)" strokeWidth={2} fill="var(--color-total)" fillOpacity={0.12} />
                </AreaChart>
              </ChartContainer>
            </ContentCard>
            <ContentCard title="Actividad reciente" footer={<Button variant="ghost" size="sm">Ver todo</Button>}>
              <StackedList items={activity} className="-my-2" />
            </ContentCard>
          </div>
        </div>
      </div>
    </div>
  )
}
