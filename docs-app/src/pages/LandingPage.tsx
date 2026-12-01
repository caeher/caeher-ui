import * as React from "react"
import { Link } from "react-router"
import { ArrowRightIcon } from "lucide-react"
import { Button, Reveal, Skeleton } from "../../../src"
import pkg from "../../../package.json"
import { GitHubIcon } from "../components/BrandIcons"
import { CopyPageButton } from "../components/CopyPageButton"
import { InstallCommand } from "../components/landing/InstallCommand"
import { SITE_LINKS } from "../lib/site-links"
import { usePrefersReducedMotion } from "../lib/use-reduced-motion"

/** Los demos (recharts, tabla, IA…) van en un chunk aparte para no bloquear el hero. */
const Showcase = React.lazy(() => import("../components/landing/Showcase").then((m) => ({ default: m.Showcase })))

/** Anuncio opcional sobre el hero. `null` lo oculta. */
const ANNOUNCEMENT: { label: string; text: string; to: string } | null = {
  label: "Nuevo",
  text: `v${pkg.version}: componentes de IA, campos y tablas de datos`,
  to: "/docs/changelog",
}

function AnnouncementBanner({ label, text, to }: NonNullable<typeof ANNOUNCEMENT>) {
  return (
    <Link
      to={to}
      className="group inline-flex max-w-full items-center gap-2 rounded-full border border-border-card bg-card py-1 pr-3 pl-1 text-xs text-muted-foreground no-underline transition-colors hover:border-border hover:text-foreground"
    >
      <span className="rounded-full bg-primary px-2 py-0.5 font-medium text-primary-foreground">{label}</span>
      <span className="truncate">{text}</span>
      <ArrowRightIcon aria-hidden className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
    </Link>
  )
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto grid max-w-3xl justify-items-center gap-6 text-center">
      {ANNOUNCEMENT && <AnnouncementBanner {...ANNOUNCEMENT} />}
      <h1 id="hero-title" className="text-4xl font-semibold tracking-[var(--tracking-display)] text-balance text-foreground sm:text-6xl">
        Componentes React listos para producción.
      </h1>
      <p className="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
        El design system Caeher sobre shadcn/ui: React 19, Tailwind v4, tema oscuro y componentes de formulario, datos e
        IA. Copia, compón y publica.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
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
      </div>
      <InstallCommand command={`npm i ${pkg.name}`} />
    </section>
  )
}

function ShowcaseFallback() {
  return (
    <div role="status" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-busy="true" aria-label="Cargando ejemplos">
      {[320, 420, 360].map((h, i) => (
        <Skeleton key={i} className="w-full rounded-xl" style={{ height: h }} />
      ))}
    </div>
  )
}

export function LandingPage() {
  const reduced = usePrefersReducedMotion()
  const hero = <Hero />
  return (
    <div className="grid gap-16 py-14 sm:py-20">
      {reduced ? hero : <Reveal>{hero}</Reveal>}
      <section aria-labelledby="showcase-title" className="grid gap-6">
        <h2 id="showcase-title" className="sr-only">
          Ejemplos en vivo
        </h2>
        <React.Suspense fallback={<ShowcaseFallback />}>
          <Showcase />
        </React.Suspense>
      </section>
    </div>
  )
}
