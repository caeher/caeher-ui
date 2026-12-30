import { FolderPlusIcon, PlusIcon, RefreshCwIcon, SearchXIcon, UploadIcon, WifiOffIcon } from "lucide-react"
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@caeher/ui"

export default function EmptyStatesBlock() {
  return (
    <div className="@container">
      <div className="grid gap-4 @3xl:grid-cols-2">
        <Empty className="border border-border-strong bg-card @3xl:col-span-2">
          <EmptyHeader>
            <EmptyMedia variant="icon"><FolderPlusIcon /></EmptyMedia>
            <EmptyTitle>Crea tu primer proyecto</EmptyTitle>
            <EmptyDescription>Reúne archivos, tareas y revisiones en un mismo sitio. Puedes empezar de cero o importar lo que ya tienes.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="flex-row flex-wrap justify-center gap-2">
            <Button><PlusIcon /> Nuevo proyecto</Button>
            <Button variant="outline"><UploadIcon /> Importar</Button>
          </EmptyContent>
        </Empty>
        <Empty className="border border-solid border-border-card bg-card">
          <EmptyHeader>
            <EmptyMedia variant="icon"><SearchXIcon /></EmptyMedia>
            <EmptyTitle>Sin resultados para «factra»</EmptyTitle>
            <EmptyDescription>Revisa la ortografía o quita algún filtro.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent><Button size="sm" variant="outline">Quitar filtros</Button></EmptyContent>
        </Empty>
        <Empty className="border border-solid border-border-card bg-card">
          <EmptyHeader>
            <EmptyMedia variant="icon"><WifiOffIcon /></EmptyMedia>
            <EmptyTitle>No pudimos cargar los datos</EmptyTitle>
            <EmptyDescription>Comprueba tu conexión e inténtalo otra vez.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent><Button size="sm" variant="outline"><RefreshCwIcon /> Reintentar</Button></EmptyContent>
        </Empty>
      </div>
    </div>
  )
}
