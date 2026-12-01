import { TagsField } from "@caeher/ui"

export default function TagsFieldValidate() {
  return (
    <TagsField
      label="Correos invitados"
      placeholder="nombre@dominio.com"
      hint="Hasta 3 correos válidos"
      max={3}
      validate={(tag) => /^\S+@\S+\.\S+$/.test(tag)}
      fieldClassName="w-full max-w-sm"
    />
  )
}
