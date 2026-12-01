import { MultiSelectField } from "@caeher/ui"

export default function MultiSelectFieldBasic() {
  return (
    <MultiSelectField
      label="Lenguajes"
      hint="Los que usas a diario"
      fieldClassName="w-full max-w-sm"
      defaultValue={["ts", "php"]}
      maxBadges={2}
      options={[
        { value: "ts", label: "TypeScript" },
        { value: "php", label: "PHP" },
        { value: "py", label: "Python" },
        { value: "go", label: "Go" },
        { value: "rs", label: "Rust" },
      ]}
    />
  )
}
