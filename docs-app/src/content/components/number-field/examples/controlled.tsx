import * as React from "react"
import { Button, NumberField } from "@caeher/ui"

export default function NumberFieldControlled() {
  const [value, setValue] = React.useState<number | null>(5)
  return (
    <div className="grid w-full max-w-xs gap-3">
      <NumberField label="Cantidad" value={value} onValueChange={(v) => setValue(v ?? null)} min={0} />
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-text-dim">value: {String(value)}</span>
        <Button size="xs" variant="outline" onClick={() => setValue(null)}>
          Vaciar
        </Button>
      </div>
    </div>
  )
}
