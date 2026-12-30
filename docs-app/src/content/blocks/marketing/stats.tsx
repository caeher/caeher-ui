import { MarketingHeading, MarketingSection, MarketingStats } from "@caeher/ui"

const stats = [
  { value: "12 400", label: "Entregas publicadas", description: "En los últimos 12 meses" },
  { value: "3,1 h", label: "Tiempo medio de revisión" },
  { value: "98 %", label: "Equipos satisfechos" },
  { value: "46", label: "Países" },
]

export default function MarketingStatsBlock() {
  return (
    <div className="grid gap-4">
      <MarketingSection className="rounded-xl border border-border-card">
        <div className="grid gap-10">
          <MarketingHeading eyebrow="Impacto" title="Resultados que se pueden medir" description="Cifras de los equipos que trabajan con Caeher Studio en 2026." />
          <MarketingStats items={stats} />
        </div>
      </MarketingSection>
      <MarketingSection tone="inverted" spacing="compact" className="rounded-xl">
        <MarketingStats items={stats.slice(0, 3)} variant="cards" className="text-foreground" />
      </MarketingSection>
    </div>
  )
}
