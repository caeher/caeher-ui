import * as React from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@caeher/ui"

export default function SelectControlled() {
  const [theme, setTheme] = React.useState("dark")
  return (
    <div className="grid justify-items-center gap-2">
      <Select value={theme} onValueChange={setTheme}>
        <SelectTrigger size="sm" className="w-40" aria-label="Tema">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="light">Claro</SelectItem>
          <SelectItem value="dark">Oscuro</SelectItem>
          <SelectItem value="system">Sistema</SelectItem>
        </SelectContent>
      </Select>
      <p className="font-mono text-xs text-text-dim">value: {theme}</p>
    </div>
  )
}
