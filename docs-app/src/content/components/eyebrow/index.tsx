import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/portfolio.tsx"],
  imports: ["Eyebrow"],
  anatomy: `<Eyebrow dot>01 / Sección</Eyebrow>`,
  examples: [{ id: "basic", title: "Con y sin punto" }],
  api: [
    {
      name: "Eyebrow",
      extends: 'React.ComponentProps<"p">',
      props: [{ name: "dot", type: "boolean", default: "false", description: "Punto dorado antes del texto." }],
    },
  ],
})
