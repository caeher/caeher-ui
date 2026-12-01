import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/radio-group.tsx"],
  links: [SHADCN("radio-group"), RADIX("radio-group")],
  imports: ["RadioGroup", "RadioGroupItem", "Label"],
  anatomy: `
<RadioGroup>
  <RadioGroupItem value="a" id="a" />
  <Label htmlFor="a" />
</RadioGroup>`,
  examples: [{ id: "basic", title: "Opciones exclusivas", description: "Las flechas del teclado mueven la selección dentro del grupo." }],
  notes: ["`RadioGroupField` añade etiqueta, descripción por opción y error."],
  api: [
    {
      name: "RadioGroup",
      extends: "RadioGroup.Root de Radix",
      props: [
        { name: "value / defaultValue", type: "string" },
        { name: "onValueChange", type: "(value: string) => void" },
        { name: "orientation", type: '"horizontal" | "vertical"' },
        { name: "name", type: "string" },
        { name: "disabled / required", type: "boolean" },
      ],
    },
    { name: "RadioGroupItem", extends: "RadioGroup.Item de Radix", props: [{ name: "value", type: "string", required: true }, { name: "disabled", type: "boolean" }] },
  ],
})
