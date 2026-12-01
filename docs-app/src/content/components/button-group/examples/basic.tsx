import { ChevronDown } from "lucide-react"
import { Button, ButtonGroup, ButtonGroupSeparator } from "@caeher/ui"

export default function ButtonGroupBasic() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <ButtonGroup aria-label="Formato">
        <Button variant="outline" shape="rounded">
          Día
        </Button>
        <Button variant="outline" shape="rounded">
          Semana
        </Button>
        <Button variant="outline" shape="rounded">
          Mes
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Publicar">
        <Button shape="rounded">Publicar</Button>
        <ButtonGroupSeparator />
        <Button shape="rounded" size="icon" aria-label="Más opciones">
          <ChevronDown />
        </Button>
      </ButtonGroup>
    </div>
  )
}
