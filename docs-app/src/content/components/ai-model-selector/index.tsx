import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/prompt-input.tsx"],
  imports: ["AiModelSelector", "type AiModel"],
  anatomy: `<AiModelSelector models={[{ id, name, description, badge }]} value={id} onChange={setId} />`,
  examples: [{ id: "basic", title: "Selector de modelo", description: "Normalmente va en la prop `model` de `AiPromptInput`." }],
  api: [
    {
      name: "AiModelSelector",
      props: [
        { name: "models", type: "AiModel[]", required: true },
        { name: "value / defaultValue", type: "string", description: "`id` del modelo seleccionado." },
        { name: "onChange", type: "(id: string) => void" },
        { name: "side", type: '"top" | "bottom"', default: '"top"' },
        { name: "align", type: '"start" | "center" | "end"', default: '"end"' },
        { name: "className", type: "string" },
      ],
    },
    {
      name: "AiModel",
      props: [
        { name: "id", type: "string", required: true },
        { name: "name", type: "string", required: true },
        { name: "description", type: "string" },
        { name: "badge", type: "string" },
      ],
    },
  ],
})
