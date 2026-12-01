import * as React from "react"
import { MonitorIcon, SmartphoneIcon, TabletIcon } from "lucide-react"
import { Button } from "../../../src"

type Viewport = "desktop" | "tablet" | "mobile"

const VIEWPORTS: { id: Viewport; label: string; width: string; Icon: typeof MonitorIcon }[] = [
  { id: "desktop", label: "Desktop", width: "100%", Icon: MonitorIcon },
  { id: "tablet", label: "Tablet", width: "768px", Icon: TabletIcon },
  { id: "mobile", label: "Móvil", width: "390px", Icon: SmartphoneIcon },
]

export function BlockPreview({ title, children }: { title: string; children: React.ReactNode }) {
  const [viewport, setViewport] = React.useState<Viewport>("desktop")
  const selected = VIEWPORTS.find((item) => item.id === viewport)!

  return (
    <div className="grid w-full gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">Vista adaptable</span>
        <div role="group" aria-label={`Tamaño de vista para ${title}`} className="flex items-center gap-1 rounded-full border border-border-card p-1">
          {VIEWPORTS.map(({ id, label, Icon }) => (
            <Button
              key={id}
              type="button"
              size="sm"
              variant={viewport === id ? "secondary" : "ghost"}
              aria-label={`${label} para ${title}`}
              aria-pressed={viewport === id}
              onClick={() => setViewport(id)}
              className="h-8 gap-1.5 px-2.5"
            >
              <Icon aria-hidden className="size-3.5" />
              <span className="hidden sm:inline">{label}</span>
            </Button>
          ))}
        </div>
      </div>
      <div className="flex w-full justify-center overflow-x-auto pb-1">
        <div
          data-viewport={viewport}
          className="@container w-full shrink-0 transition-[width] duration-300"
          style={{ width: selected.width, maxWidth: "100%" }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
