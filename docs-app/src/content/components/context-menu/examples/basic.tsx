import * as React from "react"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@caeher/ui"

export default function ContextMenuBasic() {
  const [showGrid, setShowGrid] = React.useState(true)
  return (
    <ContextMenu>
      <ContextMenuTrigger className="grid h-40 w-full max-w-sm place-items-center rounded-lg border border-dashed border-border-card text-sm text-muted-foreground">
        Clic derecho aquí
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        <ContextMenuLabel>Lienzo</ContextMenuLabel>
        <ContextMenuItem>
          Deshacer
          <ContextMenuShortcut>Ctrl+Z</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Pegar
          <ContextMenuShortcut>Ctrl+V</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>Exportar como</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>PNG</ContextMenuItem>
            <ContextMenuItem>SVG</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
          Mostrar cuadrícula
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Eliminar</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
