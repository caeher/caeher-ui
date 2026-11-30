import { Badge, Button, SectionHeading } from "../../../src"
import pkg from "../../../package.json"
import { SITE_LINKS } from "../lib/site-links"

const installSnippet = `npm i @caeher/ui react react-dom`

const quickSnippet = `import "@caeher/ui/styles.css"
import { Button, Badge, Card, CardHeader, CardTitle } from "@caeher/ui"

export default function App() {
  return (
    <Card>
      <CardHeader><CardTitle>Hola</CardTitle></CardHeader>
      <Button>Enviar</Button>
      <Badge variant="gold">nuevo</Badge>
    </Card>
  )
}`

const tailwindSnippet = `@import "tailwindcss";
@import "@caeher/ui/theme.css";
@source "../node_modules/@caeher/ui/dist";`

export function GettingStarted() {
  return (
    <section id="inicio" className="scroll-mt-24 grid gap-8 border-b border-border py-10">
      <SectionHeading
        eyebrow="Documentación"
        title="Design system Caeher sobre shadcn/ui."
        aside={`v${pkg.version}`}
      />
      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Librería React 19 con Tailwind v4, tema oscuro y componentes de formulario, datos, portafolio e IA. Esta
        página es el catálogo vivo de ejemplos; en tu app instala el paquete desde npm.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button asChild size="sm">
          <a href={SITE_LINKS.npm} target="_blank" rel="noreferrer">
            Ver en npm
          </a>
        </Button>
        <Button asChild variant="outline" size="sm">
          <a href={SITE_LINKS.repo} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <a href={SITE_LINKS.issues} target="_blank" rel="noreferrer">
            Issues
          </a>
        </Button>
        <Badge variant="mono">React 19</Badge>
        <Badge variant="outline">Tailwind v4</Badge>
      </div>

      <div className="grid gap-6">
        <div className="grid gap-2">
          <h3 className="font-mono text-xs uppercase tracking-wider text-text-dim">Instalación</h3>
          <pre className="overflow-x-auto rounded-lg border border-border-card bg-background px-4 py-3 font-mono text-xs text-foreground">
            {installSnippet}
          </pre>
        </div>
        <div className="grid gap-2">
          <h3 className="font-mono text-xs uppercase tracking-wider text-text-dim">Uso rápido (sin Tailwind en tu app)</h3>
          <pre className="overflow-x-auto rounded-lg border border-border-card bg-background px-4 py-3 font-mono text-xs leading-relaxed text-foreground">
            {quickSnippet}
          </pre>
        </div>
        <div className="grid gap-2">
          <h3 className="font-mono text-xs uppercase tracking-wider text-text-dim">Con Tailwind v4</h3>
          <pre className="overflow-x-auto rounded-lg border border-border-card bg-background px-4 py-3 font-mono text-xs leading-relaxed text-foreground">
            {tailwindSnippet}
          </pre>
        </div>
      </div>
    </section>
  )
}