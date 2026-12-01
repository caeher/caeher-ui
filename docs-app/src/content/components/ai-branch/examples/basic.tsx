import * as React from "react"
import { AiBranch, AiMessage } from "@caeher/ui"

const versions = [
  "Caeher UI es un design system para React.",
  "Caeher UI es una librería de componentes basada en shadcn/ui.",
  "Caeher UI: componentes, campos y bloques de IA con el estilo del portafolio.",
]

export default function AiBranchBasic() {
  const [index, setIndex] = React.useState(0)
  return (
    <AiMessage className="w-full max-w-xl" footer={<AiBranch total={versions.length} index={index} onChange={setIndex} />}>
      {versions[index]}
    </AiMessage>
  )
}
