import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/blocks.tsx"],
  imports: ["AiTool", "type ToolStatus"],
  anatomy: `<AiTool name="buscar" status="done" input={{ q }} output={result} error="" />`,
  examples: [{ id: "basic", title: "Estados", description: "`input` y `output` se muestran como JSON al desplegar." }],
  api: [
    {
      name: "AiTool",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "name", type: "string", required: true },
        { name: "status", type: '"pending" | "running" | "done" | "error" | "approval"', default: '"done"' },
        { name: "input", type: "unknown" },
        { name: "output", type: "unknown" },
        { name: "error", type: "string" },
        { name: "defaultOpen", type: "boolean" },
        { name: "children", type: "React.ReactNode", description: "Contenido extra dentro del panel (p. ej. `AiConfirmation`)." },
      ],
    },
  ],
})
