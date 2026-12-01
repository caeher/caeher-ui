import * as React from "react"
import { ColorField } from "@caeher/ui"

export default function ColorFieldBasic() {
  const [color, setColor] = React.useState("#c9a15a")
  return (
    <div className="grid w-full max-w-xs gap-3">
      <ColorField label="Color de acento" value={color} onValueChange={setColor} hint="Se usa en botones y enlaces" />
      <div className="h-10 rounded-md border border-border-card" style={{ background: color }} />
    </div>
  )
}
