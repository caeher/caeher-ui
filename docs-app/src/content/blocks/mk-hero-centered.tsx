import { ArrowRightIcon } from "lucide-react"
import { Button, HeroAnnouncement, HeroSection, LogoCloud, ProductFrame } from "@caeher/ui"

const rows = [
  ["Rediseño de la app móvil", "En revisión", "Hoy"],
  ["Sistema de íconos v2", "Publicado", "Ayer"],
  ["Landing de lanzamiento", "Borrador", "12 dic"],
]

export default function MarketingHeroCenteredBlock() {
  return (
    <div className="overflow-hidden rounded-xl border border-border-card">
      <HeroSection
        layout="centered"
        tone="brand"
        announcement={<HeroAnnouncement href="#version" label="v2.0">Lee lo que cambió</HeroAnnouncement>}
        title="Un solo lugar para todo lo que tu equipo crea"
        description="Proyectos, revisiones y entregas con su historial completo. Cada decisión queda a la vista."
        actions={<><Button size="lg">Empezar gratis <ArrowRightIcon /></Button><Button size="lg" variant="outline">Hablar con ventas</Button></>}
        media={
          <ProductFrame title="Proyectos · Esta semana">
            <ul className="divide-y divide-border-card text-sm">
              {rows.map(([name, state, date]) => (
                <li key={name} className="flex items-center justify-between gap-4 px-5 py-3"><span>{name}</span><span className="font-mono text-[11px] text-text-dim">{state} · {date}</span></li>
              ))}
            </ul>
          </ProductFrame>
        }
      />
      <div className="@container px-5 py-10">
        <LogoCloud title="Estudios que ya construyen con Caeher" items={[{ name: "Norte" }, { name: "Lumen" }, { name: "Atlas" }, { name: "Tinta" }, { name: "Órbita" }]} />
      </div>
    </div>
  )
}
