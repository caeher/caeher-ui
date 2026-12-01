import { FolderSearch } from "lucide-react"
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@caeher/ui"

export default function EmptyBasic() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderSearch />
        </EmptyMedia>
        <EmptyTitle>Sin proyectos</EmptyTitle>
        <EmptyDescription>Todavía no has creado ningún proyecto. Empieza con una plantilla.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button size="sm">Crear proyecto</Button>
          <Button size="sm" variant="outline">
            Importar
          </Button>
        </div>
      </EmptyContent>
    </Empty>
  )
}
