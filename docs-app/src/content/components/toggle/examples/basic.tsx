import { Bold, Italic, Underline } from "lucide-react"
import { Toggle } from "@caeher/ui"

export default function ToggleBasic() {
  return (
    <div className="flex items-center justify-center gap-2">
      <Toggle aria-label="Negrita" defaultPressed>
        <Bold />
      </Toggle>
      <Toggle variant="outline" aria-label="Cursiva">
        <Italic />
      </Toggle>
      <Toggle variant="outline" size="sm" aria-label="Subrayado">
        <Underline />
        Subrayado
      </Toggle>
      <Toggle disabled aria-label="Desactivado">
        <Bold />
      </Toggle>
    </div>
  )
}
