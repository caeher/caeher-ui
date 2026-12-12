import * as React from "react"
import { SliderField, Typeset } from "@caeher/ui"

export default function TypesetRhythm() {
  const [size, setSize] = React.useState([16])
  const [leading, setLeading] = React.useState([1.7])
  const [flow, setFlow] = React.useState([1.1])
  return (
    <div className="grid w-full max-w-2xl gap-8 sm:grid-cols-[180px_1fr]">
      <div className="grid content-start gap-5">
        <SliderField label="Tamaño" min={13} max={20} value={size} onValueChange={setSize} formatValue={(v) => `${v} px`} />
        <SliderField label="Interlineado" min={1.3} max={2.2} step={0.1} value={leading} onValueChange={setLeading} />
        <SliderField label="Espacio" min={0.5} max={2} step={0.1} value={flow} onValueChange={setFlow} formatValue={(v) => `${v} em`} />
      </div>
      <Typeset size={`${size[0]}px`} leading={leading[0]} flow={`${flow[0]}em`}>
        <h3>Un mismo ritmo</h3>
        <p>Tres valores controlan el tamaño, el interlineado y el espacio entre bloques.</p>
        <p>El resto de medidas se calcula a partir de ellos.</p>
      </Typeset>
    </div>
  )
}
