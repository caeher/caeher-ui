import * as React from "react"
import { ComboboxField } from "@caeher/ui"

const cities = [
  { value: "ss", label: "San Salvador" },
  { value: "sa", label: "Santa Ana" },
  { value: "sm", label: "San Miguel" },
  { value: "la", label: "La Libertad" },
  { value: "so", label: "Sonsonate" },
]

export default function ComboboxFieldBasic() {
  const [city, setCity] = React.useState("")
  return (
    <div className="grid w-full max-w-xs gap-2">
      <ComboboxField
        label="Ciudad"
        placeholder="Elige una ciudad"
        searchPlaceholder="Buscar ciudad…"
        emptyText="Sin coincidencias"
        options={cities}
        value={city}
        onValueChange={setCity}
      />
      <span className="font-mono text-xs text-text-dim">value: {city || "—"}</span>
    </div>
  )
}
