import { Button, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger, TextField } from "@caeher/ui"

export default function SheetBasic() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Abrir ajustes</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Ajustes del proyecto</SheetTitle>
          <SheetDescription>Los cambios se aplican al guardar.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 px-4">
          <TextField label="Nombre" defaultValue="caeher-ui" />
          <TextField label="Dominio" defaultValue="caeher.github.io" />
        </div>
        <SheetFooter>
          <Button>Guardar</Button>
          <SheetClose asChild>
            <Button variant="outline">Cancelar</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
