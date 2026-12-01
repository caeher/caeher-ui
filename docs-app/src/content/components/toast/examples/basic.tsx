import { toast } from "sonner"
import { Button } from "@caeher/ui"

export default function ToastBasic() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="outline" onClick={() => toast("Evento creado", { description: "Lunes, 2 de diciembre · 10:00" })}>
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success("Guardado")}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.info("Hay una nueva versión")}>
        Info
      </Button>
      <Button variant="outline" onClick={() => toast.warning("Quedan 2 días de prueba")}>
        Warning
      </Button>
      <Button variant="outline" onClick={() => toast.error("No se pudo enviar")}>
        Error
      </Button>
    </div>
  )
}
