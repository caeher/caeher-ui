import { defineDoc, FIELD_BASE_PROPS, RADIX } from "../types"

export default defineDoc({
  source: ["src/components/fields/choice.tsx"],
  links: [RADIX("slider")],
  imports: ["SliderField"],
  anatomy: `<SliderField label="Volumen" defaultValue={[40]} showValue formatValue={(v) => \`\${v}%\`} />`,
  examples: [
    { id: "basic", title: "Valor y rango", description: "`showValue` muestra el valor; `formatValue` lo formatea." },
  ],
  api: [
    {
      name: "SliderField",
      props: [
        ...FIELD_BASE_PROPS,
        { name: "value / defaultValue", type: "number[]", description: "Un valor, o dos para un rango." },
        { name: "onValueChange", type: "(value: number[]) => void" },
        { name: "min / max", type: "number", default: "0 / 100" },
        { name: "step", type: "number", default: "1" },
        { name: "showValue", type: "boolean", default: "false" },
        { name: "formatValue", type: "(value: number) => string" },
        { name: "name", type: "string" },
      ],
    },
  ],
})
