import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/blocks.tsx"],
  imports: ["AiSources", "AiCitation", "type AiSource"],
  anatomy: `
<p>
  Texto <AiCitation n={1} href={url} title={title} />
</p>
<AiSources sources={[{ title, url, domain }]} />`,
  examples: [{ id: "basic", title: "Citas y fuentes", description: "`AiCitation` es un número enlazado en el texto; `AiSources` lista las fuentes plegadas." }],
  api: [
    {
      name: "AiSources",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "sources", type: "{ title: string; url: string; domain?: string }[]", required: true },
        { name: "defaultOpen", type: "boolean", default: "false" },
      ],
    },
    {
      name: "AiCitation",
      extends: 'React.ComponentProps<"a"> (salvo title)',
      props: [
        { name: "n", type: "number", required: true, description: "Número de la fuente." },
        { name: "title", type: "string" },
        { name: "href", type: "string", default: '"#"' },
      ],
    },
  ],
})
