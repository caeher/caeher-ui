import { defineDoc, FIELD_BASE_PROPS, RADIX } from "../types"

export default defineDoc({
  source: ["src/components/fields/choice.tsx"],
  links: [RADIX("toggle-group")],
  imports: ["ToggleGroupField"],
  anatomy: `<ToggleGroupField label="Vista" options={[{ value, label, icon }]} multiple={false} />`,
  examples: [
    { id: "basic", title: "Selección única" },
    { id: "multiple", title: "Múltiple con iconos", description: "Con solo `icon`, pasa `aria-label` en la opción." },
  ],
  api: [
    {
      name: "ToggleGroupField",
      props: [
        ...FIELD_BASE_PROPS,
        { name: "options", type: "{ value: string; label?: ReactNode; icon?: ReactNode; disabled?: boolean; 'aria-label'?: string }[]", required: true },
        { name: "multiple", type: "boolean", default: "false" },
        { name: "value / defaultValue", type: "string | string[]" },
        { name: "onValueChange", type: "(value: string | string[]) => void" },
        { name: "variant", type: '"default" | "outline"', default: '"outline"' },
        { name: "size", type: '"default" | "sm" | "lg"', default: '"default"' },
      ],
    },
  ],
})
