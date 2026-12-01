import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/select.tsx"],
  links: [SHADCN("select"), RADIX("select")],
  imports: ["Select", "SelectTrigger", "SelectValue", "SelectContent", "SelectGroup", "SelectLabel", "SelectItem", "SelectSeparator"],
  anatomy: `
<Select>
  <SelectTrigger>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel />
      <SelectItem value="a" />
    </SelectGroup>
    <SelectSeparator />
  </SelectContent>
</Select>`,
  examples: [
    { id: "basic", title: "Con grupos" },
    { id: "controlled", title: "Controlado y tamaño sm" },
  ],
  notes: ["`SelectField` genera las opciones desde un array y añade etiqueta, ayuda y error."],
  api: [
    {
      name: "Select",
      extends: "Select.Root de Radix",
      props: [
        { name: "value / defaultValue", type: "string" },
        { name: "onValueChange", type: "(value: string) => void" },
        { name: "name", type: "string" },
        { name: "disabled / required", type: "boolean" },
      ],
    },
    { name: "SelectTrigger", extends: "Select.Trigger de Radix", props: [{ name: "size", type: '"sm" | "default"', default: '"default"' }] },
    { name: "SelectValue", extends: "Select.Value de Radix", props: [{ name: "placeholder", type: "React.ReactNode" }] },
    { name: "SelectContent", extends: "Select.Content de Radix", props: [{ name: "position", type: '"item-aligned" | "popper"', default: '"item-aligned"' }] },
    { name: "SelectItem", extends: "Select.Item de Radix", props: [{ name: "value", type: "string", required: true }, { name: "disabled", type: "boolean" }] },
  ],
})
