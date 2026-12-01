import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Underline } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@caeher/ui"

export default function ToggleGroupBasic() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <ToggleGroup type="multiple" variant="outline" aria-label="Formato de texto">
        <ToggleGroupItem value="bold" aria-label="Negrita">
          <Bold />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Cursiva">
          <Italic />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Subrayado">
          <Underline />
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" defaultValue="left" aria-label="Alineación">
        <ToggleGroupItem value="left" aria-label="Izquierda">
          <AlignLeft />
        </ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label="Centro">
          <AlignCenter />
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="Derecha">
          <AlignRight />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
