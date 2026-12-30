import { ArrowRightIcon, PlayIcon } from "lucide-react"
import { Button, HeroAnnouncement, HeroSection, ProductFrame, StatCard, StatGrid } from "@caeher/ui"

export default function MarketingHeroSplitBlock() {
  return (
    <HeroSection
      className="rounded-xl border border-border-card"
      announcement={<HeroAnnouncement href="#novedades" label="Nuevo">Revisiones con IA en cada entrega →</HeroAnnouncement>}
      title="Del boceto al lanzamiento, sin cambiar de herramienta"
      description="Caeher Studio reúne diseño, código y feedback en un solo espacio de trabajo. Menos pestañas abiertas; más tiempo para construir."
      actions={<><Button size="lg">Crear espacio <ArrowRightIcon /></Button><Button size="lg" variant="outline"><PlayIcon /> Ver demostración</Button></>}
      footnote="Gratis para empezar · Sin tarjeta de crédito"
      media={
        <ProductFrame title="studio.caeher.dev / lanzamiento">
          <div className="p-5">
            <StatGrid className="grid-cols-2 lg:grid-cols-2">
              <StatCard label="Entregas" value="128" trend={{ value: "+12 %", direction: "up" }} />
              <StatCard label="Tiempo de revisión" value="3,4 h" trend={{ value: "−8 %", direction: "down", positive: true }} />
            </StatGrid>
          </div>
        </ProductFrame>
      }
    />
  )
}
