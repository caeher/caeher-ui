import * as React from "react"
import { Link } from "react-router"
import { Badge, Button, Blockquote, H1, H2, H3, H4, InlineCode, Lead, List, Muted, P, Small } from "../../../src"
import changelog from "../../../CHANGELOG.md?raw"
import themeCss from "../../../src/styles/theme.css?raw"
import pkg from "../../../package.json"
import { CodeBlock } from "../components/CodeBlock"
import { DocSection } from "../components/DocSection"
import { Markdown } from "../components/Markdown"
import { PackageManagerCommand } from "../components/PackageManagerCommand"
import { CopyButton } from "../components/CopyButton"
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
  --primary: #7aa2d6;
  --primary-foreground: #101820;
  --ring: #7aa2d6;
  --radius: 0.5rem;
}`

const cssVariableSnippet = `.panel {
  background: var(--card);
  color: var(--card-foreground);
  border: 1px solid var(--border);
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

function Theming() {
  return (
    <>
      <DocSection title="Instalar el tema">
        <p className="max-w-2xl text-sm text-muted-foreground">
          <code className="font-mono">@caeher/ui/theme.css</code> contiene los tokens del tema para Tailwind v4. Importa
          Tailwind, el tema y añade el paquete al escaneo de fuentes para generar las clases usadas por sus componentes.
        </p>
        <CodeBlock lang="css">{tailwindSnippet}</CodeBlock>
      </DocSection>
      <DocSection title="Variables CSS">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Los colores semánticos, radios y extras viven en <code className="font-mono">:root</code>. El bloque
          <code className="font-mono"> @theme inline</code> los enlaza con Tailwind, por ejemplo
          <code className="font-mono"> --background</code> con <code className="font-mono">bg-background</code> y
          <code className="font-mono"> --ring</code> con <code className="font-mono">ring-ring</code>. Puedes usar las
          variables directamente en CSS propio.
        </p>
        <CodeBlock lang="css">{cssVariableSnippet}</CodeBlock>
        <p className="max-w-2xl text-sm text-muted-foreground">
          La hoja publicada define una paleta oscura. El modo claro del sitio de documentación es una capa propia de esta web.
        </p>
      </DocSection>
      <DocSection title="Sobrescribir">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Declara los valores después de importar el tema. Cambia los tokens semánticos que necesites; conserva el contraste
          entre cada fondo y su color de primer plano.
        </p>
        <CodeBlock lang="css">{overrideSnippet}</CodeBlock>
      </DocSection>
    </>
  )
}

type ColorToken = { name: string; value: string }

/** Extrae los tokens de color declarados en `:root` de theme.css. */
function parseColorTokens(css: string): ColorToken[] {
  const root = /:root\s*\{([\s\S]*?)\}/.exec(css)?.[1] ?? ""
  return [...root.matchAll(/(--[\w-]+):\s*(#[0-9a-fA-F]{3,8})\s*;/g)].map((match) => ({
    name: match[1],
    value: match[2],
  }))
}

function Colors() {
  const tokens = React.useMemo(() => parseColorTokens(themeCss), [])
  return (
    <DocSection title="Paleta">
      <p className="max-w-2xl text-sm text-muted-foreground">
        Estos tokens semánticos salen de <code className="font-mono">@caeher/ui/theme.css</code>. Copia la referencia
        CSS del token o su valor hexadecimal.
      </p>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {tokens.map((token) => (
          <div key={token.name} className="flex min-w-0 items-center gap-3 rounded-md border border-border-card px-3 py-2">
            <span
              className="size-8 shrink-0 rounded border border-border"
              style={{ backgroundColor: token.value }}
              role="img"
              aria-label={`Muestra de color ${token.name}`}
            />
            <div className="grid min-w-0 flex-1">
              <span className="truncate font-mono text-xs text-foreground">{token.name}</span>
              <span className="font-mono text-[11px] text-text-dim">{token.value}</span>
            </div>
            <div className="flex shrink-0 items-center">
              <CopyButton value={`var(${token.name})`} label={`Copiar variable ${token.name}`} />
              <CopyButton value={token.value} label={`Copiar valor ${token.value}`} />
            </div>
          </div>
        ))}
      </div>
    </DocSection>
  )
}

function Typography() {
  return (
    <>
      <DocSection title="Escala">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Los componentes tipográficos de Caeher UI, definidos en <InlineCode>src/components/caeher/typography.tsx</InlineCode>,
          combinan una etiqueta semántica con los tamaños, interlineados y tracking del sistema.
        </p>
        <div className="grid gap-3">
          <div className="grid gap-3 rounded-md border border-border-card p-4 sm:grid-cols-[minmax(8rem,0.35fr)_1fr] sm:items-center">
            <span className="font-mono text-xs text-text-dim">H1 · 44–76 px / 1.08 · fluido</span>
            <H1>Construyo herramientas</H1>
          </div>
          <div className="grid gap-3 rounded-md border border-border-card p-4 sm:grid-cols-[minmax(8rem,0.35fr)_1fr] sm:items-center">
            <span className="font-mono text-xs text-text-dim">H2 · 32 / 37 px</span>
            <H2>De lo que pienso a lo que construyo</H2>
          </div>
          <div className="grid gap-3 rounded-md border border-border-card p-4 sm:grid-cols-[minmax(8rem,0.35fr)_1fr] sm:items-center">
            <span className="font-mono text-xs text-text-dim">H3 · 23 / 34.5 px</span>
            <H3>Proyectos seleccionados</H3>
          </div>
          <div className="grid gap-3 rounded-md border border-border-card p-4 sm:grid-cols-[minmax(8rem,0.35fr)_1fr] sm:items-center">
            <span className="font-mono text-xs text-text-dim">H4 · 20 / 30 px</span>
            <H4>Stack y herramientas</H4>
          </div>
          <div className="grid gap-3 rounded-md border border-border-card p-4 sm:grid-cols-[minmax(8rem,0.35fr)_1fr] sm:items-center">
            <span className="font-mono text-xs text-text-dim">Lead · 25 / 35 px</span>
            <Lead>Diseño y desarrollo aplicaciones web.</Lead>
          </div>
          <div className="grid gap-3 rounded-md border border-border-card p-4 sm:grid-cols-[minmax(8rem,0.35fr)_1fr] sm:items-center">
            <span className="font-mono text-xs text-text-dim">P · 16 / 25.6 px</span>
            <P>Texto de lectura con interlineado amplio para facilitar la lectura prolongada.</P>
          </div>
          <div className="grid gap-3 rounded-md border border-border-card p-4 sm:grid-cols-[minmax(8rem,0.35fr)_1fr] sm:items-center">
            <span className="font-mono text-xs text-text-dim">Muted · 14 / 22.4 px</span>
            <Muted>Texto secundario para contexto de menor énfasis.</Muted>
          </div>
          <div className="grid gap-3 rounded-md border border-border-card p-4 sm:grid-cols-[minmax(8rem,0.35fr)_1fr] sm:items-center">
            <span className="font-mono text-xs text-text-dim">Small · 13 / 20 px</span>
            <Small>Notas y metadatos de tamaño compacto.</Small>
          </div>
        </div>
        <div className="grid gap-2 rounded-md border border-border-card p-4">
          <span className="font-mono text-xs text-text-dim">InlineCode · 13 px</span>
          <P>Usa <InlineCode>InlineCode</InlineCode> para nombrar APIs dentro de un párrafo.</P>
        </div>
        <Blockquote className="my-2">La escala mantiene jerarquía sin competir con el contenido.</Blockquote>
        <List>
          <li>Los encabezados mantienen su nivel semántico.</li>
          <li>El color secundario conserva contraste con el fondo.</li>
        </List>
      </DocSection>
      <DocSection title="Familias tipográficas">
        <p className="max-w-2xl text-sm text-muted-foreground">
          <code className="font-mono">font-sans</code> usa Arial y Helvetica como fuentes de interfaz; <code className="font-mono">font-mono</code>
          usa la fuente monoespaciada del sistema para código, tokens y metadatos.
        </p>
        <CodeBlock lang="css">{`--font-sans: Arial, Helvetica, sans-serif;\n--font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`}</CodeBlock>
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
  colors: Colors,
  typography: Typography,
  changelog: Changelog,
}
