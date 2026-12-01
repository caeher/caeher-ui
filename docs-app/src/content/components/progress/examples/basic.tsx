import * as React from "react"
import { Progress } from "@caeher/ui"

export default function ProgressBasic() {
  const [value, setValue] = React.useState(13)
  React.useEffect(() => {
    const id = setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 9)), 900)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="grid w-full max-w-sm gap-2">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Subiendo archivos…</span>
        <span className="tabular-nums">{value}%</span>
      </div>
      <Progress value={value} aria-label="Progreso de la subida" />
    </div>
  )
}
