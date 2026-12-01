import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/toggle-group.tsx"],
  links: [SHADCN("toggle-group"), RADIX("toggle-group")],
  imports: ["ToggleGroup", "ToggleGroupItem"],
  anatomy: `
<ToggleGroup type="single">
  <ToggleGroupItem value="a" />
</ToggleGroup>`,
  examples: [
    { id: "basic", title: "Múltiple y única" },
    { id: "spacing", title: "Con separación", description: "`spacing` separa los items (en unidades de espaciado de Tailwind)." },
  ],
  api: [
    {
      name: "ToggleGroup",
      extends: "ToggleGroup.Root de Radix",
      props: [
        { name: "type", type: '"single" | "multiple"', required: true },
        { name: "value / defaultValue", type: "string | string[]" },
        { name: "onValueChange", type: "(value: string | string[]) => void" },
        { name: "variant", type: '"default" | "outline"', default: '"default"' },
        { name: "size", type: '"default" | "sm" | "lg"', default: '"default"' },
        { name: "spacing", type: "number", default: "0" },
      ],
    },
    { name: "ToggleGroupItem", extends: "ToggleGroup.Item de Radix", props: [{ name: "value", type: "string", required: true }] },
  ],
})
