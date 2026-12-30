import * as React from "react"
import { Link } from "react-router"
import { Badge, Button, Blockquote, H1, H2, H3, H4, InlineCode, Lead, List, Muted, P, Small } from "../../../src"
import changelog from "../../../CHANGELOG.md?raw"
import skillMd from "../../../skills/caeher-ui/SKILL.md?raw"
import themeCss from "../../../src/styles/theme.css?raw"
import pkg from "../../../package.json"
import { CodeBlock } from "../components/CodeBlock"
import { DocSection } from "../components/DocSection"
import { Markdown } from "../components/Markdown"
import { PackageManagerCommand } from "../components/PackageManagerCommand"
import { CopyButton } from "../components/CopyButton"
import { DOCS_SECTIONS } from "../lib/registry"
import { SITE_LINKS } from "../lib/site-links"

const installSnippet = `npm i @caeher/ui`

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
@import "tw-animate-css";
@import "@caeher/ui/theme.css";
@source "../node_modules/@caeher/ui/dist";`

const viteSnippet = `import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@caeher/ui/styles.css"
import App from "./App"

createRoot(document.getElementById("root")!).render(
  <StrictMode><App /></StrictMode>,
)`

const nextLayoutSnippet = `import type { ReactNode } from "react"
import "@caeher/ui/styles.css"

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}`

const nextPageSnippet = `import { Button } from "@caeher/ui"

export default function Page() {
  return <Button>Continuar</Button>
}`

const formsSnippet = `import { Button, SelectField, TextField } from "@caeher/ui"

export function ProfileForm() {
  return (
    <form className="grid max-w-sm gap-4">
      <TextField label="Correo" type="email" hint="Te enviaremos la confirmación" required />
      <SelectField
        label="País"
        options={[{ value: "sv", label: "El Salvador" }]}
      />
      <Button type="submit">Guardar</Button>
    </form>
  )
}`

const customFieldSnippet = `const field = useFieldControl(props)

