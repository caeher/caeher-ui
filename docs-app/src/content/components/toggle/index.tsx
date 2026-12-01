import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/toggle.tsx"],
  links: [SHADCN("toggle"), RADIX("toggle")],
  imports: ["Toggle"],
  anatomy: `<Toggle pressed={on} onPressedChange={setOn} />`,
  examples: [{ id: "basic", title: "Variantes y tamaños" }],
  api: [
    {
      name: "Toggle",
      extends: "Toggle.Root de Radix",
      props: [
        { name: "pressed / defaultPressed", type: "boolean" },
        { name: "onPressedChange", type: "(pressed: boolean) => void" },
        { name: "variant", type: '"default" | "outline"', default: '"default"' },
        { name: "size", type: '"default" | "sm" | "lg"', default: '"default"' },
      ],
    },
    { name: "toggleVariants", description: "Función `cva` con las variantes del toggle." },
  ],
})
