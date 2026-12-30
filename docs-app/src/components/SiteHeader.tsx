import type * as React from "react"
import { Menu, Monitor, Moon, Search, Sun } from "lucide-react"
import { Link } from "react-router"
import { Badge, Button, Kbd, KbdGroup, Logo, NavBar, Tooltip, TooltipContent, TooltipTrigger } from "../../../src"
import pkg from "../../../package.json"
import { docPath } from "../lib/registry"
import { SITE_LINKS } from "../lib/site-links"
import { useTheme } from "../lib/theme"
import { GitHubIcon, NpmIcon } from "./BrandIcons"
import { isApplePlatform } from "./SearchDialog"
import { SectionLinks } from "./SectionLinks"

type SiteHeaderProps = {
  onOpenMenu: () => void
  onOpenSearch: () => void
}

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button asChild variant="ghost" size="icon-sm">
          <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
            {children}
          </a>
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

/** Header fijo de la docs, construido sobre el `NavBar` de `@caeher/ui`. */
export function SiteHeader({ onOpenMenu, onOpenSearch }: SiteHeaderProps) {
  const { preference, toggle } = useTheme()
  const mod = isApplePlatform() ? "⌘" : "Ctrl"
  const nextTheme = preference === "dark" ? "claro" : preference === "light" ? "del sistema" : "oscuro"
  const themeLabel = `Tema ${preference === "system" ? "del sistema" : preference === "dark" ? "oscuro" : "claro"}. Cambiar a tema ${nextTheme}`

  return (
    <NavBar
      className="sticky top-0 z-40 min-h-16 flex-nowrap gap-x-4 border-border px-4 sm:px-6"
      // Los enlaces del `NavBar` no admiten estado activo: la navegación por secciones va junto a la marca.
      linksClassName="hidden"
      brand={
        <div className="flex min-w-0 items-center gap-2 self-stretch">
          <Button variant="ghost" size="icon-sm" className="md:hidden" onClick={onOpenMenu} aria-label="Abrir menú">
            <Menu />
          </Button>
          <Link to="/" aria-label="Caeher UI, inicio" className="rounded-sm no-underline">
            <Logo variant="lockup" size={22} />
          </Link>
          <Badge variant="mono" asChild className="hidden sm:inline-flex">
            <Link to={docPath("changelog")} aria-label={`Versión ${pkg.version}, ver changelog`} className="no-underline hover:text-foreground">
              v{pkg.version}
            </Link>
          </Badge>
          <SectionLinks variant="bar" label="Secciones" className="ml-3 hidden md:flex" />
        </div>
      }
      actions={
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenSearch}
            aria-label="Buscar en la documentación"
            aria-keyshortcuts="Meta+K Control+K /"
            className="hidden w-52 justify-between font-normal text-muted-foreground lg:inline-flex"
          >
            <span className="inline-flex items-center gap-2">
              <Search /> Buscar…
            </span>
            <KbdGroup>
              <Kbd>{mod}</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onOpenSearch}
            aria-label="Buscar en la documentación"
            aria-keyshortcuts="Meta+K Control+K /"
            className="lg:hidden"
          >
            <Search />
          </Button>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon-sm" onClick={toggle} aria-label={themeLabel}>
                {preference === "dark" ? <Sun /> : preference === "light" ? <Monitor /> : <Moon />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{themeLabel}</TooltipContent>
          </Tooltip>
          <IconLink href={SITE_LINKS.repo} label="Repositorio en GitHub">
            <GitHubIcon className="size-4" />
          </IconLink>
          <IconLink href={SITE_LINKS.npm} label="Paquete en npm">
            <NpmIcon className="size-5" />
          </IconLink>
        </>
      }
    />
  )
}
