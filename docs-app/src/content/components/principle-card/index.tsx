import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/portfolio.tsx"],
  imports: ["PrincipleCard"],
  anatomy: `
<PrincipleCard num="01" icon={<Icon />} title="Título">
  Descripción
</PrincipleCard>`,
  examples: [{ id: "basic", title: "Principios" }],
  api: [
    {
      name: "PrincipleCard",
      extends: 'React.ComponentProps<"article"> (salvo title)',
      props: [
        { name: "title", type: "React.ReactNode", required: true },
        { name: "num", type: "string" },
        { name: "icon", type: "React.ReactNode" },
        { name: "children", type: "React.ReactNode", description: "Descripción del principio." },
      ],
    },
  ],
})
