import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/blocks.tsx"],
  imports: ["AiCodeBlock"],
  anatomy: `<AiCodeBlock code={code} language="ts" filename="index.ts" showLineNumbers />`,
  examples: [{ id: "basic", title: "Con nombre de archivo y números de línea" }],
  api: [
    {
      name: "AiCodeBlock",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "code", type: "string", required: true },
        { name: "language", type: "string", default: '"ts"', description: "Ajusta el resaltado (`ts`, `json`, `bash`…)." },
        { name: "filename", type: "string" },
        { name: "showLineNumbers", type: "boolean", default: "false" },
      ],
    },
  ],
})
