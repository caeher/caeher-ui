import { Search } from "lucide-react"
import { Badge, Button, NavBar, Wordmark } from "@caeher/ui"

export default function NavBarCustom() {
  return (
    <NavBar
      className="w-full rounded-lg border border-border-card px-6"
      brand={
        <div className="flex items-center gap-3">
          <Wordmark href="#" logo name="caeher/ui" />
          <Badge variant="mono">v0.2.0</Badge>
        </div>
      }
      links={[
        { label: "Docs", href: "#" },
        { label: "Componentes", href: "#" },
      ]}
      linksClassName="hidden sm:flex"
      actions={
        <Button size="icon-sm" variant="ghost" aria-label="Buscar">
          <Search />
        </Button>
      }
    />
  )
}
