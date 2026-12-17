import { FaqList, MarketingHeading, MarketingSection, NewsletterForm } from "@caeher/ui"

const faqs = [
  { question: "¿Puedo cancelar en cualquier momento?", answer: "Sí. Tu espacio queda en modo lectura 30 días para exportar los proyectos." },
  { question: "¿Dónde se guardan los archivos?", answer: "En centros de datos con certificación ISO 27001, cifrados en reposo y en tránsito." },
  { question: "¿Hay descuento para estudiantes?", answer: "Sí, el plan Pro es gratis con un correo educativo." },
  { question: "¿Puedo importar desde otras herramientas?", answer: "Importamos archivos de diseño, repositorios y tableros con un asistente guiado." },
]

export default function MarketingFaqNewsletterBlock() {
  return (
    <div className="grid gap-4">
      <MarketingSection width="narrow" className="rounded-xl border border-border-card">
        <div className="grid gap-8">
          <MarketingHeading align="center" title="Preguntas frecuentes" />
          <FaqList items={faqs} />
        </div>
      </MarketingSection>
      <MarketingSection tone="muted" spacing="compact" className="rounded-xl border border-border-card">
        <FaqList items={faqs} variant="columns" />
      </MarketingSection>
      <MarketingSection tone="brand" spacing="compact" className="rounded-xl border border-border-card">
        <div className="grid items-center gap-6 @4xl:grid-cols-2">
          <MarketingHeading title="Recibe novedades una vez al mes" description="Guías, cambios del producto y casos reales. Nada más." />
          <NewsletterForm note="Puedes darte de baja con un clic." className="@4xl:justify-self-end" />
        </div>
      </MarketingSection>
    </div>
  )
}
