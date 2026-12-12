import { PaperclipIcon } from "lucide-react"
import { Badge, Button, cn, useFileUpload } from "@caeher/ui"

export default function FileUploadHook() {
  const files = useFileUpload({ multiple: true, accept: ".pdf", maxFiles: 3 })
  return (
    <div {...files.dropProps} className={cn("grid w-full max-w-md gap-3 rounded-lg border border-border-card bg-card p-4", files.dragging && "border-primary")}>
      <input {...files.inputProps} aria-label="Adjuntar PDF" tabIndex={-1} className="sr-only" />
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={files.open}>
          <PaperclipIcon />
          Adjuntar PDF
        </Button>
        {files.items.map((item) => (
          <Badge key={item.id} variant="secondary" asChild>
            <button type="button" aria-label={`Quitar ${item.file.name}`} onClick={() => files.remove(item.id)}>
              {item.file.name} ×
            </button>
          </Badge>
        ))}
      </div>
      {files.errors.map((error) => <p key={error} role="alert" className="text-sm text-destructive">{error}</p>)}
    </div>
  )
}
