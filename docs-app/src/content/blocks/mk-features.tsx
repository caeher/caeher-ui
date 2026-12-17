import { BellRingIcon, GitBranchIcon, LayersIcon, LockKeyholeIcon, MessageSquareIcon, SparklesIcon } from "lucide-react"
import { FeatureGrid, MarketingHeading, MarketingSection } from "@caeher/ui"

const features = [
  { icon: <LayersIcon />, title: "Componentes vivos", description: "Diseña con las mismas piezas que llegan a producción.", href: "#componentes" },
  { icon: <GitBranchIcon />, title: "Versiones claras", description: "Cada cambio queda en el historial, con quién y por qué." },
  { icon: <MessageSquareIcon />, title: "Feedback en contexto", description: "Comentarios anclados al elemento exacto, no a un hilo perdido." },
  { icon: <SparklesIcon />, title: "Asistente de IA", description: "Resúmenes de revisión y sugerencias de texto en segundos." },
  { icon: <BellRingIcon />, title: "Avisos justos", description: "Cada persona recibe solo lo que le toca, cuando le toca." },
  { icon: <LockKeyholeIcon />, title: "Acceso único", description: "Inicia sesión con la cuenta de tu organización." },
]

export default function MarketingFeaturesBlock() {
  return (
    <div className="grid gap-4">
      <MarketingSection className="rounded-xl border border-border-card">
        <div className="grid gap-12">
          <MarketingHeading align="center" eyebrow="Prestaciones" title="Todo lo necesario para crear en equipo" description="Piezas pensadas para estudios que diseñan, programan y publican sin fricción." />
          <FeatureGrid items={features} />
        </div>
      </MarketingSection>
      <MarketingSection tone="muted" spacing="compact" className="rounded-xl border border-border-card">
        <div className="grid gap-10 @4xl:grid-cols-[1fr_2fr]">
          <MarketingHeading eyebrow="Variante" title="En tarjetas o en línea" description="La misma lista, con otra variante y dos columnas." />
          <FeatureGrid items={features.slice(0, 4)} columns={2} variant="inline" />
        </div>
      </MarketingSection>
    </div>
  )
}
