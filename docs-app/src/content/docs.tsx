import * as React from "react"
import { Link } from "react-router"
import { Badge, Button } from "../../../src"
import changelog from "../../../CHANGELOG.md?raw"
import themeCss from "../../../src/styles/theme.css?raw"
import pkg from "../../../package.json"
import { CodeBlock } from "../components/CodeBlock"
import { DocSection } from "../components/DocSection"
import { Markdown } from "../components/Markdown"
import { PackageManagerCommand } from "../components/PackageManagerCommand"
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

const overrideSnippet = `/* Después de importar el tema */
:root {
  --ring: #7aa2d6;
  --radius: 0.5rem;
}`

function Introduction() {
  return (
    <>
      <DocSection title="Qué es">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Caeher UI es la librería de componentes del design system Caeher: React 19, Tailwind v4 y tema oscuro, construida
          sobre shadcn/ui y Radix. Incluye primitivas, campos de formulario completos, componentes de datos, de portafolio y
          de interfaces conversacionales de IA.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="mono">v{pkg.version}</Badge>
          <Badge variant="mono">React 19</Badge>
          <Badge variant="outline">Tailwind v4</Badge>
        </div>
      </DocSection>
      <DocSection title="Siguientes pasos">
        <div className="flex flex-wrap gap-3">
          <Button asChild size="sm">
            <Link to="/docs/installation">Instalación</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/components">Ver componentes</Link>
          </Button>
          <Button asChild variant="ghost" size="sm">
            <a href={SITE_LINKS.repo} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </Button>
        </div>
      </DocSection>
    </>
  )
}

function Installation() {
  return (
    <>
      <DocSection title="Paquete">
        <PackageManagerCommand command={installSnippet} />
      </DocSection>
      <DocSection title="Uso rápido (sin Tailwind)">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Importa la hoja de estilos precompilada una vez en la raíz de tu app.
        </p>
        <CodeBlock>{quickSnippet}</CodeBlock>
      </DocSection>
      <DocSection title="Con Tailwind v4">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Si tu app ya usa Tailwind v4, importa solo los tokens y deja que Tailwind escanee los componentes.
        </p>
        <CodeBlock lang="css">{tailwindSnippet}</CodeBlock>
      </DocSection>
    </>
  )
}

type Token = { name: string; value: string }

/** Extrae los tokens de color declarados en `:root` de theme.css. */
function parseColorTokens(css: string): Token[] {
  const root = /:root\s*\{([\s\S]*?)\}/.exec(css)?.[1] ?? ""
  return [...root.matchAll(/(--[\w-]+):\s*(#[0-9a-fA-F]{3,8})\s*;/g)].map((m) => ({ name: m[1], value: m[2] }))
}

function Theming() {
  const tokens = React.useMemo(() => parseColorTokens(themeCss), [])
  return (
    <>
      <DocSection title="Tokens">
        <p className="max-w-2xl text-sm text-muted-foreground">
          El tema es solo oscuro. Todos los colores son variables CSS en <code className="font-mono">:root</code>, expuestas
          a Tailwind mediante <code className="font-mono">@theme inline</code>.
        </p>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {tokens.map((t) => (
            <div key={t.name} className="flex items-center gap-3 rounded-md border border-border-card px-3 py-2">
              <span className="size-6 shrink-0 rounded border border-border" style={{ background: t.value }} />
              <div className="grid min-w-0">
                <span className="truncate font-mono text-xs text-foreground">{t.name}</span>
                <span className="font-mono text-[11px] text-text-dim">{t.value}</span>
              </div>
            </div>
          ))}
        </div>
      </DocSection>
      <DocSection title="Sobrescribir">
        <p className="max-w-2xl text-sm text-muted-foreground">Redefine cualquier variable después de importar el tema.</p>
        <CodeBlock lang="css">{overrideSnippet}</CodeBlock>
      </DocSection>
    </>
  )
}

function Changelog() {
  const body = changelog.replace(/^#\s+Changelog\s*/i, "")
  return (
    <div className="py-8">
      <Markdown source={body} />
    </div>
  )
}

/** Contenido por slug de `DOC_PAGES` (`lib/registry.ts`). */
export const DOC_CONTENT: Record<string, React.ComponentType> = {
  introduction: Introduction,
  installation: Installation,
  theming: Theming,
  changelog: Changelog,
}
