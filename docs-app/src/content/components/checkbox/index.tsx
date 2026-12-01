import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/checkbox.tsx"],
  links: [SHADCN("checkbox"), RADIX("checkbox")],
  imports: ["Checkbox", "Label"],
  anatomy: `
<Checkbox id="terms" />
<Label htmlFor="terms" />`,
  examples: [
    { id: "basic", title: "Estados" },
    { id: "with-text", title: "Con descripción", description: "Para etiqueta, ayuda y error ya resueltos usa `CheckboxField`." },
  ],
  api: [
    {
      name: "Checkbox",
      extends: "Checkbox.Root de Radix",
      props: [
        { name: "checked / defaultChecked", type: 'boolean | "indeterminate"' },
        { name: "onCheckedChange", type: '(checked: boolean | "indeterminate") => void' },
        { name: "disabled", type: "boolean" },
        { name: "required", type: "boolean" },
        { name: "name / value", type: "string", description: "Para envío en formularios nativos." },
      ],
    },
  ],
})
