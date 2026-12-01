import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/blocks.tsx"],
  imports: ["AiPlan", "type AiPlanStep"],
  anatomy: `<AiPlan title="Plan" steps={[{ title, description, status }]} />`,
  examples: [{ id: "basic", title: "Plan con progreso", description: "La cabecera cuenta los pasos con `status: \"done\"`." }],
  api: [
    {
      name: "AiPlan",
      extends: 'React.ComponentProps<"div"> (salvo title)',
      props: [
        { name: "title", type: "string", default: '"Plan"' },
        { name: "steps", type: "AiPlanStep[]", required: true },
      ],
    },
    {
      name: "AiPlanStep",
      props: [
        { name: "title", type: "string", required: true },
        { name: "description", type: "string" },
        { name: "status", type: '"pending" | "current" | "done"', default: '"pending"' },
      ],
    },
  ],
})
