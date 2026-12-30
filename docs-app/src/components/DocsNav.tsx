import * as React from "react"
import { ChevronRight } from "lucide-react"
import { NavLink, useLocation } from "react-router"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Input,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../../../src"
import { cn } from "../../../src/lib/utils"
import { DOCS_SECTIONS, normalize, sectionFor, type DocsSection, type NavGroup, type SearchResult } from "../lib/registry"
import { StatusBadge } from "./StatusBadge"

type DocsNavProps = {
  className?: string
  /** Se llama al elegir una página (p. ej. para cerrar el drawer móvil). */
  onNavigate?: () => void
}

const LABEL_CLASS = "font-mono text-[10px] uppercase tracking-[0.7px] text-text-dim"

function NavItems({ items, onNavigate }: { items: SearchResult[]; onNavigate?: () => void }) {
  const { pathname } = useLocation()
  return (
    <SidebarMenu>
      {items.map((item) => {
        const active = pathname === item.path
        return (
          <SidebarMenuItem key={item.path}>
            <SidebarMenuButton
              asChild
              isActive={active}
              size="sm"
              className="text-muted-foreground data-[active=true]:font-normal data-[active=true]:text-foreground"
            >
              <NavLink to={item.path} end onClick={onNavigate} aria-current={active ? "page" : undefined}>
                <span className="truncate">{item.title}</span>
                {item.status && (
                  <span className="ml-auto">
                    <StatusBadge status={item.status} />
                  </span>
                )}
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )
      })}
    </SidebarMenu>
  )
}

/** Grupos cuyo título de página coincide con el filtro. */
function filterGroups(groups: NavGroup[], query: string) {
  const q = normalize(query.trim())
  if (!q) return groups
  return groups
    .map((group) => ({ ...group, items: group.items.filter((item) => normalize(`${item.title} ${item.slug}`).includes(q)) }))
    .filter((group) => group.items.length > 0)
}

function SectionNav({ section, className, onNavigate }: DocsNavProps & { section: DocsSection }) {
  const { pathname } = useLocation()
  const navRef = React.useRef<HTMLElement>(null)
  const [query, setQuery] = React.useState("")
  const [open, setOpen] = React.useState<Record<string, boolean>>({})
  const filtering = query.trim() !== ""
  const groups = filterGroups(section.groups, query)
  const activeGroup = section.groups.find((group) => group.items.some((item) => item.path === pathname))?.title

  // Al llegar a una página se abre su grupo; los que ya estaban abiertos se quedan como están.
  React.useEffect(() => {
    if (activeGroup) setOpen((prev) => (prev[activeGroup] ? prev : { ...prev, [activeGroup]: true }))
  }, [activeGroup, pathname])

  // La página actual queda a la vista aunque su grupo esté al final del sidebar.
  React.useEffect(() => {
    navRef.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest" })
  }, [pathname])

  return (
    <Sidebar collapsible="none" className={cn("h-auto w-full bg-transparent", className)}>
      <SidebarContent className="gap-1 overflow-visible">
        {section.filterLabel && (
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`${section.filterLabel}…`}
            aria-label={section.filterLabel}
            className="mb-2 h-8 text-xs"
          />
        )}
        <nav ref={navRef} aria-label={section.title}>
          {groups.map((group) =>
            group.collapsible ? (
              <Collapsible
                key={group.title}
                open={filtering || (open[group.title] ?? group.title === activeGroup)}
                onOpenChange={(next) => setOpen((prev) => ({ ...prev, [group.title]: next }))}
              >
                <SidebarGroup className="px-0 py-0.5">
                  <SidebarGroupLabel asChild className="text-[13px] font-normal text-foreground hover:bg-muted/40">
                    <CollapsibleTrigger disabled={filtering} className="group/trigger w-full gap-2">
                      <ChevronRight
                        aria-hidden
                        className="text-text-dim transition-transform group-data-[state=open]/trigger:rotate-90"
                      />
                      <span className="truncate">{group.title}</span>
                      <span className="ml-auto font-mono text-[10px] text-text-dim" aria-hidden>
                        {group.items.length}
                      </span>
                    </CollapsibleTrigger>
                  </SidebarGroupLabel>
                  <CollapsibleContent>
                    <SidebarGroupContent className="my-1 ml-4 w-auto border-l border-border pl-2">
                      <NavItems items={group.items} onNavigate={onNavigate} />
                    </SidebarGroupContent>
                  </CollapsibleContent>
                </SidebarGroup>
              </Collapsible>
            ) : (
              <SidebarGroup key={group.title} className="px-0 py-1.5">
                <SidebarGroupLabel className={LABEL_CLASS}>{group.title}</SidebarGroupLabel>
                <SidebarGroupContent>
                  <NavItems items={group.items} onNavigate={onNavigate} />
                </SidebarGroupContent>
              </SidebarGroup>
            )
          )}
        </nav>
        {groups.length === 0 && (
          <p role="status" className="px-2 py-1.5 text-xs text-muted-foreground">
            Sin resultados.
          </p>
        )}
      </SidebarContent>
    </Sidebar>
  )
}

/**
 * Navegación de la sección actual, construida con el `Sidebar` de `@caeher/ui`
 * (en modo `collapsible="none"`, el layout la hace sticky). Fuera de la
 * documentación muestra las guías.
 */
export function DocsNav(props: DocsNavProps) {
  const { pathname } = useLocation()
  const section = sectionFor(pathname) ?? DOCS_SECTIONS[0]
  return <SectionNav key={section.id} section={section} {...props} />
}
