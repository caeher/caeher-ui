import { ArrowRight, Download } from "lucide-react"
import { Button, Spinner } from "@caeher/ui"

export default function ButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="outline">
        <Download />
        Descargar
      </Button>
      <Button>
        Continuar
        <ArrowRight />
      </Button>
      <Button disabled>
        <Spinner />
        Guardando…
      </Button>
    </div>
  )
}
