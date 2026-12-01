import { Checkbox, Label } from "@caeher/ui"

export default function CheckboxWithText() {
  return (
    <div className="flex max-w-sm items-start gap-3">
      <Checkbox id="terms" className="mt-0.5" />
      <div className="grid gap-1">
        <Label htmlFor="terms">Acepto los términos</Label>
        <p className="text-xs text-muted-foreground">Puedes leerlos en cualquier momento desde tu perfil.</p>
      </div>
    </div>
  )
}
