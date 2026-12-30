import { MarketingHeading, MarketingSection, TestimonialGrid, TestimonialHighlight } from "@caeher/ui"

const items = [
  { name: "Lucía Paredes", role: "Directora de diseño", quote: "Pasamos de archivos sueltos a un espacio que todo el equipo entiende." },
  { name: "Andrés Molina", role: "Líder técnico", quote: "Las revisiones que tardaban una semana ahora se cierran en una tarde." },
  { name: "Sofía Rivas", role: "Product manager", quote: "El historial de decisiones nos ahorró discusiones repetidas." },
  { name: "Mario Linares", role: "Freelance", quote: "Comparto avances con clientes sin exportar nada." },
  { name: "Elena Cruz", role: "Fundadora de estudio", quote: "Por fin una herramienta que se ve igual de bien en el móvil." },
]

export default function MarketingTestimonialsBlock() {
  return (
    <MarketingSection tone="muted" className="rounded-xl border border-border-card">
      <div className="grid gap-14">
        <TestimonialHighlight name="Ricardo Hernández" role="Director creativo, Estudio Norte" quote="Caeher Studio nos dio algo que no teníamos: una sola versión de cada proyecto, con todo el contexto a mano." />
        <MarketingHeading align="center" eyebrow="Opiniones" title="Lo que dicen los equipos" />
        <TestimonialGrid items={items} />
      </div>
    </MarketingSection>
  )
}
