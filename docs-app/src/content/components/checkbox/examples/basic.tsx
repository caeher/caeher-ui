import { Checkbox, Label } from "@caeher/ui"

export default function CheckboxBasic() {
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="cb-1" />
        <Label htmlFor="cb-1">Sin marcar</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="cb-2" defaultChecked />
        <Label htmlFor="cb-2">Marcado</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="cb-3" checked="indeterminate" />
        <Label htmlFor="cb-3">Indeterminado</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="cb-4" disabled />
        <Label htmlFor="cb-4">Desactivado</Label>
      </div>
    </div>
  )
}
