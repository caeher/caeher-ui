import { BentoCard, BentoGrid, MarketingHeading, MarketingSection, ProgressRing } from "@caeher/ui"

function Bars() {
  return (
    <div aria-hidden className="absolute inset-0 flex items-end gap-2 p-6">
      {[40, 65, 50, 80, 72, 95, 60].map((height, index) => <span key={index} className={index === 5 ? "flex-1 rounded-t-sm bg-ring" : "flex-1 rounded-t-sm bg-border-strong"} style={{ height: `${height}%` }} />)}
    </div>
  )
}

export default function MarketingBentoBlock() {
  return (
    <MarketingSection tone="muted" className="rounded-xl border border-border-card">
      <div className="grid gap-10">
        <MarketingHeading eyebrow="Plataforma" title="Una base, muchas formas de crear" />
        <BentoGrid>
          <BentoCard span={4} rows={2} eyebrow="Analítica" title="Lo que tu equipo entrega, de un vistazo" description="Ritmo de entregas por semana, con cortes por proyecto y persona." media={<Bars />} />
          <BentoCard span={2} eyebrow="Avance" title="Hitos visibles" description="Seguimiento del lanzamiento." media={<div className="grid h-full place-items-center p-4"><ProgressRing value={72} size={120} aria-label="Avance del lanzamiento" /></div>} />
          <BentoCard span={2} eyebrow="Seguridad" title="Cifrado de extremo a extremo" description="Archivos y comentarios cifrados en reposo." />
          <BentoCard span={3} eyebrow="Integraciones" title="Conecta tus herramientas" description="Repositorio, calendario y almacenamiento en minutos." />
          <BentoCard span={3} eyebrow="Soporte" title="Personas reales" description="Respuesta en menos de 4 horas laborables." />
        </BentoGrid>
      </div>
    </MarketingSection>
  )
}
