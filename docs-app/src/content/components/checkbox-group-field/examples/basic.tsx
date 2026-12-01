import { CheckboxGroupField } from "@caeher/ui"

export default function CheckboxGroupFieldBasic() {
  return (
    <CheckboxGroupField
      label="Notificaciones"
      hint="Elige cuándo avisarte"
      defaultValue={["mentions"]}
      fieldClassName="w-full max-w-sm"
      options={[
        { value: "mentions", label: "Menciones", description: "Cuando alguien te menciona" },
        { value: "replies", label: "Respuestas", description: "Respuestas a tus comentarios" },
        { value: "digest", label: "Resumen semanal", disabled: true },
      ]}
    />
  )
}
