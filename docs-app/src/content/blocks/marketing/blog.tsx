import { ArrowRightIcon } from "lucide-react"
import { Badge, Button, MarketingHeading, MarketingSection } from "@caeher/ui"

const [featured, ...posts] = [
  { href: "#sistema", category: "Diseño", title: "Un sistema de diseño que el equipo sí usa", excerpt: "Qué cambiamos para que las piezas compartidas fueran el camino más corto, y no una norma más.", date: "2026-12-09", minutes: 8 },
  { href: "#revisiones", category: "Proceso", title: "Revisiones de una hora, no de una semana", excerpt: "Tres acuerdos que acortaron nuestras entregas.", date: "2026-11-27", minutes: 5 },
  { href: "#accesibilidad", category: "Ingeniería", title: "Probar la accesibilidad en cada cambio", excerpt: "Cómo sumamos axe a la integración continua.", date: "2026-11-14", minutes: 6 },
  { href: "#investigacion", category: "Producto", title: "Doce entrevistas antes de dibujar", excerpt: "Lo que aprendimos al escuchar primero.", date: "2026-10-30", minutes: 4 },
]

const formatDate = (date: string) => new Date(`${date}T12:00:00`).toLocaleDateString("es", { day: "numeric", month: "long" })

function Meta({ date, minutes }: { date: string; minutes: number }) {
  return <p className="font-mono text-[11px] text-text-dim"><time dateTime={date}>{formatDate(date)}</time> · {minutes} min</p>
}

const cover = "after:absolute after:inset-0 no-underline outline-none hover:underline hover:underline-offset-4 focus-visible:after:rounded-lg focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"

export default function BlogBlock() {
  return (
    <MarketingSection className="rounded-xl border border-border-card">
      <div className="grid gap-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <MarketingHeading eyebrow="Blog" title="Notas del estudio" description="Cómo diseñamos, construimos y tomamos decisiones." />
          <Button variant="outline">Ver todo <ArrowRightIcon /></Button>
        </div>
        <div className="grid gap-8 @4xl:grid-cols-[1.2fr_1fr]">
          <article className="relative flex flex-col overflow-hidden rounded-lg border border-border-card bg-card transition-colors duration-200 hover:border-input">
            {/* Sustituye este fondo por la imagen del artículo. */}
            <div aria-hidden className="min-h-48 flex-1 border-b border-border-card bg-surface-editor bg-[radial-gradient(circle_at_75%_20%,var(--brand-muted),transparent_60%)]" />
            <div className="grid justify-items-start gap-3 p-6">
              <Badge variant="gold">{featured.category}</Badge>
              <h3 className="text-2xl tracking-[-0.04em] text-balance"><a href={featured.href} className={cover}>{featured.title}</a></h3>
              <p className="text-sm leading-relaxed text-text-soft">{featured.excerpt}</p>
              <Meta date={featured.date} minutes={featured.minutes} />
            </div>
          </article>
          <ul className="divide-y divide-border-card border-y border-border-card">
            {posts.map((post) => (
              <li key={post.href}>
                <article className="relative grid justify-items-start gap-2 py-5">
                  <Badge size="sm">{post.category}</Badge>
                  <h3 className="text-lg tracking-[-0.4px]"><a href={post.href} className={cover}>{post.title}</a></h3>
                  <p className="text-sm text-text-soft">{post.excerpt}</p>
                  <Meta date={post.date} minutes={post.minutes} />
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </MarketingSection>
  )
}
