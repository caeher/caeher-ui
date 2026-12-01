import { Button, Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger, TextField } from "@caeher/ui"

export default function PopoverBasic() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Dimensiones</Button>
      </PopoverTrigger>
      <PopoverContent className="grid w-72 gap-4">
        <PopoverHeader>
          <PopoverTitle>Dimensiones</PopoverTitle>
          <PopoverDescription>Tamaño de la capa en píxeles.</PopoverDescription>
        </PopoverHeader>
        <div className="grid gap-3">
          <TextField orientation="row" labelWidth="5rem" label="Ancho" defaultValue="100%" />
          <TextField orientation="row" labelWidth="5rem" label="Alto" defaultValue="25px" />
        </div>
      </PopoverContent>
    </Popover>
  )
}
