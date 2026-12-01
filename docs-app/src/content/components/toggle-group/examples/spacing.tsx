import { ToggleGroup, ToggleGroupItem } from "@caeher/ui"

export default function ToggleGroupSpacing() {
  return (
    <ToggleGroup type="single" variant="outline" size="sm" spacing={2} defaultValue="semana" aria-label="Periodo">
      <ToggleGroupItem value="dia">Día</ToggleGroupItem>
      <ToggleGroupItem value="semana">Semana</ToggleGroupItem>
      <ToggleGroupItem value="mes">Mes</ToggleGroupItem>
    </ToggleGroup>
  )
}
