import * as React from "react"
import { FileUpload } from "@caeher/ui"

export default function FileUploadGrid() {
  const [count, setCount] = React.useState(0)
  return (
    <div className="grid w-full max-w-lg gap-3">
      <FileUpload layout="grid" accept="image/*" title="Añade fotos de la actividad" onFilesChange={(files) => setCount(files.length)} />
      <p className="text-xs text-muted-foreground" aria-live="polite">{count} {count === 1 ? "foto" : "fotos"}</p>
    </div>
  )
}
