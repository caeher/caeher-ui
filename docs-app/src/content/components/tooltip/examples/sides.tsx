import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@caeher/ui"

const SIDES = ["top", "right", "bottom", "left"] as const

export default function TooltipSides() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {SIDES.map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger asChild>
            <Button variant="outline" size="sm">
              {side}
            </Button>
          </TooltipTrigger>
          <TooltipContent side={side}>Ayuda en «{side}»</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}
