import { Minus, Plus } from "lucide-react"
import { Button, ButtonGroup } from "@caeher/ui"

export default function ButtonGroupVertical() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <Button variant="outline" shape="rounded" size="icon" aria-label="Acercar">
        <Plus />
      </Button>
      <Button variant="outline" shape="rounded" size="icon" aria-label="Alejar">
        <Minus />
      </Button>
    </ButtonGroup>
  )
}
