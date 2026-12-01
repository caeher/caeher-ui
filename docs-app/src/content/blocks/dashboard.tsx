import { ActivityIcon, ArrowDownRightIcon, ArrowUpRightIcon, ChartNoAxesColumnIncreasingIcon, CircleDollarSignIcon, DownloadIcon, EllipsisIcon, UsersIcon } from "lucide-react"
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Progress, Separator } from "@caeher/ui"

const stats = [
  { label: "Ingresos", value: "$48,294", change: "+12.8 %", Icon: CircleDollarSignIcon, positive: true },
  { label: "Suscripciones", value: "2,405", change: "+8.2 %", Icon: UsersIcon, positive: true },
  { label: "Reembolsos", value: "$1,204", change: "−2.1 %", Icon: ActivityIcon, positive: false },
]

export default function DashboardBlock() {
  return (
    <div className="grid min-h-[560px] overflow-hidden rounded-xl border border-border-card bg-background @md:grid-cols-[190px_minmax(0,1fr)]">
      <aside className="hidden border-r border-border-card p-4 @md:block">
        <div className="mb-8 flex items-center gap-2 font-medium"><span className="grid size-8 place-items-center rounded-lg bg-tag text-tag-foreground">C</span> Caeher</div>
        <nav className="grid gap-1 text-sm text-muted-foreground"><a className="rounded-md bg-accent px-3 py-2 text-foreground" href="#overview">Resumen</a><a className="px-3 py-2" href="#analytics">Analítica</a><a className="px-3 py-2" href="#customers">Clientes</a><a className="px-3 py-2" href="#settings">Ajustes</a></nav>
        <div className="mt-10 rounded-lg border border-border-card p-3"><p className="text-xs font-medium">Plan Pro</p><p className="mt-1 text-xs text-muted-foreground">El ciclo se renueva en 12 días.</p><Progress className="mt-3" value={72} aria-label="Uso del plan" /></div>
      </aside>
      <main className="min-w-0 p-4 sm:p-6 @md:p-8">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs text-muted-foreground">Lunes, 30 de noviembre</p><h2 className="mt-1 text-xl font-medium">Resumen</h2></div><div className="flex gap-2"><Button variant="outline" size="sm"><DownloadIcon /> Exportar</Button><Button size="sm">Esta semana</Button></div></header>
        <section className="grid gap-3 @md:grid-cols-3" aria-label="Indicadores clave">
          {stats.map(({ label, value, change, Icon, positive }) => <Card key={label} className="gap-3 py-4"><CardHeader className="flex-row items-center justify-between pb-0"><CardDescription>{label}</CardDescription><Icon className="size-4 text-text-dim" /></CardHeader><CardContent><div className="flex items-end justify-between gap-2"><strong className="text-2xl font-medium tracking-tight">{value}</strong><Badge variant={positive ? "outline" : "gold"}>{positive ? <ArrowUpRightIcon /> : <ArrowDownRightIcon />}{change}</Badge></div></CardContent></Card>)}
        </section>
        <section className="mt-5 grid gap-4 @md:grid-cols-[minmax(0,1.6fr)_minmax(220px,1fr)]">
          <Card className="gap-4"><CardHeader className="flex-row items-center justify-between"><div><CardTitle>Ingresos durante el periodo</CardTitle><CardDescription>Comparación con los 7 días anteriores</CardDescription></div><Button variant="ghost" size="icon-sm" aria-label="Más opciones"><EllipsisIcon /></Button></CardHeader><CardContent><div className="flex h-44 items-end gap-2 border-b border-border-card pb-2">{[38, 56, 46, 77, 61, 91, 70, 84, 53, 73, 96, 66, 82, 58].map((height, index) => <div key={index} className="flex-1 rounded-t-sm bg-tag" style={{ height: `${height}%`, opacity: 0.42 + height / 180 }} />)}</div><div className="mt-2 flex justify-between text-[10px] text-text-dim"><span>Nov 17</span><span>Nov 20</span><span>Nov 24</span><span>Nov 30</span></div></CardContent></Card>
          <Card><CardHeader><CardTitle>Actividad reciente</CardTitle><CardDescription>Últimas actualizaciones del equipo</CardDescription></CardHeader><CardContent className="grid gap-4">{["Suscripción nueva", "Pago recibido", "Reembolso procesado"].map((item, index) => <div key={item} className="flex items-center gap-3"><span className="grid size-8 place-items-center rounded-full bg-muted text-xs">{index + 1}</span><div className="min-w-0 flex-1"><p className="truncate text-sm">{item}</p><p className="text-xs text-muted-foreground">Hace {index + 2} h</p></div><span className="text-xs font-medium">+${[240, 89, 120][index]}</span></div>)}</CardContent></Card>
        </section>
        <Separator className="my-5" />
        <div className="flex items-center justify-between text-xs text-muted-foreground"><span><ChartNoAxesColumnIncreasingIcon className="mr-1 inline size-3.5" /> Datos actualizados hace 5 min</span><span>Zona horaria UTC−6</span></div>
      </main>
    </div>
  )
}
