import { Button, MarketingHeading, MarketingSection, PricingTiers, type PricingTier } from "@caeher/ui"

const tiers: PricingTier[] = [
  { id: "starter", name: "Starter", description: "Para probar tus ideas.", price: { monthly: 0, yearly: 0 }, features: ["3 proyectos", "Historial de 30 días", "Soporte de comunidad"], cta: <Button variant="outline">Empezar gratis</Button> },
  { id: "pro", name: "Pro", description: "Para estudios que publican cada semana.", price: { monthly: 18, yearly: 180 }, features: ["Proyectos ilimitados", "Revisiones con IA", "Historial completo", "Dominios propios"], cta: <Button>Probar 14 días</Button>, highlighted: true, badge: "Más elegido" },
  { id: "equipo", name: "Equipo", description: "Para toda la organización.", price: { monthly: "A medida" }, features: ["Acceso único (SSO)", "Permisos y auditoría", "Acompañamiento dedicado"], cta: <Button variant="outline">Hablar con ventas</Button> },
]

export default function MarketingPricingBlock() {
  return (
    <MarketingSection className="rounded-xl border border-border-card">
      <div className="grid gap-10">
        <MarketingHeading align="center" eyebrow="Precios" title="Un plan para cada etapa" description="Cambia de plan cuando quieras; prorrateamos la diferencia." />
        <PricingTiers tiers={tiers} />
      </div>
    </MarketingSection>
  )
}
