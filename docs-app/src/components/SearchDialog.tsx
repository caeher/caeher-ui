import * as React from "react"
import { useNavigate } from "react-router"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../../../src"
import { NAV_GROUPS, searchPages } from "../lib/registry"
import { StatusBadge } from "./StatusBadge"

type SearchDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** `true` en macOS/iOS, para mostrar ⌘ en lugar de Ctrl. */
export function isApplePlatform() {
  return typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent)
}

/** Abre/cierra la búsqueda con ⌘K / Ctrl+K (y `/` fuera de campos de texto). */
export function useSearchShortcut(setOpen: React.Dispatch<React.SetStateAction<boolean>>) {
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((open) => !open)
        return
      }
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const target = event.target as HTMLElement | null
        const editable = target?.closest("input, textarea, select, [contenteditable=''], [contenteditable='true']")
        if (editable) return
        event.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [setOpen])
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const navigate = useNavigate()
  const [query, setQuery] = React.useState("")
  // Filtramos por subcadena (sin acentos) con el mismo buscador del registro;
  // cmdk solo ordena: su búsqueda difusa sola da coincidencias poco relevantes.
  const groups = React.useMemo(() => {
    const matches = new Set(searchPages(query).map((r) => r.path))
    return NAV_GROUPS.map((g) => ({ ...g, items: g.items.filter((i) => matches.has(i.path)) })).filter(
      (g) => g.items.length > 0
    )
  }, [query])

  React.useEffect(() => {
    if (!open) setQuery("")
  }, [open])

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Buscar en la documentación"
      description="Busca páginas y componentes por nombre, descripción o categoría."
    >
      <CommandInput value={query} onValueChange={setQuery} placeholder="Buscar páginas y componentes…" />
      <CommandList>
        <CommandEmpty>Sin resultados.</CommandEmpty>
        {groups.map((group) => (
          <CommandGroup key={group.title} heading={group.title}>
            {group.items.map((item) => (
              <CommandItem
                key={item.path}
                value={item.path}
                keywords={[item.title, item.description, item.category, item.slug]}
                onSelect={() => {
                  onOpenChange(false)
                  navigate(item.path)
                }}
              >
                <span className="grid min-w-0 flex-1 gap-0.5">
                  <span className="flex items-center gap-2 text-foreground">
                    {item.title} <StatusBadge status={item.status} />
                  </span>
                  <span className="truncate text-xs text-muted-foreground">{item.description}</span>
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  )
}
