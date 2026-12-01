import { Link } from "react-router"
import { Badge, Button, Logo, SectionHeading } from "../../../src"
import pkg from "../../../package.json"
import { ComponentCard } from "../components/ComponentCard"
import { COMPONENT_PAGES } from "../lib/registry"

const FEATURED = ["button", "fields", "data-table", "chart", "dialog", "ai-chat"]

export function LandingPage() {
  const featured = COMPONENT_PAGES.filter((p) => FEATURED.includes(p.slug))
  return (
    <div className="grid gap-12 py-12">
      <Logo variant="lockup" size={28} animated />
      <SectionHeading eyebrow="Caeher UI" title="Design system Caeher sobre shadcn/ui." aside={`v${pkg.version}`} />
      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Librería React 19 con Tailwind v4, tema oscuro y componentes de formulario, datos, portafolio e IA.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Button asChild size="sm">
          <Link to="/docs/introduction">Empezar</Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link to="/components">Componentes</Link>
        </Button>
        <Badge variant="mono">{COMPONENT_PAGES.length} componentes documentados</Badge>
      </div>
      <section className="grid gap-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-text-dim">Destacados</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ComponentCard key={p.slug} page={p} />
          ))}
        </div>
      </section>
    </div>
  )
}
