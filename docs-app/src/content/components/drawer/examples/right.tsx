import { Button, Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@caeher/ui"

export default function DrawerRight() {
  return (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <Button variant="outline">Ver detalles</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Pedido #1042</DrawerTitle>
          <DrawerDescription>Enviado el 12 de noviembre.</DrawerDescription>
        </DrawerHeader>
        <div className="grid gap-2 px-4 text-sm text-muted-foreground">
          <p>2 × Camiseta Caeher</p>
          <p>1 × Taza «ce_»</p>
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">Cerrar</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
