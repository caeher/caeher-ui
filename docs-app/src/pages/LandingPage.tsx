import * as React from "react"
import { Link } from "react-router"
import {
  AccessibilityIcon,
  ArrowRightIcon,
  BookOpenIcon,
  LayoutTemplateIcon,
  MoonStarIcon,
  MousePointer2Icon,
  PaletteIcon,
  SparklesIcon,
} from "lucide-react"
import {
  Badge,
  BentoCard,
  BentoGrid,
  Button,
  Eyebrow,
  FeatureGrid,
  HeroAnnouncement,
  HeroSection,
  Input,
  Label,
  MarketingFooter,
  MarketingHeading,
  Marquee,
  NoiseOverlay,
  Particles,
  RetroGrid,
  Reveal,
  Skeleton,
  Switch,
  WaveBackground,
  Wordmark,
  textShape,
} from "../../../src"
import pkg from "../../../package.json"
import { GitHubIcon } from "../components/BrandIcons"
import { CodeBlock } from "../components/CodeBlock"
import { CopyPageButton } from "../components/CopyPageButton"
import { HeroPreview } from "../components/landing/HeroPreview"
import { InstallCommand } from "../components/landing/InstallCommand"
import { BLOCK_GROUPS, BLOCKS } from "../lib/blocks"
import { COMPONENT_PAGES } from "../lib/registry"
import { SITE_LINKS, withBase } from "../lib/site-links"
import { usePrefersReducedMotion } from "../lib/use-reduced-motion"

/** Los demos (recharts, tabla, IA…) van en un chunk aparte para no bloquear el hero. */
const Showcase = React.lazy(() => import("../components/landing/Showcase").then((m) => ({ default: m.Showcase })))

/** Anuncio opcional sobre el hero. `null` lo oculta. */
const ANNOUNCEMENT: { label: string; text: string; to: string } | null = {
  label: `v${pkg.version}`,
  text: "Bloques de marketing, aplicación y comercio",
  to: "/blocks",
}

/* ───────────── Utilidades de maquetación ───────────── */

/** Sección de la landing: contenedor de consulta y entrada animada (salvo movimiento reducido). */
function Section({ id, className, children }: { id: string; className?: string; children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion()
  return (
    <section aria-labelledby={id} className="@container mx-auto w-full max-w-6xl">
      {reduced ? (
        <div className={className}>{children}</div>
      ) : (
        <Reveal onView className={className}>
          {children}
        </Reveal>
      )}
    </section>
  )
}

/* ───────────── Hero ───────────── */

function Hero() {
  return (
    <HeroSection
      id="hero"
      aria-labelledby="hero-title"
      spacing="compact"
      className="relative bg-transparent [&>div]:px-0"
      announcement={
        ANNOUNCEMENT && (
          <HeroAnnouncement href={withBase(ANNOUNCEMENT.to)} label={ANNOUNCEMENT.label} className="max-w-full">
            <span className="truncate">{ANNOUNCEMENT.text}</span>
            <ArrowRightIcon aria-hidden className="size-3.5 shrink-0" />
          </HeroAnnouncement>
        )
      }
      title={
        <span id="hero-title">
          Componentes con oficio, <span className="text-text-soft">listos para producción.</span>
        </span>
      }
      description={
        <>
          Caeher UI es el design system de Caeher sobre shadcn/ui: React 19, Tailwind CSS v4, un tema oscuro cálido con acento dorado y
          componentes de formulario, datos, IA, marketing y comercio. Copia, compón y publica.
        </>
      }
      actions={
        <>
          <Button asChild size="lg">
            <Link to="/docs/introduction">
              Empezar
              <ArrowRightIcon aria-hidden />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={SITE_LINKS.repo} target="_blank" rel="noreferrer">
              <GitHubIcon className="size-4" />
              Ver en GitHub
            </a>
          </Button>
          <CopyPageButton />
          <div className="basis-full pt-2">
            <InstallCommand command={`npm i ${pkg.name}`} />
          </div>
        </>
      }
      footnote="MIT · React 19 · Tailwind CSS v4 · Radix y Base UI"
      media={<HeroPreview />}
    />
  )
}

/**
 * Superficie a todo el ancho de la ventana con ondas doradas y grano, detrás del hero y las cifras.
 * Sale del contenedor del layout con márgenes negativos; el layout recorta el desborde horizontal.
 */
function HeroSurface({ children }: { children: React.ReactNode }) {
  return (
    <div className="fx-surface relative ml-[calc(50%-50vw)] w-screen overflow-hidden border-b border-border-card">
      <WaveBackground colors="caeher" edges="bottom" intensity={0.45} speed={0.1} />
      <NoiseOverlay layer="under" opacity={0.08} />
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 pt-4 pb-16 sm:px-6 sm:pt-8">{children}</div>
    </div>
  )
}

const MARQUEE_ITEMS = [
  "DataTable",
  "Campos accesibles",
  "Interfaces de IA",
  "Marketing",
  "Comercio",
  "UI Blocks",
  "Efectos",
  "Tema oscuro cálido",
  "EventCalendar",
  "Skill para agentes",
].map((label) => (
  <span key={label} className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.7px] text-text-soft uppercase">
    <span aria-hidden className="inline-block size-1.5 bg-ring" />
    {label}
  </span>
))

