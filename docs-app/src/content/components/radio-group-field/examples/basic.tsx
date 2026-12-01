import { RadioGroupField } from "@caeher/ui"

export default function RadioGroupFieldBasic() {
  return (
    <RadioGroupField
      label="Plan"
      defaultValue="pro"
      fieldClassName="w-full max-w-sm"
      options={[
        { value: "free", label: "Básico", description: "Gratis, para proyectos personales" },
        { value: "pro", label: "Pro", description: "Para profesionales y equipos pequeños" },
        { value: "enterprise", label: "Empresa", description: "Contacta con ventas", disabled: true },
      ]}
    />
  )
}
