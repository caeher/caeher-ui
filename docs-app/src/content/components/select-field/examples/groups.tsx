import { SelectField } from "@caeher/ui"

export default function SelectFieldGroups() {
  return (
    <SelectField
      label="Stack"
      placeholder="Elige una tecnología"
      fieldClassName="w-full max-w-xs"
      options={[
        {
          label: "Frontend",
          options: [
            { value: "react", label: "React" },
            { value: "vue", label: "Vue" },
          ],
        },
        {
          label: "Backend",
          options: [
            { value: "laravel", label: "Laravel" },
            { value: "node", label: "Node.js" },
          ],
        },
      ]}
    />
  )
}