/** Cinta de prestaciones a todo el ancho, bajo el hero. */
function FeatureMarquee() {
  return (
    <div className="ml-[calc(50%-50vw)] w-screen border-b border-border-card bg-card/60 py-4">
      <Marquee items={MARQUEE_ITEMS} speed={40} gap={48} aria-label="Prestaciones de Caeher UI" />
    </div>
  )
}

/* ───────────── Cifras ───────────── */

function Stats() {
  const stats = [
    { value: COMPONENT_PAGES.length, label: "componentes documentados" },
    { value: BLOCKS.length, label: "bloques listos para copiar" },
    { value: BLOCK_GROUPS.length, label: "familias de bloques" },
    { value: "AA", label: "contraste WCAG comprobado" },
  ]
  return (
    <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-border-card bg-border-card md:grid-cols-4">
      {stats.map(({ value, label }) => (
        <div key={label} className="flex flex-col-reverse gap-1.5 bg-card/85 px-5 py-5 backdrop-blur-sm">
          <dt className="font-mono text-[11px] tracking-[0.7px] text-text-dim uppercase">{label}</dt>
          <dd className="tabular text-3xl text-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/* ───────────── Principios ───────────── */

const PRINCIPLES = [
  {
    icon: <MoonStarIcon />,
    title: "Oscuro y cálido",
    description: "Neutros tostados, tipografía de tracking cerrado y un único acento dorado para lo que importa. Sobrio por diseño.",
    href: withBase("/docs/colors"),
    linkLabel: "Paleta y tokens",
  },
  {
    icon: <AccessibilityIcon />,
    title: "Accesible por defecto",
    description: "Primitivas de Radix, foco siempre visible y etiquetas, ayudas y errores enlazados por ARIA en cada campo.",
    href: withBase("/docs/forms"),
    linkLabel: "Formularios accesibles",
  },
  {
    icon: <PaletteIcon />,
    title: "Tokens semánticos",
    description: "Un solo archivo de variables CSS para colores, radios y tipografía. Cambia el tema entero sin tocar componentes.",
    href: withBase("/docs/theming"),
    linkLabel: "Personalizar el tema",
  },
]

function Principles() {
  return (
    <Section id="principles-title" className="grid gap-10">
      <MarketingHeading
        eyebrow="Principios"
        title={<span id="principles-title">Pensado para interfaces con carácter</span>}
        description="Patrones componibles de shadcn/ui con una identidad propia: la interfaz se aparta y el contenido queda al frente."
      />
      <FeatureGrid items={PRINCIPLES} columns={3} variant="plain" />
    </Section>
  )
}

/* ───────────── Qué incluye (bento) ───────────── */

const SWATCHES = [
  ["bg-primary", "primary"],
  ["bg-ring", "gold"],
  ["bg-success", "success"],
  ["bg-warning", "warning"],
  ["bg-info", "info"],
  ["bg-destructive", "destructive"],
] as const

const BARS = [38, 52, 44, 66, 58, 74, 69, 88]

function CardLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="group/link mt-2 inline-flex w-fit items-center gap-1 text-sm text-brand-foreground no-underline underline-offset-4 hover:underline">
      {children}
      <ArrowRightIcon aria-hidden className="size-3.5 transition-transform group-hover/link:translate-x-0.5" />
    </Link>
  )
}

function Capabilities() {
  return (
    <Section id="capabilities-title" className="grid gap-10">
      <MarketingHeading
        eyebrow="Qué incluye"
        title={<span id="capabilities-title">De la primitiva a la página completa</span>}
        description="Todo shadcn/ui con la identidad Caeher, campos de formulario completos, datos, IA, marketing, comercio y efectos."
      />
      <BentoGrid>
        <BentoCard
          span={4}
          eyebrow="Componentes"
          title={`${COMPONENT_PAGES.length} componentes con ejemplos y props`}
          description="Botones, tablas, diálogos, campos con validación, Stepper, Timeline y más. Cada uno con demo en vivo y API."
          media={
            <div aria-hidden className="pointer-events-none flex h-full flex-wrap content-center items-center justify-center gap-3 p-6">
              <Button size="sm" tabIndex={-1}>Publicar</Button>
              <Button size="sm" variant="outline" tabIndex={-1}>
                Cancelar
              </Button>
              <Badge variant="gold">Nuevo</Badge>
              <Badge variant="mono">v{pkg.version}</Badge>
              <span className="flex items-center gap-2 text-sm text-text-soft">
                <Switch defaultChecked tabIndex={-1} /> Avisos
              </span>
              <Input className="w-48" placeholder="Buscar proyecto…" tabIndex={-1} readOnly />
            </div>
          }
        >
          <CardLink to="/components">Explorar componentes</CardLink>
        </BentoCard>
        <BentoCard
          span={2}
          eyebrow="Tema"
          title="Oscuro con acento dorado"
          description="Paleta semántica en variables CSS, cifras tabulares y grano opcional."
          media={
            <div aria-hidden className="grid h-full grid-cols-3 gap-2 p-6">
              {SWATCHES.map(([bg, name]) => (
                <div key={name} className="grid content-end gap-1">
                  <span className={`h-9 rounded-md ${bg}`} />
                  <span className="font-mono text-[10px] text-text-dim">{name}</span>
                </div>
              ))}
            </div>
          }
        >
          <CardLink to="/docs/colors">Ver colores</CardLink>
        </BentoCard>
        <BentoCard
          span={2}
          eyebrow="Formularios"
          title="Campos completos"
          description="Etiqueta, ayuda y error ya enlazados, listos para validar."
          media={
            <div aria-hidden className="grid h-full content-center gap-1.5 p-6">
              <Label>Correo</Label>
              <Input defaultValue="ana.rivas@" aria-invalid tabIndex={-1} readOnly />
              <span className="text-xs text-destructive">Introduce un correo completo.</span>
            </div>
          }
        >
          <CardLink to="/docs/forms">Guía de formularios</CardLink>
        </BentoCard>
        <BentoCard
          span={2}
          eyebrow="Datos"
          title="Tablas y gráficas"
          description="DataTable con TanStack, StatCard y gráficas recharts con el tema."
          media={
            <div aria-hidden className="flex h-full items-end gap-1.5 px-6 pt-6">
              {BARS.map((h, i) => (
                <span key={i} className={`flex-1 rounded-t-sm ${i === BARS.length - 1 ? "bg-ring" : "bg-border-strong"}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          }
        >
          <CardLink to="/components/data-table">DataTable</CardLink>
        </BentoCard>
        <BentoCard
          span={2}
          eyebrow="IA"
          title="Interfaces de IA"
          description="Conversación, streaming en Markdown, herramientas y fuentes, sin atarte a un SDK."
          media={
            <div aria-hidden className="grid h-full content-center gap-2 p-6 text-[13px]">
              <span className="ml-auto max-w-[80%] rounded-lg bg-secondary px-3 py-1.5 text-foreground">Resume las entregas de hoy</span>
              <span className="flex max-w-[85%] items-start gap-2 rounded-lg border border-border-card bg-card px-3 py-1.5 text-text-soft">
                <SparklesIcon className="mt-0.5 size-3.5 shrink-0 text-ring" />
                Hay 12 entregas; 3 esperan revisión.
              </span>
            </div>
          }
        >
          <CardLink to="/components/ai-conversation">Componentes de IA</CardLink>
        </BentoCard>
      </BentoGrid>
    </Section>
  )
}

/* ───────────── Empezar en tres pasos ───────────── */

const USAGE_SNIPPET = `import "${pkg.name}/styles.css"
import { Badge, Button, Card, CardHeader, CardTitle } from "${pkg.name}"

export function Entrega() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Lanzamiento v2</CardTitle>
        <Badge variant="gold">nuevo</Badge>
      </CardHeader>
      <Button>Publicar</Button>
    </Card>
  )
}`

const STEPS = [
  { title: "Instala el paquete", text: "Un solo paquete con React 19 y Tailwind CSS v4 como base." },
  { title: "Importa los estilos", text: "styles.css trae el tema compilado; o usa theme.css con tu propio Tailwind." },
  { title: "Compón tu interfaz", text: "Importa los componentes y combina bloques ya resueltos." },
]

function QuickStart() {
  return (
    <Section id="quickstart-title" className="grid items-start gap-10 lg:grid-cols-[2fr_3fr]">
      <div className="grid gap-8">
        <MarketingHeading
          eyebrow="Empezar"
          title={<span id="quickstart-title">En producción en tres pasos</span>}
          description="Sin generadores ni copiar archivos: un import y el tema completo funciona."
        />
        <ol className="grid gap-5">
          {STEPS.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-3 border-t border-border-card pt-4">
              <span className="font-mono text-xs text-ring">{String(i + 1).padStart(2, "0")}</span>
              <span className="grid gap-0.5">
                <span className="text-sm text-foreground">{step.title}</span>
                <span className="text-sm text-text-soft">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>
        <Button asChild variant="outline" className="w-fit">
          <Link to="/docs/installation">
            <BookOpenIcon aria-hidden />
            Guía de instalación
          </Link>
        </Button>
      </div>
      <div className="grid min-w-0 gap-3">
        <CodeBlock lang="bash">{`npm i ${pkg.name}`}</CodeBlock>
        <CodeBlock lang="tsx">{USAGE_SNIPPET}</CodeBlock>
      </div>
    </Section>
  )
}

/* ───────────── Ejemplos en vivo ───────────── */

function ShowcaseFallback() {
  return (
    <div role="status" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-busy="true" aria-label="Cargando ejemplos">
      {[320, 420, 360].map((h, i) => (
        <Skeleton key={i} className="w-full rounded-xl" style={{ height: h }} />
      ))}
    </div>
  )
}

function LiveExamples() {
  return (
    <section aria-labelledby="showcase-title" className="@container mx-auto grid w-full max-w-6xl grid-cols-1 gap-8">
      <MarketingHeading
        align="center"
        eyebrow="En vivo"
        title={<span id="showcase-title">Ejemplos que puedes tocar</span>}
        description="No son capturas: son los componentes de la librería, funcionando en esta página."
      />
      <React.Suspense fallback={<ShowcaseFallback />}>
        <Showcase />
      </React.Suspense>
    </section>
  )
}

/* ───────────── UI Blocks ───────────── */

function BlocksTeaser() {
  const counts = new Map<string, number>()
  for (const block of BLOCKS) counts.set(block.group, (counts.get(block.group) ?? 0) + 1)
  return (
    <Section id="blocks-title" className="grid gap-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <MarketingHeading
          eyebrow="UI Blocks"
          title={<span id="blocks-title">{BLOCKS.length} bloques para no empezar de cero</span>}
          description="Páginas de marketing, piezas de aplicación, tienda y pantallas completas. Copia el código y adáptalo."
        />
        <Button asChild variant="outline">
          <Link to="/blocks">
            <LayoutTemplateIcon aria-hidden />
            Ver todos los bloques
          </Link>
        </Button>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {BLOCK_GROUPS.map((group, index) => (
          <li key={group.slug}>
            <Link
              to={`/blocks/${group.slug}`}
              className="group/group flex h-full items-start justify-between gap-4 rounded-lg border border-border-card bg-card px-5 py-4 no-underline transition-colors duration-200 hover:border-input hover:bg-muted"
            >
              <span className="grid gap-1">
                <span className="font-mono text-[11px] text-text-dim">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-lg tracking-[-0.4px] text-foreground">{group.title}</span>
                <span className="text-sm text-text-soft">{group.description}</span>
              </span>
              <span className="tabular mt-0.5 shrink-0 text-xs text-text-dim group-hover/group:text-ring">{counts.get(group.slug) ?? 0}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* ───────────── Llamada final y pie ───────────── */

/** Figura de las partículas: se crea una vez, fuera del render. */
const PARTICLE_SHAPE = textShape("ce_")

function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="@container mx-auto w-full max-w-6xl">
      <div className="fx-surface relative grid items-center gap-8 overflow-hidden rounded-xl border border-brand-muted bg-surface-editor p-6 @3xl:grid-cols-2 @3xl:p-12">
        <RetroGrid opacity={0.16} cellSize={48} color="var(--ring)" />
        <NoiseOverlay layer="under" opacity={0.06} />
        <div className="grid gap-4">
          <Eyebrow dot>Código abierto · MIT</Eyebrow>
          <h2 id="cta-title" className="text-3xl leading-[1.16] font-normal tracking-[-0.05em] text-balance @2xl:text-4xl">
            Construye tu próxima interfaz con <span className="text-ring">Caeher UI</span>
          </h2>
          <p className="leading-relaxed text-pretty text-text-soft">
            Instala el paquete y tendrás el sistema completo en minutos: tokens, componentes, bloques y efectos como los de esta página.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/docs/introduction">
                Leer la documentación
                <ArrowRightIcon aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={SITE_LINKS.repo} target="_blank" rel="noreferrer">
                <GitHubIcon className="size-4" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-lg border border-border-card bg-background/70 backdrop-blur-sm">
          <div className="flex items-center justify-between border-b border-border-card px-4 py-2.5">
            <span aria-hidden className="flex gap-[7px]">
              <i className="size-[9px] rounded-full bg-border-strong" />
              <i className="size-[9px] rounded-full bg-border-strong" />
              <i className="size-[9px] rounded-full bg-ring" />
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.7px] text-text-dim uppercase">
              <MousePointer2Icon aria-hidden className="size-3" />
              Pasa el cursor
            </span>
          </div>
          <Particles
            shape={PARTICLE_SHAPE}
            count={2200}
            color="var(--foreground)"
            accentColor="var(--ring)"
            role="img"
            aria-label="El monograma ce_ formado por partículas"
            className="h-64 w-full @3xl:h-72"
          />
        </div>
      </div>
    </section>
  )
}

const FOOTER_COLUMNS = [
  {
    title: "Documentación",
    links: [
      { label: "Introducción", href: withBase("/docs/introduction") },
      { label: "Instalación", href: withBase("/docs/installation") },
      { label: "Tema", href: withBase("/docs/theming") },
      { label: "Formularios", href: withBase("/docs/forms") },
    ],
  },
  {
    title: "Explorar",
    links: [
      { label: "Componentes", href: withBase("/components") },
      { label: "UI Blocks", href: withBase("/blocks") },
      { label: "Colores", href: withBase("/docs/colors") },
      { label: "Skill para agentes", href: withBase("/docs/skill") },
    ],
  },
  {
    title: "Proyecto",
    links: [
      { label: "Changelog", href: withBase("/docs/changelog") },
      { label: "GitHub", href: SITE_LINKS.repo },
      { label: "npm", href: SITE_LINKS.npm },
      { label: "Reportar un problema", href: SITE_LINKS.issues },
    ],
  },
]

function LandingFooter() {
  return (
    <div className="fx-surface relative mx-auto w-full max-w-6xl overflow-hidden rounded-xl border border-border-card bg-card/60">
      <WaveBackground colors="caeher" edges="bottom" intensity={0.25} speed={0.08} bands={2} />
      <MarketingFooter
        className="border-t-0 bg-transparent"
        brand={<Wordmark href={withBase("/")} name="Caeher UI" logo />}
        description="Componentes React del design system Caeher, sobre shadcn/ui y Tailwind CSS v4."
        columns={FOOTER_COLUMNS}
        bottom={
          <>
            <span>Licencia MIT · v{pkg.version}</span>
            <span>Hecho con Caeher UI</span>
          </>
        }
      />
    </div>
  )
}

/* ───────────── Página ───────────── */

export function LandingPage() {
  const reduced = usePrefersReducedMotion()
  const hero = <Hero />
  return (
    <div className="grid grid-cols-1 gap-20 pb-6 sm:gap-28">
      {/* Grano fino sobre toda la landing, como textura de papel. */}
      <NoiseOverlay fixed opacity={0.035} />
      <div className="grid">
        <HeroSurface>
          {reduced ? hero : <Reveal>{hero}</Reveal>}
          <Stats />
        </HeroSurface>
        <FeatureMarquee />
      </div>
      <Principles />
      <Capabilities />
      <QuickStart />
      <LiveExamples />
      <BlocksTeaser />
      <FinalCta />
      <LandingFooter />
    </div>
  )
}
