import { Link } from "react-router"
import { Button } from "../../../src"
import { DocSection } from "../components/DocSection"
import { PageFooter } from "../components/PageFooter"
import { PageHeader } from "../components/PageHeader"

/** Bloques: composiciones listas para copiar (pendiente). */
export function BlocksPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Catálogo"
        title="Bloques"
        description="Composiciones listas para copiar (formularios, paneles, secciones de portafolio, chats de IA) construidas con los componentes de @caeher/ui."
        status="beta"
      />
      <DocSection title="Próximamente">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Esta sección aún está en construcción. Mientras tanto, cada página de componentes incluye un ejemplo completo.
        </p>
        <div>
          <Button asChild variant="outline" size="sm">
            <Link to="/components">Ver componentes</Link>
          </Button>
        </div>
      </DocSection>
      <PageFooter title="Bloques" sourcePath="docs-app/src/pages/BlocksPage.tsx" />
    </article>
  )
}
