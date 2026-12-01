import { SelectField } from "@caeher/ui"

export default function SelectFieldBasic() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <SelectField
        label="País"
        placeholder="Elige un país"
        hint="Para calcular el envío"
        options={[
          { value: "sv", label: "El Salvador" },
          { value: "gt", label: "Guatemala" },
          { value: "mx", label: "México" },
          { value: "cu", label: "Cuba", disabled: true },
        ]}
      />
      <SelectField label="Plan" error="Elige un plan" options={[{ value: "pro", label: "Pro" }]} />
    </div>
  )
}