return (
  <FieldFrame {...field.frame} labelFor={field.id}>
    <MiControl {...field.control} />
  </FieldFrame>
)`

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
          <code className="font-mono">@caeher/ui</code> es la librería de componentes React del design system Caeher. Reúne
          controles accesibles, campos de formulario completos, componentes de datos, piezas para portafolios e interfaces
          conversacionales de IA bajo un tema visual común.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="mono">v{pkg.version}</Badge>
          <Badge variant="mono">React 19</Badge>
          <Badge variant="outline">Tailwind v4</Badge>
        </div>
      </DocSection>
      <DocSection title="Principios">
        <ul className="grid max-w-2xl list-disc gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          <li>Parte de los patrones componibles de shadcn/ui y los adapta al design system Caeher.</li>
          <li>Se apoya en primitivas accesibles de Radix; algunos componentes usan Base UI cuando se indica en su guía.</li>
          <li>Usa Tailwind CSS v4 y tokens CSS semánticos para mantener estilos y tema consistentes.</li>
          <li>Expone componentes React que puedes combinar, tematizar y ampliar según la interfaz.</li>
        </ul>
      </DocSection>
      <DocSection title="Cuándo usarla">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Úsala cuando tu aplicación React necesite componentes listos para producción con una apariencia Caeher coherente,
          campos de formulario con accesibilidad integrada o patrones de interfaz que quieras reutilizar y componer. Consulta
          el catálogo para revisar cada componente y su API antes de incorporarlo.
        </p>
      </DocSection>
      <DocSection title="Cómo está organizada">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          La documentación tiene tres secciones, siempre a mano en la cabecera. Cada una muestra solo su propia navegación.
        </p>
        <ul className="grid gap-3 sm:grid-cols-3">
          {DOCS_SECTIONS.map((section) => (
            <li key={section.id}>
              <Link
                to={section.path}
                className="grid h-full content-start gap-1 rounded-lg border border-border-card p-4 no-underline transition-colors hover:bg-muted/40"
              >
                <span className="text-sm text-foreground">{section.title}</span>
                <span className="text-xs leading-relaxed text-muted-foreground">{section.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </DocSection>
      <DocSection title="Siguientes pasos">
        <div className="flex flex-wrap gap-3">
          <Button asChild size="sm">
            <Link to="/docs/installation">Instalación</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/docs/forms">Formularios</Link>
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
      <DocSection title="Requisitos">
        <ul className="grid max-w-2xl list-disc gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          <li>React 19 y react-dom 19 son requisitos del paquete.</li>
          <li>Tailwind CSS v4 se necesita si integras el tema con <code className="font-mono">theme.css</code>.</li>
          <li>Si prefieres usar la hoja precompilada <code className="font-mono">styles.css</code>, tu app no necesita Tailwind.</li>
        </ul>
      </DocSection>
      <DocSection title="Instalar el paquete">
        <PackageManagerCommand command={installSnippet} />
        <p className="max-w-2xl text-sm text-muted-foreground">
          En una app React existente, confirma que <code className="font-mono">react</code> y <code className="font-mono">react-dom</code>
          estén en la versión 19.
        </p>
      </DocSection>
      <DocSection title="Uso rápido (sin Tailwind)">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Importa la hoja de estilos precompilada una vez en la raíz de tu app.
        </p>
        <CodeBlock>{quickSnippet}</CodeBlock>
      </DocSection>
      <DocSection title="Con Tailwind v4">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Si tu app ya usa Tailwind v4, importa sus estilos y el tema de Caeher en tu hoja global. La regla
          <code className="font-mono"> @source</code> incluye las clases de los componentes al escanear el paquete.
        </p>
        <CodeBlock lang="css">{tailwindSnippet}</CodeBlock>
      </DocSection>
      <DocSection title="Guía para Vite">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Entra por el archivo principal de React e importa <code className="font-mono">styles.css</code> una sola vez. Luego
          importa los componentes que uses desde <code className="font-mono">@caeher/ui</code>.
        </p>
        <CodeBlock label="src/main.tsx">{viteSnippet}</CodeBlock>
      </DocSection>
      <DocSection title="Guía para Next.js">
        <p className="max-w-2xl text-sm text-muted-foreground">
          En App Router, carga <code className="font-mono">styles.css</code> desde el layout raíz. Los componentes se importan
          desde <code className="font-mono">@caeher/ui</code> en tus páginas o componentes.
        </p>
        <CodeBlock label="app/layout.tsx">{nextLayoutSnippet}</CodeBlock>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Después puedes importar componentes en tus páginas del App Router.
        </p>
        <CodeBlock label="app/page.tsx">{nextPageSnippet}</CodeBlock>
      </DocSection>
    </>
  )
}

function Forms() {
  return (
    <>
      <DocSection title="Campos listos para usar">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Los componentes <code className="font-mono">*Field</code> reúnen etiqueta, control, ayuda y error. Cada parte se
          muestra cuando recibe contenido válido: cadenas vacías o en blanco, <code className="font-mono">null</code>,
          <code className="font-mono"> false</code> y arreglos vacíos se omiten. Si hay un error, la ayuda se oculta.
        </p>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Un error con mensaje marca el control como inválido y se asocia con él mediante atributos ARIA. Usa
          <code className="font-mono">{'error={true}'}</code> para marcarlo como inválido sin mostrar un mensaje.
        </p>
        <CodeBlock>{formsSnippet}</CodeBlock>
      </DocSection>
      <DocSection title="Props compartidas">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          La mayoría de los campos acepta <code className="font-mono">label</code>, <code className="font-mono">hint</code>,
          <code className="font-mono"> error</code>, <code className="font-mono">required</code>,
          <code className="font-mono"> disabled</code>, <code className="font-mono">id</code> y
          <code className="font-mono">orientation</code> (<code className="font-mono">"col"</code> o
          <code className="font-mono"> "row"</code>). <code className="font-mono">labelWidth</code> se aplica a la orientación
          <code className="font-mono"> row</code>; <code className="font-mono">fieldClassName</code> apunta al contenedor y
          <code className="font-mono"> className</code> al control.
        </p>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          La librería configura <code className="font-mono">aria-invalid</code>, <code className="font-mono">aria-describedby</code>,
          <code className="font-mono"> aria-required</code> e ids automáticos para relacionar etiquetas, ayuda, errores y control.
        </p>
      </DocSection>
      <DocSection title="Catálogo de campos">
        <ul className="grid max-w-2xl list-disc gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          <li>Texto: TextField, EmailField, UrlField, PhoneField, TimeField, DateTimeField, SearchField, PasswordField y TextareaField.</li>
          <li>Números y selección: NumberField, SelectField, ComboboxField, MultiSelectField, CheckboxField, CheckboxGroupField, RadioGroupField, SwitchField y ToggleGroupField.</li>
          <li>Otros controles: SliderField, RatingField, DateField, DateRangeField, OTPField, FileField, ColorField y TagsField.</li>
        </ul>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <Link className="text-ring underline-offset-2 hover:underline" to="/components/text-field">TextField</Link>
          <Link className="text-ring underline-offset-2 hover:underline" to="/components/select-field">SelectField</Link>
          <Link className="text-ring underline-offset-2 hover:underline" to="/components/field">Field</Link>
        </div>
      </DocSection>
      <DocSection title="Controles personalizados">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Para conservar el mismo comportamiento de accesibilidad con un control propio, combínalo con
          <code className="font-mono"> FieldFrame</code> y <code className="font-mono">useFieldControl</code>.
        </p>
        <CodeBlock>{customFieldSnippet}</CodeBlock>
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

function Skill() {
  return (
    <>
      <DocSection title="Qué es">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          La skill de Caeher UI es un paquete de instrucciones (<code className="font-mono">SKILL.md</code> y referencias) que
          enseña a agentes de IA como Claude Code a instalar la librería, importar desde <code className="font-mono">@caeher/ui</code>,
          elegir los componentes existentes y usar los campos <code className="font-mono">*Field</code> y los tokens del tema.
        </p>
      </DocSection>
      <DocSection title="Instalar la skill">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Ejecuta el comando en la raíz de tu repositorio. Copia la skill en <code className="font-mono">skills/caeher-ui</code>.
        </p>
        <PackageManagerCommand command="npx @caeher/ui skill" />
        <p className="max-w-2xl text-sm text-muted-foreground">
          Usa <code className="font-mono">--dir</code> para elegir otra carpeta (por ejemplo la que lee Claude Code) y
          <code className="font-mono"> --force</code> para actualizarla tras subir de versión.
        </p>
        <CodeBlock lang="bash">{`npx @caeher/ui skill --dir .claude/skills/caeher-ui\nnpx @caeher/ui skill --force`}</CodeBlock>
      </DocSection>
      <DocSection title="Contenido">
        <ul className="grid max-w-2xl list-disc gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          <li><code className="font-mono">SKILL.md</code>: reglas de uso, instalación, variantes y patrones (formularios, tablas, IA, tema).</li>
          <li><code className="font-mono">references/components.md</code>: catálogo de todos los componentes exportados.</li>
        </ul>
        <CodeBlock lang="bash" label="skills/caeher-ui/SKILL.md">{skillMd}</CodeBlock>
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
  forms: Forms,
  theming: Theming,
  colors: Colors,
  typography: Typography,
  skill: Skill,
  changelog: Changelog,
}
