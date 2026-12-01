import * as React from "react"
import { Button, Presence, ToggleGroup, ToggleGroupItem, type PresenceVariant } from "@caeher/ui"

const VARIANTS: PresenceVariant[] = ["fade", "scale", "slide-up", "slide-left", "slide-right"]

export default function PresenceBasic() {
  const [show, setShow] = React.useState(true)
  const [variant, setVariant] = React.useState<PresenceVariant>("fade")
  return (
    <div className="grid justify-items-center gap-5">
      <ToggleGroup type="single" size="sm" variant="outline" value={variant} onValueChange={(v) => v && setVariant(v as PresenceVariant)}>
        {VARIANTS.map((v) => (
          <ToggleGroupItem key={v} value={v}>
            {v}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="grid h-24 place-items-center">
        <Presence show={show} variant={variant} duration={250}>
          <div className="rounded-md border border-border-card bg-card px-6 py-4 text-sm">Hola 👋</div>
        </Presence>
      </div>
      <Button size="sm" variant="outline" onClick={() => setShow((s) => !s)}>
        {show ? "Ocultar" : "Mostrar"}
      </Button>
    </div>
  )
}
