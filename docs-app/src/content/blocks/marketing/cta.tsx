import { ArrowRightIcon } from "lucide-react"
import { Button, CtaPanel, MarketingSection, ProductFrame } from "@caeher/ui"

export default function MarketingCtaBlock() {
  return (
    <MarketingSection spacing="compact" className="rounded-xl border border-border-card">
      <div className="grid gap-6">
        <CtaPanel
          title="¿Listo para construir tu próximo producto?"
          description="Crea tu espacio en dos minutos e invita a tu equipo cuando quieras."
          actions={<><Button size="lg">Crear espacio <ArrowRightIcon /></Button><Button size="lg" variant="ghost">Ver precios</Button></>}
        />
        <CtaPanel
          tone="subtle"
          title="Lleva Caeher a todo tu estudio"
          description="Migración de proyectos, formación y soporte dedicado incluidos."
          actions={<Button variant="outline">Solicitar propuesta</Button>}
          media={<ProductFrame title="propuesta.md"><div className="grid gap-2 p-5"><span className="h-2 w-3/4 rounded-full bg-border-strong" /><span className="h-2 w-1/2 rounded-full bg-border-strong" /><span className="h-2 w-2/3 rounded-full bg-ring/60" /></div></ProductFrame>}
        />
      </div>
    </MarketingSection>
  )
}
