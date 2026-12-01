import { Label, RadioGroup, RadioGroupItem } from "@caeher/ui"

const options = [
  { value: "default", label: "Por defecto" },
  { value: "comfortable", label: "Cómodo" },
  { value: "compact", label: "Compacto" },
]

export default function RadioGroupBasic() {
  return (
    <RadioGroup defaultValue="comfortable" aria-label="Densidad">
      {options.map((o) => (
        <div key={o.value} className="flex items-center gap-2">
          <RadioGroupItem value={o.value} id={`density-${o.value}`} />
          <Label htmlFor={`density-${o.value}`}>{o.label}</Label>
        </div>
      ))}
    </RadioGroup>
  )
}
