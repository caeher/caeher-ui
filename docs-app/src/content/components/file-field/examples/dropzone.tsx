import * as React from "react"
import { FileField } from "@caeher/ui"

export default function FileFieldDropzone() {
  const [files, setFiles] = React.useState<File[]>([])
  return (
    <div className="grid w-full max-w-md gap-2">
      <FileField label="Adjuntos" dropzone multiple accept="image/*" onFilesChange={setFiles} />
      <span className="font-mono text-xs text-text-dim">{files.length} archivo(s)</span>
    </div>
  )
}
