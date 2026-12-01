import { TagsField } from "@caeher/ui"

export default function TagsFieldBasic() {
  return (
    <TagsField
      label="Etiquetas"
      hint="Enter o coma para añadir"
      defaultValue={["react", "diseño"]}
      fieldClassName="w-full max-w-sm"
    />
  )
}
