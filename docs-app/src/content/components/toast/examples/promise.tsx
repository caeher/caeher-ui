import { toast } from "sonner"
import { Button } from "@caeher/ui"

const save = () => new Promise<{ name: string }>((resolve) => setTimeout(() => resolve({ name: "informe.pdf" }), 1500))

export default function ToastPromise() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button
        variant="outline"
        onClick={() =>
          toast.promise(save(), {
            loading: "Subiendo…",
            success: (data) => `${data.name} subido`,
            error: "Error al subir",
          })
        }
      >
        Promesa
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast("Mensaje archivado", {
            action: { label: "Deshacer", onClick: () => toast.success("Restaurado") },
          })
        }
      >
        Con acción
      </Button>
    </div>
  )
}
