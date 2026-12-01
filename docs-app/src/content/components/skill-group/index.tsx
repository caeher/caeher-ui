import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/portfolio.tsx"],
  imports: ["SkillGroup"],
  anatomy: `<SkillGroup label="Frontend" items={["React", "TypeScript"]} />`,
  examples: [{ id: "basic", title: "Grupos de habilidades", description: "Los items se unen con « · »." }],
  api: [
    {
      name: "SkillGroup",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "label", type: "string", required: true },
        { name: "items", type: "string[]", required: true },
      ],
    },
  ],
})
