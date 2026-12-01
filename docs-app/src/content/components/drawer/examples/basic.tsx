import * as React from "react"
import { Minus, Plus } from "lucide-react"
import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@caeher/ui"

export default function DrawerBasic() {
  const [goal, setGoal] = React.useState(350)
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Abrir drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Objetivo diario</DrawerTitle>
            <DrawerDescription>Calorías activas por día.</DrawerDescription>
          </DrawerHeader>
          <div className="flex items-center justify-center gap-6 p-4">
            <Button variant="outline" size="icon" aria-label="Menos" onClick={() => setGoal((g) => Math.max(200, g - 10))}>
              <Minus />
            </Button>
            <span className="w-24 text-center text-5xl tracking-tight text-foreground tabular-nums">{goal}</span>
            <Button variant="outline" size="icon" aria-label="Más" onClick={() => setGoal((g) => Math.min(600, g + 10))}>
              <Plus />
            </Button>
          </div>
          <DrawerFooter>
            <Button>Guardar</Button>
            <DrawerClose asChild>
              <Button variant="ghost">Cancelar</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
