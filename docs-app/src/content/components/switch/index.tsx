import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/switch.tsx"],
  links: [SHADCN("switch"), RADIX("switch")],
  imports: ["Switch", "Label"],
  anatomy: `
<Switch id="x" />
<Label htmlFor="x" />`,
  examples: [{ id: "basic", title: "Estados" }],
  notes: ["`SwitchField` añade etiqueta, ayuda y error, y admite `orientation=\"row\"` para pantallas de ajustes."],
  api: [
    {
      name: "Switch",
      extends: "Switch.Root de Radix",
      props: [
        { name: "checked / defaultChecked", type: "boolean" },
        { name: "onCheckedChange", type: "(checked: boolean) => void" },
        { name: "disabled / required", type: "boolean" },
        { name: "name / value", type: "string" },
      ],
    },
  ],
})
