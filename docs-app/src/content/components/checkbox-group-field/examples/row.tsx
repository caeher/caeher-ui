import { CheckboxGroupField } from "@caeher/ui"

export default function CheckboxGroupFieldRow() {
  return (
    <CheckboxGroupField
      label="Intereses"
      optionsLayout="row"
      error="Elige al menos uno"
      options={[
        { value: "web", label: "Web" },
        { value: "oss", label: "Open source" },
        { value: "ai", label: "IA" },
        { value: "design", label: "Diseño" },
      ]}
    />
  )
}
