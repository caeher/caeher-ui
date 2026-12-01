import { RadioGroupField } from "@caeher/ui"

export default function RadioGroupFieldRow() {
  return (
    <RadioGroupField
      label="Talla"
      optionsLayout="row"
      defaultValue="m"
      options={[
        { value: "s", label: "S" },
        { value: "m", label: "M" },
        { value: "l", label: "L" },
        { value: "xl", label: "XL" },
      ]}
    />
  )
}
