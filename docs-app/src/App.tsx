import { Logo, NavBar, Toaster, TooltipProvider } from "../../src"
import { CatalogNav } from "./components/CatalogNav"
import { ComponentCatalog } from "./content/ComponentCatalog"
import { GettingStarted } from "./content/GettingStarted"
import { NAV_LINKS, SITE_LINKS } from "./lib/site-links"

export function App() {
  return (
    <TooltipProvider>
      <main className="mx-auto min-h-screen max-w-[1100px] px-6 pb-20">
        <NavBar
          className="-mx-6"
          homeHref="#inicio"
          links={[...NAV_LINKS]}
          cta={{ label: "Issues", href: SITE_LINKS.issues }}
        />
        <div className="py-8">
          <Logo variant="lockup" size={28} animated />
        </div>

        <GettingStarted />

        <div className="flex items-start gap-10">
          <CatalogNav className="hidden w-44 shrink-0 md:grid" />
          <div className="min-w-0 flex-1" id="componentes">
            <ComponentCatalog />
          </div>
        </div>
      </main>
      <Toaster />
    </TooltipProvider>
  )
}