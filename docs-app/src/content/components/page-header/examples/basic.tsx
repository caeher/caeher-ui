import { PlusIcon } from "lucide-react"
import { Button, PageHeader } from "@caeher/ui"

export default function PageHeaderBasic() {
  return (
    <PageHeader
      className="w-full"
      eyebrow="Servicio social"
      title="Mis solicitudes"
      description="Revisa el estado de tus solicitudes y adjunta los documentos que te pidan."
      actions={
        <>
          <Button variant="outline">Exportar</Button>
          <Button><PlusIcon /> Nueva solicitud</Button>
        </>
      }
    />
  )
}
