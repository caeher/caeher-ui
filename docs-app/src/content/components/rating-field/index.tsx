import { defineDoc, FIELD_BASE_PROPS } from "../types"

export default defineDoc({
  source: ["src/components/fields/choice.tsx"],
  imports: ["RatingField"],
  anatomy: `<RatingField label="Valoración" max={5} />`,
  examples: [{ id: "basic", title: "Estrellas", description: "Cada estrella es un `radio` accesible. Por defecto (`clearable`) pulsar la estrella seleccionada quita la valoración." }],
  api: [
    {
      name: "RatingField",
      props: [
        ...FIELD_BASE_PROPS,
        { name: "value / defaultValue", type: "number" },
        { name: "onValueChange", type: "(value: number) => void" },
        { name: "max", type: "number", default: "5" },
        { name: "clearable", type: "boolean", default: "true" },
        { name: "name", type: "string" },
      ],
    },
  ],
})
