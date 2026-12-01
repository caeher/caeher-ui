import { Bold, Italic, Strikethrough, Underline } from "lucide-react"
import { ToggleGroupField } from "@caeher/ui"

export default function ToggleGroupFieldMultiple() {
  return (
    <ToggleGroupField
      label="Formato"
      multiple
      size="sm"
      defaultValue={["bold"]}
      options={[
        { value: "bold", icon: <Bold />, "aria-label": "Negrita" },
        { value: "italic", icon: <Italic />, "aria-label": "Cursiva" },
        { value: "underline", icon: <Underline />, "aria-label": "Subrayado" },
        { value: "strike", icon: <Strikethrough />, "aria-label": "Tachado" },
      ]}
    />
  )
}
