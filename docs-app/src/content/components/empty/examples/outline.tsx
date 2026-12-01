import { Upload } from "lucide-react"
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@caeher/ui"

export default function EmptyOutline() {
  return (
    <Empty className="w-full max-w-md border border-dashed border-border-card">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Upload />
        </EmptyMedia>
        <EmptyTitle>Sube tus archivos</EmptyTitle>
        <EmptyDescription>PNG, JPG o PDF de hasta 10 MB.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm" variant="outline">
          Elegir archivos
        </Button>
      </EmptyContent>
    </Empty>
  )
}
