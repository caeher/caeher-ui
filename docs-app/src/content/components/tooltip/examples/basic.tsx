import { Plus } from "lucide-react"
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@caeher/ui"

export default function TooltipBasic() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button size="icon" variant="outline" aria-label="Añadir a la biblioteca">
          <Plus />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Añadir a la biblioteca</TooltipContent>
    </Tooltip>
  )
}
