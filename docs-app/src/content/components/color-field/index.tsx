import { defineDoc, FIELD_BASE_PROPS } from "../types"

export default defineDoc({
  source: ["src/components/fields/inputs.tsx"],
  imports: ["ColorField"],
  anatomy: `<ColorField label="Color" defaultValue="#c9a15a" />`,
  examples: [{ id: "basic", title: "Muestra y valor hexadecimal", description: "La muestra abre el selector nativo; también se puede escribir el valor." }],
  api: [
    {
      name: "ColorField",
      props: [
        ...FIELD_BASE_PROPS,
        { name: "value / defaultValue", type: "string", description: "Color hexadecimal, p. ej. `#c9a15a`." },
        { name: "onValueChange", type: "(value: string) => void" },
        { name: "placeholder", type: "string" },
        { name: "name", type: "string" },
      ],
    },
  ],
})
