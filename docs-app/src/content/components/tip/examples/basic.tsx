import { DownloadIcon } from "lucide-react"
import { Button, Kbd, Tip } from "@caeher/ui"

export default function TipBasic() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Tip content="Descargar acta">
        <Button size="icon" variant="outline" aria-label="Descargar acta">
          <DownloadIcon />
        </Button>
      </Tip>
      <Tip side="bottom" content="Aparece debajo">
        <Button variant="outline">Abajo</Button>
      </Tip>
      <Tip tone="light" content={<span>Guardar <Kbd>Ctrl S</Kbd></span>}>
        <Button variant="outline">Tono claro</Button>
      </Tip>
    </div>
  )
}
