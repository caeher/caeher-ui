import { defineDoc, FIELD_BASE_PROPS } from "../types"

export default defineDoc({
  source: ["src/components/fields/inputs.tsx"],
  imports: ["NumberField"],
  anatomy: `<NumberField label="Cantidad" min={0} max={10} step={1} prefix="$" suffix="kg" />`,
  examples: [
    { id: "basic", title: "Con stepper y límites", description: "Los botones − / + respetan `min`, `max` y `step`; también funcionan las flechas del teclado." },
    { id: "controlled", title: "Controlado", description: "`value={null}` deja el campo vacío en modo controlado." },
  ],
  api: [
    {
      name: "NumberField",
      extends: 'React.ComponentProps<"input"> (salvo value, onChange, min, max, step, prefix)',
      props: [
        ...FIELD_BASE_PROPS,
        { name: "value", type: "number | null", description: "`undefined` = no controlado; `null` = controlado y vacío." },
        { name: "defaultValue", type: "number" },
        { name: "onValueChange", type: "(value: number | undefined) => void" },
        { name: "min / max", type: "number" },
        { name: "step", type: "number", default: "1" },
        { name: "showStepper", type: "boolean", default: "true", description: "Botones − / +." },
        { name: "prefix / suffix", type: "React.ReactNode" },
      ],
    },
  ],
})
