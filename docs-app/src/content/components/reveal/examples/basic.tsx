import * as React from "react"
import { Button, Reveal } from "@caeher/ui"

const VARIANTS = ["up", "fade", "scale", "left", "right"] as const

export default function RevealBasic() {
  const [key, setKey] = React.useState(0)
  return (
    <div className="grid justify-items-center gap-6">
      <div key={key} className="flex flex-wrap justify-center gap-3">
        {VARIANTS.map((variant, i) => (
          <Reveal key={variant} variant={variant} delay={i * 120}>
            <div className="grid h-16 w-20 place-items-center rounded-md border border-border-card font-mono text-xs">{variant}</div>
          </Reveal>
        ))}
      </div>
      <Button size="xs" variant="outline" onClick={() => setKey((k) => k + 1)}>
        Repetir
      </Button>
    </div>
  )
}
