import * as React from "react"
import { Label, Switch } from "@caeher/ui"

export default function SwitchBasic() {
  const [on, setOn] = React.useState(true)
  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-2">
        <Switch id="sw-1" checked={on} onCheckedChange={setOn} />
        <Label htmlFor="sw-1">Notificaciones {on ? "activadas" : "desactivadas"}</Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="sw-2" disabled />
        <Label htmlFor="sw-2">Desactivado</Label>
      </div>
    </div>
  )
}
