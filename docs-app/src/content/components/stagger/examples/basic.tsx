import * as React from "react"
import { Button, Stagger } from "@caeher/ui"

const items = ["Diseño", "Prototipo", "Desarrollo", "Pruebas", "Lanzamiento"]

export default function StaggerBasic() {
  const [key, setKey] = React.useState(0)
  return (
    <div className="grid w-full max-w-xs gap-4">
      <Stagger key={key} as="ol" step={90} className="grid gap-2">
        {items.map((item, i) => (
          <li key={item} className="flex items-center gap-3 rounded-md border border-border-card px-4 py-2 text-sm">
            <span className="font-mono text-xs text-text-dim">0{i + 1}</span>
            {item}
          </li>
        ))}
      </Stagger>
      <Button size="xs" variant="outline" className="justify-self-center" onClick={() => setKey((k) => k + 1)}>
        Repetir
      </Button>
    </div>
  )
}
