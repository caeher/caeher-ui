import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/slider.tsx"],
  links: [SHADCN("slider"), RADIX("slider")],
  imports: ["Slider"],
  anatomy: `<Slider defaultValue={[50]} max={100} step={1} />`,
  examples: [{ id: "basic", title: "Valor, rango y vertical", description: "Dos valores en el array crean un rango con dos asas." }],
  notes: ["`SliderField` añade etiqueta y lectura del valor."],
  api: [
    {
      name: "Slider",
      extends: "Slider.Root de Radix",
      props: [
        { name: "value / defaultValue", type: "number[]" },
        { name: "onValueChange / onValueCommit", type: "(value: number[]) => void" },
        { name: "min / max", type: "number", default: "0 / 100" },
        { name: "step", type: "number", default: "1" },
        { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"' },
        { name: "disabled", type: "boolean" },
      ],
    },
  ],
})
