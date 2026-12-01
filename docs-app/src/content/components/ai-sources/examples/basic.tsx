import { AiCitation, AiMessage, AiSources } from "@caeher/ui"

const sources = [
  { title: "Documentación de Caeher UI", url: "https://caeher.github.io/caeher-ui/" },
  { title: "shadcn/ui", url: "https://ui.shadcn.com" },
  { title: "Radix Primitives", url: "https://www.radix-ui.com/primitives" },
]

export default function AiSourcesBasic() {
  return (
    <AiMessage className="w-full max-w-xl" footer={<AiSources sources={sources} defaultOpen />}>
      Caeher UI se construye sobre shadcn/ui
      <AiCitation n={2} href={sources[1].url} title={sources[1].title} /> y las primitivas de Radix
      <AiCitation n={3} href={sources[2].url} title={sources[2].title} />.
    </AiMessage>
  )
}
